import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

import {lettering,particles,supportsName} from './objects'
import {coating} from './finish'
import {palette,loopPose,type State} from './design'
export const clamp = T.MathUtils.clamp

export function studio(canvas:HTMLCanvasElement,s:State){
  const gl=canvas.getContext('webgl2',{antialias:true,alpha:true})
  if(!gl) throw Error('WebGL 2 is unavailable. Enable graphics acceleration and reload.')
  const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true})
  const scene=new T.Scene()
  const background=new T.Color()
  const halo = new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:{tint:{value:new T.Color()},power:{value:0}},
    depthWrite:false,transparent:true,
    vertexShader:'varying vec2 v; void main(){v=position.xy; gl_Position=vec4(position.xy,.999,1.);}',
    fragmentShader:`varying vec2 v; uniform vec3 tint; uniform float power;
      void main(){
        float spot=pow(max(0.,1.-dot(v,v)),2.);
        gl_FragColor=vec4(tint,power*spot);
      }`
  }))
  halo.frustumCulled=false
  halo.renderOrder=-3
  const stars=particles()
  stars.renderOrder=-2
  scene.add(halo,stars)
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
  const material=coating()
  const photoFinish=coating(true)
  photoFinish.side=T.DoubleSide
  const feature=new T.Mesh(new T.BufferGeometry(),material)
  let text='',photo=false,featureHeight=1
  function install(geo:T.BufferGeometry,isPhoto=false){
    feature.geometry.dispose()
    feature.geometry=geo
    feature.material=isPhoto?photoFinish:material
    featureHeight=Math.max(.01,geo.boundingBox!.max.y-geo.boundingBox!.min.y)
    photo=isPhoto
    text=isPhoto?'':s.name
  }
  scene.add(feature)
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
  let suspended=false,yaw=s.yaw,pitch=s.pitch,zoom=s.zoom,frame=0,previous=0,dirty=true
  let exporting=false
  let level=()=>0
  function resize(){
    if(exporting)return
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
    if(exporting || (suspended && !dirty))return
    if(s.playing && !suspended){
      s.phase+=dt*s.speed
      if(s.auto && !s.name && !photo)s.yaw+=dt*.23*s.speed
    }else if(!dirty && Math.abs(yaw-s.yaw)+Math.abs(pitch-s.pitch)+Math.abs(zoom-s.zoom)<.0001)return
    if(suspended){
      render(canvas.clientWidth,canvas.clientHeight,false)
      dirty=false
      return
    }
    dirty=false
    const ease=1-Math.exp(-14*dt)
    yaw+=(s.yaw-yaw)*ease
    pitch+=(s.pitch-pitch)*ease
    zoom+=(s.zoom-zoom)*ease
    render(canvas.clientWidth,canvas.clientHeight,false)
  }
  function render(w:number,h:number,poster:boolean,phase=s.phase,angle=yaw,beat=level(),transparent=false){
    if(s.name && s.name!==text && supportsName(s.name)) install(lettering(s.name))
    const special=photo || !!(s.name && text===s.name)
    feature.visible=special
    stack.visible=!special
    const [top,bottom]=palette(s)
    const surface=photo ? photoFinish : material
    const u=surface.uniforms
    u.paint.value.set(top)
    u.base.value.set(bottom)
    u.style.value=s.material
    u.phase.value=phase
    u.height.value=featureHeight
    u.bend.value=s.twist/115
    u.beat.value=beat
    u.dark.value=Number(s.dark)
    surface.transparent=s.material===1
    surface.depthWrite=s.material!==1
    scene.background=transparent?null:background.set(s.dark?'#101117':'#f4f3ef')
    shade.visible=!transparent && !s.dark
    halo.visible=s.dark && !transparent
    halo.material.uniforms.tint.value.set(bottom).convertLinearToSRGB()
    halo.material.uniforms.power.value=(s.material===3?.35:.16)+.1*beat
    stars.visible=!!s.sky && !transparent
    if(stars.visible){
      const a=stars.material.uniforms
      a.phase.value=phase
      a.beat.value=beat
      a.color.value.set(top).convertLinearToSRGB()
      a.sky.value=s.sky
      a.scale.value=Math.max(.7,canvas.height/670)
      stars.rotation.set(s.sky===2?1.06:.1,.15,phase)
    }
    const pulse=1+beat*.14
    const height=(s.layers-1)*s.spacing/100
    const size=special?5.9:Math.max(5.8,height+2.25)
    const aspect=w/h
    const span=Math.max(size/.9,(special?(poster?5.2:6):!poster && w>780?5.8:4.35)/aspect)*100/zoom
    camera.top=span/2
    camera.bottom=-camera.top
    camera.right=camera.top*aspect
    camera.left=-camera.right
    camera.updateProjectionMatrix()
    if(special){
      feature.position.set(0,.1,-10)
      feature.rotation.set(pitch+.055*Math.cos(phase),angle+(s.auto?.35*Math.sin(phase):0),0)
      feature.scale.set(pulse,pulse,s.spacing/12*(.5+s.layers/64))
    }else{
      stack.scale.setScalar(pulse)
      stack.rotation.x=pitch
      stack.position.set(0,.12,-10)
      stack.count=s.layers
      material.uniforms.last.value=s.layers-1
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
        part.position.set(x*Math.cos(angle)+z*Math.sin(angle),t*height,z*Math.cos(angle)-x*Math.sin(angle))
        part.scale.set(width,1,depth)
        part.rotation.y=angle+t*s.twist*Math.PI/180+(.14+.34*beat)*wave
        part.updateMatrix()
        stack.setMatrixAt(i,part.matrix)
      }
      stack.instanceMatrix.needsUpdate=true
    }
    shade.scale.set(5,.86,1)
    shade.position.set(0,special?-featureHeight/2-.46:-height/2*Math.cos(pitch)-1.45*Math.abs(Math.sin(pitch))-.18,-15)
    renderer.render(scene,camera)
  }
  draw(performance.now())
  return {
    setAudio(fn:()=>number){level=fn},
    usePhoto(geometry:T.BufferGeometry){install(geometry,true);dirty=true},
    clearPhoto(){
      if(photo){feature.geometry.dispose();feature.geometry=new T.BufferGeometry();photo=false;dirty=true}
    },
    hasPhoto(){return photo},
    refresh(){dirty=true},
    reset(){yaw=s.yaw;pitch=s.pitch;zoom=s.zoom;dirty=true},
    suspend(value:boolean){suspended=value;dirty=true},
    snapshot(): State { return {...s,yaw,pitch} },
    // Change the drawing buffer only for this frame. Keep the CSS and orbit intact.
    capture(width?:number,height?:number,transparent=false):Promise<Blob>{
      const w=canvas.clientWidth,h=canvas.clientHeight
      const original=renderer.getPixelRatio()
      const fixed=!!(width && height)
      try{
        if(width && height){
          renderer.setDrawingBufferSize(width,height,1)
          render(width,height,true,s.phase,yaw,level(),transparent)
        }else render(w,h,false,s.phase,yaw,level(),transparent)
        return new Promise((resolve,reject)=>{
          canvas.toBlob(blob=>blob ? resolve(blob) : reject(Error('PNG unavailable')))
        })
      }finally{
        if(fixed || transparent){
          renderer.setDrawingBufferSize(w,h,original)
          render(w,h,false)
        }
      }
    },
    async movie(width:number,height:number,run:(frame:(t:number,volume:number)=>HTMLCanvasElement)=>Promise<Blob>){
      const start={...s,yaw}
      exporting=true
      try{
        renderer.setDrawingBufferSize(width,height,1)
        return await run((t,volume)=>{
          const pose=loopPose(start,t,photo)
          render(width,height,true,pose.phase,pose.yaw,volume)
          return canvas
        })
      }finally{
        exporting=false
        resize()
        render(canvas.clientWidth,canvas.clientHeight,false)
      }
    },
    dispose(){
      cancelAnimationFrame(frame)
      observer.disconnect()
      stack.dispose();geometry.dispose();material.dispose()
      for(const mesh of [shade,stars,halo]){mesh.geometry.dispose();mesh.material.dispose()}
      feature.geometry.dispose();photoFinish.dispose();renderer.dispose()
    }
  }
}
