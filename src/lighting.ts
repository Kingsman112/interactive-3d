import * as T from 'three'
import {grainMap,studioMap} from './textures'
import studioUrl from './studio.bin?url'

export const rigs = [
  // direction, radiance and environment tint, all in linear RGB
  {key:[-.68,1,.64], color:[3.9,3.7,3.45], tint:[.92,.97,1.12]},
  {key:[.94,.65,.35],color:[5.6,3.3,1.8], tint:[1.24,.87,.68]},
  {key:[-.9,.51,.22],color:[2.25,3.7,6.2], tint:[.73,.95,1.42]},
  {key:[.25,.86,-.55],color:[5.2,5.8,6], tint:[.87,.9,1.25]}
]

export function lighting(){
  const camera=new T.OrthographicCamera(-4,4,4,-4,.1,44)
  camera.layers.set(1)
  const center=new T.Vector3(0,0,-10)
  let map:T.WebGLRenderTarget|undefined
  const uniforms={
    light:{value:new T.Vector3()},power:{value:new T.Vector3()},tint:{value:new T.Vector3()},
    sunMatrix:{value:new T.Matrix4()},shadowMapDepth:{value:null as T.DepthTexture|null},
    probe:{value:null as T.DataTexture|null},hasProbe:{value:false},noiseMap:{value:grainMap()},
    detail:{value:0},shadowStep:{value:0},exposure:{value:1}
  }
  let disposed=false
  const ready=fetch(studioUrl).then(async response=>{
    if(!response.ok)throw Error(response.statusText)
    const bytes=new Uint8Array(await response.arrayBuffer())
    if(disposed)return
    uniforms.probe.value=studioMap(bytes)
    uniforms.hasProbe.value=true
  }).catch(error=>console.warn('Using fallback studio lighting',error))
  return {
    uniforms,ready,
    update(rig:number,tier:number,span:number,dx=0,dy=0){
      const {key,color,tint}=rigs[rig]
      const dir=uniforms.light.value.fromArray(key)
      dir.x+=dx;dir.z+=dy;dir.normalize()
      uniforms.power.value.fromArray(color)
      uniforms.tint.value.fromArray(tint)
      uniforms.detail.value=tier
      const size=tier>=2?2048:1024
      if(tier===0){
        uniforms.shadowMapDepth.value=null
        map?.dispose();map=undefined
        return
      }
      if(!map || map.width!==size){
        map?.dispose()
        map=new T.WebGLRenderTarget(size,size,{depthTexture:new T.DepthTexture(size,size,T.UnsignedIntType)})
      }
      const r=Math.max(3.45,span*.59)
      camera.left=camera.bottom=-r
      camera.top=camera.right=r
      camera.position.copy(dir).multiplyScalar(20).add(center)
      camera.lookAt(center)
      camera.updateMatrixWorld()
      camera.updateProjectionMatrix()
      uniforms.sunMatrix.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
      uniforms.shadowMapDepth.value=map.depthTexture
      uniforms.shadowStep.value=1/size
    },
    shadows(renderer:T.WebGLRenderer,scene:T.Scene,depth:T.Material){
      if(!map)return
      const output=renderer.getRenderTarget()
      scene.overrideMaterial=depth
      try{
        renderer.setRenderTarget(map)
        renderer.render(scene,camera)
      }finally{
        scene.overrideMaterial=null
        renderer.setRenderTarget(output)
      }
    },
    dispose(){
      disposed=true
      map?.dispose()
      uniforms.probe.value?.dispose()
      uniforms.noiseMap.value.dispose()
    }
  }
}

// Physical GGX specular lobe with Schlick visibility and Fresnel.
export const studioLighting=`
uniform vec3 light,power,tint;
uniform mat4 sunMatrix;
uniform sampler2D shadowMapDepth,probe;
uniform bool hasProbe;
uniform highp sampler3D noiseMap;
float noise3(vec3 p){return texture(noiseMap,p/64.).r-.5;}
uniform float detail,shadowStep,exposure;
float visibility(vec3 world,vec3 N){
  if(detail<.5)return 1.;
  vec3 q=(sunMatrix*vec4(world+N*.005,1.)).xyz*.5+.5;
  // Compare each tap at the receiver plane's depth for that texel.
  // A constant bias leaves stripes on the sloping sides of Fold.
  vec3 x=dFdx(q),y=dFdy(q);
  float det=x.x*y.y-x.y*y.x;
  vec2 slope=vec2(x.z*y.y-y.z*x.y,y.z*x.x-x.z*y.x)*sign(det)/max(abs(det),1e-12);
  slope=clamp(slope,vec2(-1.),vec2(1.));
  if(any(greaterThan(abs(q.xy-.5),vec2(.5))))return 1.;
  vec2 cell=floor(q.xy/shadowStep)+.5;
  float shade=0.,total=0.;
  int k=detail>1.5?2:1;
  for(int i=-k;i<=k;i++)for(int j=-k;j<=k;j++){
    vec2 tap=(cell+vec2(i,j))*shadowStep;
    vec2 offset=tap-q.xy;
    float z=texture2D(shadowMapDepth,tap).r-dot(slope,offset);
    vec2 weights=max(vec2(0.),float(k)+.5-abs(offset)/shadowStep);
    float weight=weights.x*weights.y;
    shade+=weight*smoothstep(-.00032,.00004,z-q.z);
    total+=weight;
  }
  return shade/total;
}
vec3 fresnel(vec3 f0,float x){return f0+(1.-f0)*pow(1.-clamp(x,0.,1.),5.);}
vec3 lamp(vec3 v,vec3 n,vec3 l,vec3 energy,vec3 color,float metal,float rough){
  vec3 h=normalize(v+l);
  float nv=max(.0001,dot(n,v)),nl=max(.0001,dot(n,l)),nh=max(0.,dot(n,h));
  // The studio lamps have finite area, even on mirror finishes.
  float a=rough*rough, a2=a*a+.0025;
  float f=nh*nh*(a2-1.)+1.;
  float D=a2/(3.14159*f*f);
  float k=(rough+1.)*(rough+1.)*.125;
  float G=1./(4.*mix(nv,1.,k)*mix(nl,1.,k));
  vec3 F=fresnel(mix(vec3(.04),color,metal),dot(h,v));
  return nl*energy*(D*F*G+(1.-F)*(1.-metal)*color/3.14159);
}
// Equirectangular studio radiance, prefiltered for alpha = roughness².
// A warm bounce from below and a cool overhead fill separate the contours.
vec3 studio(vec3 r,float rough){
  float up=clamp(r.y,-1.,1.);
  float angle=atan(r.x,r.z+.000001);
  float lod=clamp(log2(max(1.,rough*rough*400.))/1.1,0.,8.);
  vec2 uv=vec2(angle*.15915494+.725,acos(up)*.31830989);
  float radiance=.03+.42*abs(up);
  if(hasProbe)radiance=(exp2(11.*textureLod(probe,uv,lod).r)-1.)/64.;
  vec3 balance=mix(vec3(1.04,.96,.87),vec3(.83,.92,1.09),smoothstep(-.75,.52,up));
  float key=max(0.,dot(r,light));
  float width=.032+rough*rough*.55;
  vec3 softbox=power*exp((key-1.)/width)*(.038/width);
  return radiance*balance*tint*.83+softbox;
}
// A narrow strip reflector makes the bevels of polished lettering legible.
vec3 stripLight(vec3 r,float rough){
  float width=.067+rough*rough;
  float along=(r.y+.27*r.x+.287)/width;
  return tint*max(0.,r.z)*exp(-along*along)*(.095/width);
}
vec3 film(vec3 c){
  c=max(vec3(0.),c*exposure);
  return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
}
`
