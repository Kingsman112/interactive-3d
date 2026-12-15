import * as T from 'three'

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
    detail:{value:0},shadowStep:{value:0},exposure:{value:1}
  }
  return {
    uniforms,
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
    dispose(){map?.dispose()}
  }
}

// Physical GGX specular lobe with Schlick visibility and Fresnel.
export const studioLighting=`
uniform vec3 light,power,tint;
uniform mat4 sunMatrix;
uniform sampler2D shadowMapDepth;
uniform float detail,shadowStep,exposure;
float visibility(vec3 world,vec3 N){
  if(detail<.5)return 1.;
  vec3 q=(sunMatrix*vec4(world+N*.005,1.)).xyz*.5+.5;
  if(any(greaterThan(abs(q.xy-.5),vec2(.5))))return 1.;
  float bias=.00016+.00045*(1.-abs(dot(N,light)));
  float shade=0.;
  int k=detail>1.5?2:1;
  for(int i=-k;i<=k;i++)for(int j=-k;j<=k;j++){
    float z=texture2D(shadowMapDepth,q.xy+vec2(i,j)*shadowStep*1.28).r;
    shade+=smoothstep(-.00022,.00015,z-q.z+bias);
  }
  return shade/float((k*2+1)*(k*2+1));
}
vec3 fresnel(vec3 f0,float x){return f0+(1.-f0)*pow(1.-clamp(x,0.,1.),5.);}
vec3 lamp(vec3 v,vec3 n,vec3 l,vec3 energy,vec3 color,float metal,float rough){
  vec3 h=normalize(v+l);
  float nv=max(.0001,dot(n,v)),nl=max(.0001,dot(n,l)),nh=max(0.,dot(n,h));
  float a=rough*rough, a2=a*a;
  float f=nh*nh*(a2-1.)+1.;
  float D=a2/(3.14159*f*f+.00001);
  float k=(rough+1.)*(rough+1.)*.125;
  float G=1./(4.*mix(nv,1.,k)*mix(nl,1.,k));
  vec3 F=fresnel(mix(vec3(.04),color,metal),dot(h,v));
  return nl*energy*(D*F*G+(1.-F)*(1.-metal)*color/3.14159);
}
// Rectangular softboxes, horizon strip and flags in the reflected direction.
float panel(vec2 p,vec2 size,float blur){
  return 1.-smoothstep(-blur,blur,max(abs(p.x)-size.x,abs(p.y)-size.y));
}
vec3 studio(vec3 r,float rough){
  float b=.012+rough*rough*.72;
  float h=r.y+.18*r.x;
  vec3 sky=mix(vec3(.033,.044,.064),tint*.72,smoothstep(-.05,.91,h));
  sky+=vec3(.67,.61,.55)*smoothstep(.08,.97,-h);
  sky*=.19+.81*smoothstep(.015,.09+b,abs(h+.14));
  sky+=tint*3.65*panel(vec2(r.x-.42,r.y-.55),vec2(.4,.17),b);
  sky+=vec3(2.4,2.18,1.94)*panel(vec2(r.x+.72,r.y-.2),vec2(.11,.62),b);
  if(detail>1.5){
    sky+=vec3(1.8,2.,2.5)*panel(vec2(r.z-.55,r.x-.73),vec2(.065,.25),b);
    sky+=vec3(1.6)*panel(vec2(r.x+.41,r.y+.62),vec2(.2,.035),b);
  }
  sky+=vec3(2.8)*exp(-abs(h-.08)*32.);
  return mix(sky,vec3(.46),rough*rough);
}
vec3 film(vec3 c){
  c=max(vec3(0.),c*exposure);
  return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
}
`
