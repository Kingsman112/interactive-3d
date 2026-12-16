import * as T from 'three'
import {forms,type State} from './design'
import {lettering,supportsName} from './objects'
import {studioLighting} from './lighting'

// These four forms combine several independent surfaces. They share the
// studio light probe, exposure, palette, motion clock and export camera.
const vertex=`
varying vec3 pos,N,local;
varying vec2 st;
uniform float phase,beat;
#ifdef INK
uniform float elastic,springs[32];
uniform vec2 cursor;
#endif
void main(){
  st=uv;local=position;
  vec3 p=position;
  #ifdef INK
    vec3 dest=instanceMatrix[3].xyz;
    vec3 seed=instanceMatrix[0].xyz;
    float drift=smoothstep(.04,.91,.5-.5*cos(phase+seed.x*.65));
    float turn=seed.y*6.283+phase*2.;
    vec3 swirl=vec3(sin(turn)*2.38,cos(turn+seed.x)*1.86,seed.z*2.-1.);
    float size=.016+seed.x*.031;
    p=p*size*(1.+.38*beat)+mix(dest,swirl,drift);
    p.z+=.065*sin(phase*3.+dest.x*3.);
    vec3 at=(modelMatrix*vec4(p,1.)).xyz;
    vec2 delta=at.xy-cursor;
    float band=clamp((at.y/5.+.5)*31.,0.,30.99);
    int k=int(band);
    float force=mix(springs[k],springs[k+1],fract(band))*elastic;
    p+=vec3(delta*1.25+seed.xy-.5,seed.z)*mat3(modelMatrix)*force*exp(-dot(delta,delta));
    local=p;
  #endif
  #ifdef STREAM
    float t=fract(instanceMatrix[3].x+phase*4.);
    p=p*.016+vec3(instanceMatrix[3].y*(.2+t),-t*t*1.36,instanceMatrix[3].z*t);
  #endif
  pos=(modelMatrix*vec4(p,1.)).xyz;
  N=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`

const fragment=`
varying vec3 pos,N,local;
varying vec2 st;
uniform sampler2D legend;
uniform vec3 base,paint;
uniform float gloss,style,phase,beat;
`+studioLighting+`
void main(){
  vec3 n=normalize(N),V=normalize(cameraPosition-pos);
  vec3 pigment=mix(base,paint,clamp(.46+local.y*.32,0.,1.));
  float nv=clamp(dot(n,V),0.,1.);
  vec3 ray=reflect(-V,n);
  float opacity=1.;
  vec3 color;
  #ifdef GLASS
    vec3 bent=refract(-V,n,1./1.52);
    vec3 farSide=normalize(n-2.*dot(n,bent)*bent);
    vec3 through=refract(bent,-farSide,1.52);
    float edge=pow(1.-nv,2.6);
    vec3 lights=studio(ray,.084*gloss);
    vec3 inner=studio(through,.13*gloss);
    #ifdef ORB
      lights=studio(normalize(ray-vec3(.0,.42,.0)),.094*gloss);
      lights*=.2+.8*smoothstep(.15,.42,abs(local.y)/1.82);
    #endif
    vec3 scatter=vec3(.18,.31,.51)*edge;
    #ifdef ORB
      float band=pow(max(0.,dot(reflect(bent,farSide),normalize(vec3(.37,-.89,.2)))),12.);
      scatter+=vec3(.38,.67,1.3)*band;
      scatter+=.22*pow(1.-abs(2.*nv-1.),9.)*vec3(.18,.37,.65);
    #endif
    color=lights*(.22+edge)+inner*.13*(.48+pigment)+scatter+.08*pigment;
    opacity=clamp(.095+.66*edge+.19*length(scatter)+.23*length(lights),.09,.97);
  #else
    float rough=.21;
    vec3 metal=vec3(1.,.608,.19);
    if(style==0.||style==3.||style>=9.)metal=.07+pigment;
    if(style==7.)metal=vec3(.99,.45,.27);
    if(style==2. || style==8. || style==6.)metal=vec3(.76,.82,.93);
    metal*=mix(vec3(1.),pigment+.4,.19);
    #ifdef ORB
      metal=mix(vec3(.91,.67,.31),pigment,.25);
    #endif
    float ao=1.;
    #ifdef ORB
      n=normalize(n+vec3(.065*sin(local.x*2.),.18*local.y,0.));
    #endif
    #if defined(COIN) || defined(BAND)
      vec2 uv=st;
      float strength=1.;
      float relief=0.;
      #ifdef COIN
        float radius=length(local.xy)/1.83;
        float theta=atan(local.y,local.x+.00001);
        uv=local.xy/3.66+.5;
        if(local.z<0.)uv.x=1.-uv.x;
        strength=smoothstep(.11,.14,abs(local.z));
        float dotRing=length(vec2(radius-.876,fract(theta*14.0056+.5)*.064-.032));
        relief+=1.-smoothstep(.008,.016,dotRing);
        relief+=1.-smoothstep(.003,.011,abs(radius-.817));
        relief+=1.-smoothstep(.004,.013,abs(radius-.928));
        float weave=cos(91.*radius+2.4*sin(theta*14.))*.5+.5;
        relief+=.16*weave*smoothstep(.51,.8,radius)*(1.-smoothstep(.79,.84,radius));
        float ridges=sin(theta*168.);
        n=normalize(n+vec3(-sin(theta),cos(theta),0.)*ridges*.41*(1.-strength));
        ao*=mix(.61+.2*ridges,1.,strength);
      #else
        uv=vec2((st.x-.5)*3.25+.5,st.y);
      #endif
      float mark=texture2D(legend,clamp(uv,vec2(.0),vec2(1.))).r;
      // Differentiate the text in texture space for subpixel bevels.
      vec2 dx=vec2(.006,0.),dy=dx.yx;
      float mx=textureLod(legend,uv+dx,2.).r-textureLod(legend,uv-dx,2.).r;
      float my=textureLod(legend,uv+dy,2.).r-textureLod(legend,uv-dy,2.).r;
      relief*=strength;
      vec3 a=dFdx(pos),b=dFdy(pos);
      vec3 x=cross(b,n),y=cross(n,a);
      float det=dot(a,x);
      float reliefScale=.016;
      vec2 bevel=vec2(mx,my)*.011*strength;
      #ifdef COIN
        ao*=1.-.66*mark*strength;
        n=normalize(n+vec3(.032*local.x,.075*local.y,0.));
      #endif
      #ifdef BAND
        bevel*=.23;
        ao*=1.-.974*mark;
      #endif
      n=normalize(n-sign(det)*((dFdx(relief)*reliefScale+dot(bevel,dFdx(uv))/.012)*x+(dFdy(relief)*reliefScale+dot(bevel,dFdy(uv))/.012)*y)/max(1.e-9,abs(det)));
      ao*=.97;
      rough=.245-.125*mark+.055*noise3(local*94.);
    #endif
    #ifdef SAND
      float grain=noise3(local*114.);
      metal=vec3(1.,.5,.095)*(.95+grain);
      rough=.47+grain*.28;
      ao=.88+grain*.45;
    #endif
    #ifdef INK
      metal=.02+pigment*.76;
      rough=.14;
    #endif
    rough=clamp(rough*gloss,.05,.82);
    ray=reflect(-V,n);
    vec3 shine=studio(ray,rough)+stripLight(ray,rough);
    color=metal*(shine+.094)+lamp(V,n,light,power,metal,1.,rough);
    color+=lamp(V,n,normalize(vec3(.8,.1,.42)),tint*.62,metal,1.,rough);
    #ifdef SAND
      color+=metal*(.44+.24*dot(n,light));
    #endif
    #ifdef INK
      color=color*.66+pigment*(.29+.49*pow(1.-nv,2.));
    #endif
    color*=ao;
    #ifdef BAND
      color=mix(color,vec3(.026,.009,.003),mark*.97);
    #endif
  #endif
  gl_FragColor=vec4(film(color*(1.+beat*.4)),opacity);
  #include <colorspace_fragment>
}`

function inscription(text:string,date:string,band=false){
  const canvas=document.createElement('canvas')
  canvas.width=1024
  canvas.height=band?160:1024
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='black';ctx.fillRect(0,0,1024,canvas.height)
  ctx.fillStyle='white'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  if(band){
    ctx.font='bold 117px Georgia,serif'
    ctx.fillText(text,512,89,944)
  }else{
    ctx.font='bold 389px Georgia,serif'
    ctx.fillText(text,512,date?464:537,652)
    if(date){
      ctx.font='bold 75px Georgia,serif'
      ctx.fillText(date,512,726,495)
    }
    for(const x of [233,791]){
      ctx.beginPath();ctx.moveTo(x,680);ctx.lineTo(x+14,712);ctx.lineTo(x,744);ctx.lineTo(x-14,712);ctx.fill()
    }
    ctx.fillRect(358,245,308,4)
    ctx.fillRect(498,233,28,28)
  }
  const texture=new T.CanvasTexture(canvas)
  texture.anisotropy=4
  return texture
}

function droplets(text:string,mat:T.ShaderMaterial){
  const c=document.createElement('canvas')
  c.width=720;c.height=260
  const ctx=c.getContext('2d')!
  ctx.font='900 212px Arial,sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText(text,360,142,683)
  const bytes=ctx.getImageData(0,0,c.width,c.height).data
  const pixels:number[]=[]
  let left=720,right=0,top=260,bottom=0
  for(let i=0;i<bytes.length;i+=4)if(bytes[i+3]>100){
    const x=(i/4)%720,y=Math.floor(i/2880)
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)
    pixels.push(i/4)
  }
  const scale=Math.min(4.1/Math.max(1,right-left),2.07/Math.max(1,bottom-top))
  const mesh=new T.InstancedMesh(new T.SphereGeometry(1,8,6),mat,3400)
  mesh.frustumCulled=false
  const m=new T.Matrix4()
  let seed=23987
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
  for(let i=0;i<mesh.count;i++){
    const p=pixels[Math.floor(random()*pixels.length)]??93600
    m.setPosition((p%720-(left+right)/2)*scale,((bottom+top)/2-Math.floor(p/720))*scale,(random()-.5)*.139)
    m.elements[0]=random();m.elements[1]=random();m.elements[2]=random()
    mesh.setMatrixAt(i,m)
  }
  return mesh
}

export function keepsakes(uniforms:T.ShaderMaterial['uniforms']){
  const root=new T.Group()
  root.position.set(0,.13,-10)
  let key='',clock:((t:number)=>void)|undefined,texture:T.CanvasTexture|undefined
  const shaders=new Map<string,T.ShaderMaterial>()
  function finish(tags=''){
    let material=shaders.get(tags)
    if(material)return material
    const glass=tags.includes('GLASS')
    const defines=Object.fromEntries(tags.split(' ').filter(Boolean).map(t=>[t,1]))
    material=new T.ShaderMaterial({uniforms:{...uniforms,legend:{value:texture}},defines,
      vertexShader:vertex,fragmentShader:fragment,transparent:glass,depthWrite:!glass})
    shaders.set(tags,material)
    return material
  }
  function clear(){
    root.traverse(o=>{
      if(o instanceof T.Mesh)o.geometry.dispose()
      if(o instanceof T.InstancedMesh)o.dispose()
    })
    root.clear()
    shaders.forEach(m=>m.dispose());shaders.clear()
    texture?.dispose();texture=undefined;clock=undefined
  }
  function mesh(geometry:T.BufferGeometry,tags='',parent=root){
    const part=new T.Mesh(geometry,finish(tags))
    parent.add(part)
    return part
  }
  function timepiece(label:string){
    texture=inscription(label,'',true)
    const barrel=new T.Group()
    root.add(barrel)
    for(const sign of [-1,1]){
      mesh(new T.CylinderGeometry(1.23,1.23,.17,96)).position.y=1.68*sign
      mesh(new T.CylinderGeometry(1.17,1.17,.25,128,1,true).rotateY(Math.PI),sign<0?'BAND':'').position.y=1.87*sign
      mesh(new T.CylinderGeometry(1.17,1.17,.04,96)).position.y=1.977*sign
      for(const h of [1.55,1.77,2.]){
        const ring=mesh(new T.TorusGeometry(1.18,.04,12,112))
        ring.rotation.x=Math.PI/2;ring.position.y=h*sign
      }
    }
    for(let i=0;i<3;i++){
      const a=i*Math.PI*2/3+Math.PI
      const x=1.09*Math.sin(a),z=1.09*Math.cos(a)
      mesh(new T.CylinderGeometry(.042,.042,3.22,18)).position.set(x,0,z)
      for(const h of [-1.41,-1.31,1.31,1.41]){
        mesh(new T.SphereGeometry(.085,18,10)).position.set(x,h,z)
      }
    }
    const radius=(h:number)=>.038+.93*Math.pow(Math.abs(h)/1.51,1.46)
    const profile=Array.from({length:97},(_,i)=>{
      const h=1.51*(i/48-1)
      return new T.Vector2(radius(h),h)
    })
    mesh(new T.LatheGeometry(profile,96),'GLASS',barrel)
    // Each column fills from the lowest point. Invert the integrated
    // cross section to conserve sand volume across the two bulbs.
    const volume=(h:number)=>.038**2*h+2*.038*.93*h**2.46/2.46+.93**2*h**3.92/3.92
    function height(amount:number){
      let a=0,b=1
      for(let i=0;i<13;i++){
        const mid=(a+b)*.5
        if(volume(mid)<amount*volume(1))a=mid
        else b=mid
      }
      return .755*(a+b)
    }
    function column(upper:boolean){
      const geo=new T.LatheGeometry(Array.from({length:27},(_,i)=>new T.Vector2(.5,i/26)),64)
      const part=mesh(geo,'SAND',barrel)
      if(geo.attributes.position instanceof T.BufferAttribute)geo.attributes.position.setUsage(T.DynamicDrawUsage)
      const p=geo.attributes.position
      return (fraction:number)=>{
        part.visible=fraction>.001
        const end=upper?height(fraction):-height(1-fraction)
        const start=upper?0:-1.51
        for(let i=0;i<=64;i++)for(let j=0;j<27;j++){
          const h=start+(end-start)*Math.max(0,Math.min(1,(j-1)/24))
          const r=j===0||j===26?0:radius(h)*.952
          const a=Math.PI*i/32
          p.setXYZ(i*27+j,r*Math.sin(a),h,r*Math.cos(a))
        }
        p.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere()
      }
    }
    const top=column(true),bottom=column(false)
    const stream=new T.InstancedMesh(new T.OctahedronGeometry(1),finish('SAND STREAM'),126)
    for(let i=0;i<stream.count;i++)stream.setMatrixAt(i,new T.Matrix4().makeTranslation(i/stream.count,.023*Math.cos(i*7),.024*Math.sin(i*2)))
    stream.frustumCulled=false
    barrel.add(stream)
    clock=t=>{
      const f=T.MathUtils.euclideanModulo(t/(Math.PI*2),1)
      const pour=Math.min(1,f/.87)
      top(.82*(1-pour));bottom(.82*pour)
      stream.visible=pour>.002 && pour<.998
      barrel.rotation.z=Math.PI*T.MathUtils.smootherstep(f,.87,1)
    }
  }
  return {root,dispose:clear,pose(s:State,t:number,yaw:number,pitch:number,pulse:number){
    const name=forms[s.form]
    const id=JSON.stringify([name,s.label,s.date])
    if(key!==id){
      clear();key=id
      if(name==='Crystal'){
        mesh(new T.SphereGeometry(1.82,112,80),'GLASS ORB')
        const text=mesh(lettering(s.label && supportsName(s.label)?s.label:'Aura'),'ORB')
        text.scale.setScalar(.57)
      }else if(name==='Coin'){
        texture=inscription(s.label||'A',s.date||'MMXXVI')
        mesh(new T.CylinderGeometry(1.83,1.83,.31,256).rotateX(Math.PI/2),'COIN')
        for(const z of [-.144,.144])mesh(new T.TorusGeometry(1.783,.049,14,160)).position.z=z
      }else if(name==='Ink')root.add(droplets(s.label||'Ink',finish('INK')))
      else timepiece(s.label||'Tempus')
    }
    const arc=s.auto?Math.sin(t):0
    root.rotation.set(pitch+arc*.033,yaw+arc*(name==='Coin'?.37:.14),0)
    root.scale.setScalar(pulse)
    clock?.(t)
  }}
}
