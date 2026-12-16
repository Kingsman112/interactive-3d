import * as T from 'three'
import {engravingShader, type engraving} from './engraving'
import {iceVertex,iceFragment} from './ice'
import {gelVertex,gelFragment} from './jelly'
import {studies} from './materials'
import {maxPlanes} from './sculptures'
import {code,liquidShader} from './liquids'
import { studioLighting, type lighting } from './lighting'
import type {SoftBody} from './motion'

const vertex=`
varying vec3 n,point,local,blockCoord;
varying vec2 photoUV;
varying float cap,layer;
uniform float last,height,phase,beat,bend,orb,style,elastic;
uniform vec2 cursor;
uniform float springs[32];
float pressure(vec3 q){
  float band=clamp((q.y/5.+.5)*31.,0.,30.999);
  int i=int(band);
  return mix(springs[i],springs[i+1],fract(band))*elastic;
}
${liquidShader}
${gelVertex}
${iceVertex}
const float GLACIER=${code('Glacier')}.;
const float JELLY=${code('Jelly')}.;
vec3 surface(vec3 p){
  if(orb==GLACIER)return (modelMatrix*vec4(icePosition(p),1.)).xyz;
  if(orb==JELLY)return (modelMatrix*vec4(gelPosition(p),1.)).xyz;
  // Preserve the facet planes used for refraction, even with liquid chrome.
  if(orb==CROWN)return (modelMatrix*vec4(p,1.)).xyz;
  if(orb>.5)p=sculpt(p);
  vec3 q=(modelMatrix*vec4(p,1.)).xyz;
  vec2 delta=q.xy-cursor;
  float force=pressure(q);
  float radial=exp(-2.*delta.x*delta.x);
  #ifdef USE_INSTANCING
    // Let satellite beads move as a whole in addition to their local dent.
    if(orb==DRIFT && gl_InstanceID>0){
      vec3 center=(modelMatrix*instanceMatrix[3]).xyz;
      vec2 offset=center.xy-cursor;
      q.xy+=.55*offset*pressure(center)*exp(-dot(offset,offset)*1.25);
    }
  #endif
  if(orb==FERRO){
    q.xy-=force*.3*delta*radial;
    q.z+=force*.56*radial;
  }else{
    float spread=orb==DRIFT?.43:.19;
    q.xy+=force*(.06*cursor+spread*delta*radial);
    q.z-=force*.52*radial;
  }
  if(style==6.)q.z+=.11*sin(q.x*2.1+q.y*1.5+phase)*cos(q.y*3.-phase);
  return q;
}
void main(){
  vec3 p=position;
  local=position;
  blockCoord=orb==FOLD?unroll(position):vec3(0.);
  photoUV=uv;
  #ifdef USE_INSTANCING
    mat3 m=mat3(instanceMatrix);
    n=mat3(modelMatrix)*m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
    layer=float(gl_InstanceID)/max(last,1.);
    cap=orb>.5?1.:float(float(gl_InstanceID)==last);
    p=(instanceMatrix*vec4(p,1.)).xyz;
  #else
    n=mat3(modelMatrix)*normal;
    layer=clamp(.5+p.y/height,0.,1.);
    cap=1.;
    #ifdef RELIEF
      p.xy*=1.-p.z*length(modelMatrix[2].xyz)/13.;
    #else
      if(orb<.5)p.z+=bend*.045*sin(phase+p.x*2.5);
    #endif
  #endif
  #ifdef RELIEF
    point=(modelMatrix*vec4(p,1.)).xyz;
    if(style==6.)point.z+=.11*sin(point.x*2.1+point.y*1.5+phase)*cos(point.y*3.-phase);
  #else
  point=surface(p);
  if(orb>.5){
    vec3 d=normalize(normal);
    vec3 u=normalize(cross(d,abs(d.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.)));
    vec3 v=cross(d,u);
    if(orb==GLACIER)layer=clamp(icePosition(p).y/(2.*iceBlock.y),0.,1.);
    else if(orb==JELLY)layer=clamp(gelPosition(p).y/gelBody.y,0.,1.);
    else if(orb!=MERCURY)layer=clamp(.5+p.y/4.,0.,1.);
    // Differentiate the deformed surface along its two tangents, including touch.
    n=normalize(cross(surface(p+u*.003)-point,surface(p+v*.003)-point));
  }else{
    vec2 delta=point.xy-cursor;
    n.xy-=pressure(point)*exp(-2.*delta.x*delta.x)*delta*1.6;
    if(style==6.)n.xy+=.16*vec2(sin(point.x*2.1+point.y*1.5+phase),cos(point.x*2.-phase+point.y*2.));
  }
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}`

const fragment=`
varying vec3 n,point,local;
varying float cap,layer;
varying vec2 photoUV;
uniform vec3 paint,base;
uniform float style,phase,beat,dark,orb,gloss;
uniform sampler2D photoMap;
`+studioLighting+engravingShader+`
const float FOLD=${code("Fold")}.;
// Continuous stone grain anchored in object space.
float grain(vec3 p){
  return sin(p.x+sin(p.y))*cos(p.y+sin(p.z))*sin(p.z+cos(p.x));
}
${studies}
${gelFragment}
${iceFragment}
void main(){
  vec3 N=normalize(n), V=normalize(cameraPosition-point);
  if(orb==${code('Rose')}. && !gl_FrontFacing)N=-N;
  if(orb==${code('Crown')}.)N=normalize(cross(dFdx(point),dFdy(point)));
  if(orb<.5 && style==6.){
    vec3 face=normalize(cross(dFdx(point),dFdy(point)));
    N=normalize(mix(N,face,.38));
  }
  #if !defined(USE_INSTANCING) && !defined(RELIEF)
    if(orb<.5 && (style==4. || style==7. || style==8.)){
      N=normalize(N+vec3(.035*sin(local.x*3.),.35*(layer-.5)+.04*local.x,0.));
    }
  #endif
  vec3 dye=mix(base,paint,layer);
  #ifdef RELIEF
    vec3 texel=texture2D(photoMap,photoUV).rgb;
    if(style==0.){
      float shading=.9+.11*max(0.,dot(N,light))+.05*N.z;
      gl_FragColor=vec4(texel*shading*exposure*mix(vec3(1.),tint,.26),1.);
      #include <colorspace_fragment>
      return;
    }
    dye=mix(texel,dye,.2);
  #endif
  vec3 accent=dye;
  float metal=0.;
  float rough=.43;
  float alpha=1.;
  if(style==0.){
    float weave=noise3(local*87.);
    N=bump(N,.00065*weave);
    rough+=weave*.11;
  }
  if(style==1. || style==11.)rough=style==1.?.073:.107;
  if(style==2. || style==6.){
    metal=1.;
    rough=style==2.?.16:.079;
    dye=mix(vec3(.76,.79,.84),dye,.15);
  }
  if(style==4.){metal=1.;rough=.18;dye=vec3(1.,.635,.185);}
  if(style==7.){metal=1.;rough=.22;dye=vec3(.97,.46,.33);}
  if(style==8.){metal=1.;rough=.31;dye=vec3(.48,.51,.56);}
  if(style==2. || style==4. || style==7. || style==8.){
    float brush=noise3(local*vec3(2.7,135.,3.6))+.4*noise3(local*43.);
    float strength=style==8.?1.:.21;
    rough+=.13*strength*brush;
    N=bump(N,.0012*strength*brush);
  }
  if(style==9.){
    rough=.15;
    dye=mix(vec3(.75,.71,.64),dye,.14);
    N=bump(N,.00054*noise3(local*17.));
  }
  if(style==10.){
    metal=.78;
    rough=.195;
    float thickness=390.+79.*layer+24.*noise3(local*1.6);
    float cosine=sqrt(.52+.48*pow(max(dot(N,V),0.),2.));
    dye=.54+.39*cos((17.8*thickness*cosine)/vec3(650.,530.,450.));
  }
  if(style==12.){
    rough=.225;
    dye=vec3(.62,.55,.48);
    N=bump(N,.0024*noise3(local*4.)+.0005*noise3(local*43.));
  }
  if(style==13.){
    vec3 p=orb==FOLD?blockCoord*1.37+pattern:local;
    float mineral=marble(p);
    float amount=orb==FOLD?blockShape.z:1.;
    if(orb==FOLD && layoutInfo.x>0. && (layoutInfo.w>.5 || blockCoord.z>abs(blockCoord.x) || (jewels.z>.5 && -blockCoord.z>abs(blockCoord.x)))){
      float band=abs(blockCoord.y-layoutInfo.y)/layoutInfo.x;
      amount*=mix(.32,1.,smoothstep(.24,.67,band));
    }
    vec3 slab=orb==FOLD?stone:vec3(.8,.79,.75);
    vec3 vein=orb==FOLD?veinColor:vec3(.055,.062,.08);
    float streak=clamp(mineral*amount,0.,1.);
    float grit=noise3(p*78.);
    // Pale veins on a dark stone should retain a dark background.
    float bright=step(dot(slab,vec3(1.)),dot(vein,vec3(1.)));
    dye=mix(slab,vein,mix(1.-pow(1.-streak,1.82),streak*streak,bright));
    dye*=.9+.14*noise3(p*2.4)+.09*grit;
    rough=.205+.13*streak+.075*grit;
    if(orb==FOLD && jewels.w>0.){
      float line=mineral+.08*noise3(p*12.);
      float seam=smoothstep(.67-.39*jewels.w,.78-.39*jewels.w,line);
      seam*=smoothstep(.02,.24,blockShape.z)*smoothstep(.36,.97,amount/max(.01,blockShape.z));
      float lip=smoothstep(.04,.22,seam)*(1.-smoothstep(.22,.88,seam));
      dye=mix(dye,vec3(1.,.57,.115),seam)*(1.-lip*.55);
      metal=seam;
      rough=mix(rough,.163+.074*grit,seam);
      N=bump(N,.004*seam);
    }
    N=bump(N,.00028*grit+.00055*streak+.0016*noise3(p*5.));
  }
  if(style==14. || style==5.)rough=style==5.?.058:.079;
  if(style==15.){
    float rim=orb==${code('Rose')}.?photoUV.y:layer;
    dye=mix(vec3(.056,.0003,.003),vec3(.53,.006,.022),pow(rim,2.));
    dye*=mix(vec3(1.),accent+.35,.28);
    rough=.72;
  }
  if(style==16.)rough=.52;
  if(style==17.){
    rough=.107;
    N=bump(N,.0013*noise3(local*5.)+.00011*noise3(local*26.));
  }
  rough=clamp(rough*gloss,.045,.9);
  float nv=clamp(dot(N,V),0.,1.);
  vec3 R=reflect(-V,N);
  float occlusion=mix(1.-.61*smoothstep(.4,.95,N.y),1.,cap);
  float shade=visibility(point,N);
  vec3 col;
  if(style==18.){
    col=frozenWater(N,V,accent,orb==${code('Glacier')}.);
  }else if(style==17.){
    col=gelatin(N,V,accent,rough,orb==${code('Jelly')}.);
  }else if(style==1. || style==11.){
    col=transmit(N,V,accent,rough,style==11.,alpha);
  }else if(style==14. || style==5.){
    bool diamond=style==5.;
    col=orb==${code('Crown')}.?brilliantCut(N,V,rough,diamond):jewelFinish(V,N,rough,diamond);
    col*=.78+.22*shade;
  }else if(style==15.){
    bool petal=orb==${code('Rose')}.;
    col=velvet(N,V,dye,rough,shade,petal?photoUV.y:layer,petal);
  }else if(style==16.){
    col=magma(local,N,V,shade,rough);
  }else{
    vec3 F=fresnel(mix(vec3(.04),dye,metal),nv);
    vec3 reflected=studio(R,rough)*F*(1.-rough*rough*.44);
    if(style==13.)reflected+=metal*dye*(.21+stripLight(R,rough));
    if(style==4. || style==7. || style==8.)reflected+=F*stripLight(R,rough);
    vec3 direct=lamp(V,N,light,power,dye,metal,rough)*(.15+.85*shade);
    vec3 fill=lamp(V,N,normalize(vec3(.92,.2,.4)),tint*.78,dye,metal,rough);
    vec3 rim=lamp(V,N,normalize(vec3(.35,.66,-.78)),vec3(1.75,1.8,2.05),dye,metal,rough);
    vec3 ambient=dye*(1.-metal)*(.145+.065*N.y+tint*.044);
    col=(direct+fill+rim+ambient+reflected*(.76+.24*shade))*occlusion;
    if(style==3.)col=dye*(.48+1.83*pow(1.-nv,2.)+.28*sin(layer*13.-phase*2.))+reflected;
    if(style==0.)col=col*(.75+.34*dye)+.135*dye*pow(1.-nv,2.);
    if(style==9. || style==13.)col+=dye*(1.-nv)*.065;
    if(style==12.){
      float lamina=noise3(local*3.2)+.31*noise3(local*12.);
      vec3 nacre=.84+.16*cos(vec3(.0,2.1,4.2)+nv*7.+lamina*.93);
      col=col*nacre+studio(R,.41)*nacre*.16+pow(1.-nv,2.)*.115;
    }
  }
  if(style>=11. && style<17.)col*=mix(vec3(1.),accent+.45,.16);
  if(style==4. || style==5. || style==7. || style==8. || style==10.)
    col*=mix(vec3(1.),.45+accent,style==5.?.29:.19);
  if(orb==FOLD && layoutInfo.x>0.)engrave(col,alpha,N,V,dye);
  gl_FragColor=vec4(film(col*(1.+beat*.4)),alpha);
  #include <colorspace_fragment>
}`

export function coatings(rig:ReturnType<typeof lighting>,body:SoftBody,mark:ReturnType<typeof engraving>){
  const uniforms={...mark.uniforms,...rig.uniforms,paint:{value:new T.Color()},base:{value:new T.Color()},last:{value:1},
    isolated:{value:0},iceBlock:{value:new T.Vector4()},iceFinish:{value:new T.Vector3()},
    gelBody:{value:new T.Vector4()},gelLean:{value:new T.Vector2()},gelDetails:{value:new T.Vector2()},
    style:{value:0},phase:{value:0},beat:{value:0},dark:{value:0},height:{value:1},bend:{value:0},
    elastic:{value:1},orb:{value:0},gloss:{value:1},cursor:{value:new T.Vector2()},
    planes:{value:Array.from({length:maxPlanes},()=>new T.Vector4(0,0,0,0))},planeCount:{value:0},
    springs:{value:body.positions},photoMap:{value:null as T.Texture|null}}
  const base={uniforms,vertexShader:vertex}
  return {
    standard:new T.ShaderMaterial({...base,fragmentShader:fragment}),
    photo:new T.ShaderMaterial({...base,fragmentShader:fragment,side:T.DoubleSide,defines:{RELIEF:1}}),
    depth:new T.ShaderMaterial({...base,fragmentShader:'void main(){gl_FragColor=vec4(1.);}',colorWrite:false})
  }
}
