import * as T from 'three'
import {drawPath,unpack} from './signature'
import {inlays,type Fold} from './design'

const faces=[
  '700 200px "Cormorant Garamond",serif',
  '750 200px "Manrope Variable",sans-serif',
  '700 200px "Dancing Script",cursive',
  'italic 700 200px "Cormorant Garamond",serif'
]

// The atlas is a coverage mask, never a screenshot of the lettering.
// Use ink bounds so accents, descenders and italic flourishes stay on the stone.
function paint(ctx:CanvasRenderingContext2D,f:Fold){
  const {width:w,height:h}=ctx.canvas
  ctx.fillStyle='#000'
  ctx.fillRect(0,0,w,h)
  ctx.fillStyle=ctx.strokeStyle='#f00'
  ctx.lineJoin='round'
  function line(text:string,font:string,y:number,maxW:number,maxH:number,space:number){
    ctx.save()
    ctx.font=font
    ctx.letterSpacing=space+'px'
    const m=ctx.measureText(text)
    const width=m.actualBoundingBoxLeft+m.actualBoundingBoxRight
    const height=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
    const scale=Math.min(maxW/Math.max(1,width),maxH/Math.max(1,height),5)
    ctx.translate(w/2,y)
    ctx.scale(scale,scale)
    const x=(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2
    const baseline=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2
    ctx.lineWidth=2.4
    ctx.strokeText(text,x,baseline)
    ctx.fillText(text,x,baseline)
    ctx.restore()
  }
  const two=!!(f.inscription && f.caption)
  const decorated=!!f.ornament
  if(f.back){
    ctx.fillStyle=ctx.strokeStyle='#0f0'
    line(f.back,faces[f.font],384,w-70,490,3)
    ctx.globalCompositeOperation='lighter'
    ctx.fillStyle=ctx.strokeStyle='#f00'
  }
  const main=f.inscription||f.caption
  const signed=!!f.signature
  if(main)line(main,faces[f.font],signed?(two?193:242):two?275:384,w-84,
    signed?two?208:260:two?320:f.gem?360:decorated?426:612,f.tracking*2)
  if(two)line(f.caption,faces[1],signed?369:548,w*.76,signed?72:101,23)
  if(signed)drawPath(ctx,unpack(f.signature),55,main?430:174,w-110,main?172:420)
  ctx.globalCompositeOperation='source-over'
  if(!main && !signed)return
  if(!decorated)return
  function jewel(x:number,y:number,r:number){
    ctx.beginPath()
    ctx.moveTo(x-r,y);ctx.lineTo(x,y-r*1.14)
    ctx.lineTo(x+r,y);ctx.lineTo(x,y+r*1.14)
    ctx.closePath();ctx.fill()
  }
  if(f.ornament===1 && !f.gem){
    for(const y of [65,703]){
      jewel(w/2,y,23)
      for(const side of [-1,1]){
        ctx.fillRect(w/2+side*49,y-4,side*332,8)
        jewel(w/2+side*411,y,10)
      }
    }
  }else if(f.ornament===2){
    ctx.lineWidth=10
    ctx.beginPath()
    ctx.roundRect(27,26,w-54,h-52,54)
    ctx.stroke()
    for(const y of [60,h-60])ctx.fillRect(106,y-3,w-212,6)
  }
}

export function engraving(){
  const uniforms={
    writing:{value:null as T.CanvasTexture|null},
    layoutInfo:{value:new T.Vector4()}, // size, elevation, relief, repetition
    ink:{value:new T.Color()},cut:{value:new T.Vector2()}, // depth, metal index
    stone:{value:new T.Color()},veinColor:{value:new T.Color()},
    jewels:{value:new T.Vector4()},pattern:{value:new T.Vector3()},
    blockShape:{value:new T.Vector3(1,5,1)}
  }
  let ctx:CanvasRenderingContext2D | undefined, key=''
  let ready=Promise.resolve()
  function update(f:Fold|undefined,invalidate:()=>void){
    const u=uniforms
    if(f){
      u.jewels.value.set(f.gem,f.setting,Number(!!f.back),f.gold/100)
      u.pattern.value.set(Math.sin(f.pattern*71)*12,Math.sin(f.pattern*19)*12,Math.sin(f.pattern*33)*12)
      u.stone.value.set(f.stone)
      u.veinColor.value.set(f.vein)
      u.blockShape.value.set(f.curl/100,f.edge,f.veins/100)
    }
    if(!f || !(f.inscription||f.caption||f.signature||f.gem||f.back)){
      u.layoutInfo.value.x=0
      return
    }
    u.layoutInfo.value.set(f.size*.0092,f.elevation/100,f.relief,f.repeat)
    u.ink.value.set(f.metal===5?f.enamel:inlays[f.metal][1])
    u.cut.value.set(f.depth/100,f.metal)
    const id=JSON.stringify([f.inscription,f.caption,f.font,f.tracking,f.ornament,f.signature,f.gem,f.back])
    if(id===key)return
    key=id
    if(!ctx){
      const canvas=document.createElement('canvas')
      canvas.width=1536;canvas.height=768
      ctx=canvas.getContext('2d',{alpha:false})!
      u.writing.value=new T.CanvasTexture(canvas)
      u.writing.value.anisotropy=4
    }
    const settings={...f}
    function redraw(){
      if(id!==key || !ctx)return
      paint(ctx,settings)
      u.writing.value!.needsUpdate=true
    }
    redraw()
    const fonts=[[faces[f.font],(f.inscription||f.caption)+f.back],[faces[1],f.caption]]
    const pending=fonts.filter(([face,text])=>text && !document.fonts.check(face,text))
    ready=pending.length ? Promise.allSettled(pending.map(([face,text])=>document.fonts.load(face,text)))
      .then(()=>{if(id===key){redraw();invalidate()}}) : Promise.resolve()
  }
  return {uniforms,update,ready:()=>ready,dispose(){
    key=''
    uniforms.writing.value?.dispose()
    ctx=undefined
  }}
}

// Sample the pre-twist coordinates, then use the deformed surface's local
// tangent frame to light both lips of each stroke, including during touch.
export const engravingShader=`
uniform sampler2D writing;
uniform vec4 layoutInfo,jewels;
uniform vec3 pattern;
uniform vec2 cut;
uniform vec3 ink,stone,veinColor,blockShape;
varying vec3 blockCoord;
// Small brilliant cuts in a polished gold bezel. The local tangent frame
// keeps each stone attached to the curved engraving as the block twists.
void inlay(inout vec3 col,inout float alpha,vec2 uv,vec3 U,vec3 W,vec3 N,vec3 V,vec2 footprint){
  vec2 p=vec2(2.,1.)*(uv-.5);
  if(jewels.y<.5)p.y-=.382;
  else if(jewels.y<1.5)p.y-=sign(p.y)*.382;
  else p-=sign(p)*vec2(.872,.383);
  float size=jewels.y<1.5?.1:.083;
  p/=size;
  float r=length(p);
  if(r>1.42)return;
  float aa=clamp(length(footprint)/size,.012,.34);
  float angle=atan(p.y,p.x+.00001);
  float slice=.78539816;
  float sector=floor(angle/slice+.5)*slice;
  float radial=r*cos(angle-sector);
  float facets=step(.48,radial)+step(.72,radial);
  float az=sector+step(.72,radial)*.393;
  vec3 axis=cos(az)*U+sin(az)*W;
  vec3 facet=normalize(N+axis*facets*.42);
  vec3 reflected=studio(reflect(-V,facet),.074);
  vec3 back=normalize(N-.83*axis+.23*W);
  vec3 sky=studio(reflect(refract(-V,facet,.56),back),.078);
  vec3 hue=jewels.x<1.5?vec3(.78,.91,1.):jewels.x<2.5?vec3(.82,.003,.034):
    jewels.x<3.5?vec3(.003,.55,.23):vec3(.01,.113,.98);
  vec3 gem=hue*(.28+sky*1.92)+.16*reflected;
  gem+=pow(max(0.,dot(reflect(-V,facet),light)),55.)*3.;
  vec3 bevel=normalize(N+(p.x*U+p.y*W)*(r-1.)*5.);
  vec3 gold=vec3(1.,.58,.17)*(.36+studio(reflect(-V,bevel),.17));
  float coverage=1.-smoothstep(1.10-aa,1.12+aa,r);
  col*=.55+.45*smoothstep(1.02,1.37,r);
  col=mix(col,mix(gem,gold,smoothstep(.82-aa,.86+aa,radial)),coverage);
  alpha=mix(alpha,1.,coverage);
}
void engrave(inout vec3 col,inout float alpha,vec3 N,vec3 V,vec3 substrate){
  vec3 p=blockCoord;
  vec2 face=p.xy;
  bool back=jewels.z>.5 && -p.z>abs(p.x);
  if(back)face.x*=-1.;
  else if(layoutInfo.w>.5){
    if(abs(p.x)>abs(p.z))face.x=-p.z*sign(p.x);
    else face.x*=sign(p.z);
  }
  // Narrow the design near round corners to avoid the seam between faces.
  float width=pow(max(.001,.5*(1.-pow(min(1.,abs(p.y)),blockShape.y))),1./blockShape.y);
  face.x*=max(1.,.92/width);
  vec2 uv=(face-vec2(0.,layoutInfo.y))*vec2(.5,1.)/layoutInfo.x+.5;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  vec3 px=dFdx(point),py=dFdy(point);
  if((!back && layoutInfo.w<.5 && p.z<abs(p.x)) || any(greaterThan(abs(uv-.5),vec2(.5))))return;
  vec3 U=normalize(px*dy.y-py*dx.y);
  vec3 W=normalize(py*dx.x-px*dy.x);
  if(!back && jewels.x>.5)inlay(col,alpha,uv,U,W,N,V,abs(dx)+abs(dy));
  vec2 channel=back?vec2(0.,1.):vec2(1.,0.);
  float a=dot(textureGrad(writing,uv,dx,dy).rg,channel);
  vec2 unit=vec2(1./1536.,1./768.);
  float radius=mix(2.,8.,cut.x);
  float lod=max(log2(radius),log2(max(length(dx/unit),length(dy/unit))));
  vec2 d=unit*radius;
  float l=dot(textureLod(writing,uv-vec2(d.x,0.),lod).rg,channel);
  float r=dot(textureLod(writing,uv+vec2(d.x,0.),lod).rg,channel);
  float b=dot(textureLod(writing,uv-vec2(0.,d.y),lod).rg,channel);
  float t=dot(textureLod(writing,uv+vec2(0.,d.y),lod).rg,channel);
  float halo=(l+r+b+t)*.25;
  if(max(halo,a)<.001)return;
  float raised=step(1.5,layoutInfo.z);
  vec3 slope=(r-l)*U+(t-b)*W;
  vec3 B=normalize(N+(1.-2.*raised)*slope*(.13+cut.x*.86));
  float bevel=clamp(length(slope),0.,1.);
  float facing=max(0.,dot(B,V));
  vec3 R=reflect(-V,B);
  vec3 env=studio(R,.22)+stripLight(R,.22)*.61;
  vec3 base=ink;
  float metal=1.;
  if(cut.y==4.){base=substrate;metal=0.;}
  if(cut.y==5.)metal=.12;
  if(layoutInfo.z==1.){base=substrate*.22;metal=0.;}
  vec3 result=base*(.21+.12*B.y)+env*fresnel(mix(vec3(.035),base,metal),facing);
  result+=lamp(V,B,light,power,base,metal,.26);
  result+=lamp(V,B,normalize(vec3(.88,-.4,.52)),tint,base,metal,.28);
  result*=mix(.53,.94,raised)+bevel*.32;
  result=min(result,base*3.5+.38);
  // Recess shadow, a polished rim and contact shading on the stone.
  float depth=.28+.72*cut.x;
  float edge=clamp(1.75*halo,0.,1.)*depth;
  col*=1.-edge*mix(.84,.68,raised);
  result*=1.-depth*(1.-raised)*.64*(1.-halo);
  result+=bevel*depth*pow(max(dot(B,light),0.),4.)*mix(vec3(.6),base,metal);
  col=mix(col,result,a);
  alpha=mix(alpha,1.,a);
}
`
