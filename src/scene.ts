import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

export const forms = ['Helix','Ripple','Orbit','Spindle','Wave']
export const defaults = () => ({
  form:0, layers:32, twist:210, spacing:12, speed:1, auto:true, playing:true,
  color:'#fa6026', zoom:100, yaw:-.52, pitch:.32
})
export type State = ReturnType<typeof defaults>
export const clamp = T.MathUtils.clamp

export function studio(canvas:HTMLCanvasElement,s:State){
  const gl=canvas.getContext('webgl2',{antialias:true,alpha:false})
  if(!gl) throw Error('WebGL 2 is unavailable. Enable graphics acceleration and reload.')
  const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true})
  const scene=new T.Scene()
  scene.background=new T.Color('#f4f3ef')
  const camera=new T.OrthographicCamera(-1,1,1,-1,.1,100)
  const geometry=new RoundedBoxGeometry(3.25,.083,1.75,3,.041)
  // Roll the corners in plan independently of the thin edge bevel.
  const {position,normal}=geometry.attributes
  for(let i=0;i<position.count;i++){
    const x=position.getX(i),z=position.getZ(i)
    const nx=normal.getX(i),nz=normal.getZ(i)
    const len=Math.hypot(nx,nz)
    const ux=len?nx/len:Math.sign(x)*.707, uz=len?nz/len:Math.sign(z)*.707
    position.setX(i,x+.19*(ux-Math.sign(x)))
    position.setZ(i,z+.19*(uz-Math.sign(z)))
  }
  const material=new T.ShaderMaterial({
    uniforms:{paint:{value:new T.Color()},last:{value:0}},
    vertexShader:`
      varying vec3 n;
      varying float cap;
      uniform float last;
      void main(){
        mat3 m=mat3(instanceMatrix);
        n=normalMatrix*m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
        cap=float(float(gl_InstanceID)==last);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 n;
      varying float cap;
      uniform vec3 paint;
      void main(){
        vec3 N=normalize(n);
        vec3 L=normalize(vec3(-.8,.85,.55));
        float diffuse=max(dot(N,L),0.);
        float occ=mix(1.-.86*smoothstep(.45,.95,N.y),1.,cap);
        float spec=pow(max(dot(N,normalize(L+vec3(0,0,1))),0.),28.);
        float rim=pow(1.-max(N.z,0.),4.);
        vec3 col=paint*(vec3(.32,.19,.15)+diffuse*1.13+rim*.38)*occ;
        col+=vec3(1.,.85,.68)*(.28*spec+.055*rim)*occ;
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`
  })
  const stack=new T.InstancedMesh(geometry,material,60)
  stack.frustumCulled=false
  scene.add(stack)
  const part=new T.Object3D()
  const shade=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 v;void main(){gl_FragColor=vec4(.22,.14,.08,.24*exp(-dot(v,v)*22.));}'
  }))
  scene.add(shade)
  let phase=0,yaw=s.yaw,pitch=s.pitch,zoom=s.zoom,frame=0,previous=0,dirty=true
  function resize(){
    renderer.setPixelRatio(Math.min(devicePixelRatio,2))
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
    dirty=true
  }
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  function draw(now:number){
    frame=requestAnimationFrame(draw)
    const dt=clamp((now-previous)/1000,0,.05)
    previous=now
    if(s.playing){
      phase+=dt*s.speed
      if(s.auto)s.yaw+=dt*.23*s.speed
    }else if(!dirty && Math.abs(yaw-s.yaw)+Math.abs(pitch-s.pitch)+Math.abs(zoom-s.zoom)<.0001)return
    dirty=false
    const ease=1-Math.exp(-14*dt)
    yaw+=(s.yaw-yaw)*ease
    pitch+=(s.pitch-pitch)*ease
    zoom+=(s.zoom-zoom)*ease
    const height=(s.layers-1)*s.spacing/100
    const size=Math.max(5.8,height+2.25)
    const aspect=canvas.clientWidth/canvas.clientHeight
    const span=Math.max(size/.9,(canvas.clientWidth>780?5.8:4.35)/aspect)*100/zoom
    camera.top=span/2
    camera.bottom=-camera.top
    camera.right=camera.top*aspect
    camera.left=-camera.right
    camera.updateProjectionMatrix()
    stack.rotation.x=pitch
    stack.position.set(0,.12,-10)
    stack.count=s.layers
    material.uniforms.last.value=s.layers-1
    material.uniforms.paint.value.set(s.color)
    for(let i=0;i<s.layers;i++){
      const t=i/(s.layers-1)-.5
      const wave=Math.sin(phase+t*6.28)
      let width=1,depth=1,x=0,z=0
      switch(s.form){
        case 1: width=depth=.78+.23*Math.sin(t*15-phase);break
        case 2: width=depth=.61;x=.87*Math.cos(t*8+phase);z=.87*Math.sin(t*8+phase);break
        case 3: width=depth=.15+.91*Math.cos(t*Math.PI);break
        case 4: x=.72*wave;width=.78;depth=.55;break
      }
      part.position.set(x*Math.cos(yaw)+z*Math.sin(yaw),t*height,z*Math.cos(yaw)-x*Math.sin(yaw))
      part.scale.set(width,1,depth)
      part.rotation.y=yaw+t*s.twist*Math.PI/180+.14*wave
      part.updateMatrix()
      stack.setMatrixAt(i,part.matrix)
    }
    stack.instanceMatrix.needsUpdate=true
    shade.scale.set(5,.86,1)
    shade.position.set(0,-height/2*Math.cos(pitch)-1.45*Math.abs(Math.sin(pitch))-.18,-15)
    renderer.render(scene,camera)
  }
  draw(performance.now())
  return {
    refresh(){dirty=true},
    reset(){phase=0;yaw=s.yaw;pitch=s.pitch;zoom=s.zoom;dirty=true},
    export(){
      renderer.render(scene,camera)
      const link=document.createElement('a')
      link.download='Forma-'+forms[s.form]+'.png'
      link.href=canvas.toDataURL()
      link.click()
    },
    dispose(){
      cancelAnimationFrame(frame)
      observer.disconnect()
      stack.dispose();geometry.dispose();material.dispose()
      shade.geometry.dispose();shade.material.dispose();renderer.dispose()
    }
  }
}
