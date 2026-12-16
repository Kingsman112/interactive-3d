import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

import {lettering,particles,supportsName} from './objects'
import {engraving} from './engraving'
import {coatings} from './finish'
import {lighting} from './lighting'
import {SoftBody,cameraPath,chooseQuality} from './motion'
import {placeXR} from './room'
import {keepsakes} from './keepsakes'
import {iceShape} from './ice'
import {jellyFloor,jellyPose} from './jelly'
import {liquidModels} from './liquids'
import {isGlacier,isJelly,personalForm,palette,loopPose,liquidFor,rocks,facingFront,rigidSurface,type State} from './design'
export const clamp = T.MathUtils.clamp

export function studio(canvas:HTMLCanvasElement,s:State){
  const gl=canvas.getContext('webgl2',{antialias:true,alpha:true})
  if(!gl) throw Error('WebGL 2 is unavailable. Enable graphics acceleration and reload.')
  const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true})
  const scene=new T.Scene()
  const objects=new T.Group()
  const viewer=new T.PerspectiveCamera(52,1,.015,100)
  let immersive=false,cameraFeed=false,orientation=0
  scene.add(objects)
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
  const camera=new T.PerspectiveCamera(34,1,.1,100)
  const rig=lighting(), body=new SoftBody()
  const mark=engraving()
  const surfaces=coatings(rig,body,mark)
  const liquid=liquidModels(surfaces.standard)
  const pieces=keepsakes(surfaces.standard.uniforms)
  objects.add(liquid.root,pieces.root)
  let quality=0, tier=1, held=false
  const initial=chooseQuality(0,matchMedia('(pointer:coarse)').matches,navigator.hardwareConcurrency||4,
    (navigator as Navigator & {deviceMemory?:number}).deviceMemory??6)
  let auto=initial,slowFrames=0
  const center=new T.Vector3(0,0,-10)
  let span=6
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
  const material=surfaces.standard
  const photoFinish=surfaces.photo
  photoFinish.side=T.DoubleSide
  const feature=new T.Mesh(new T.BufferGeometry(),material)
  let text='',photo=false,featureHeight=1
  function install(geo:T.BufferGeometry,isPhoto=false){
    feature.geometry.userData.texture?.dispose();feature.geometry.dispose()
    feature.geometry=geo
    feature.material=isPhoto?photoFinish:material
    featureHeight=Math.max(.01,geo.boundingBox!.max.y-geo.boundingBox!.min.y)
    photo=isPhoto
    text=isPhoto?'':s.name
  }
  feature.layers.enable(1)
  objects.add(feature)
  const stack=new T.InstancedMesh(geometry,material,60)
  stack.frustumCulled=false
  stack.layers.enable(1)
  objects.add(stack)
  const part=new T.Object3D()
  const shade=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 v;void main(){gl_FragColor=vec4(.13,.1,.075,.22*exp(-dot(v,v)*19.)+.16*exp(-dot(v,v)*56.));}'
  }))
  scene.add(shade)
  let suspended=false,yaw=s.yaw,pitch=s.pitch,zoom=s.zoom,frame=0,previous=0,dirty=true
  rig.ready.then(()=>{dirty=true})
  let exporting=false,editingFold=false
  let level=()=>0
  function resize(){
    if(exporting||immersive)return
    tier=quality||auto
    const limit=tier===1?950000:tier===2?2300000:5000000
    const cap=Math.sqrt(limit/Math.max(1,canvas.clientWidth*canvas.clientHeight))
    renderer.setPixelRatio(Math.min(devicePixelRatio,tier===1?1:2,cap))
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
    if(immersive || exporting || (suspended && !dirty))return
    if(!suspended && body.active){body.advance(dt,held);dirty=true}
    if(s.playing && !suspended){
      // Account for thermal throttling and low-power GPUs after initialization.
      if(!quality && auto>1 && !document.hidden){
        slowFrames=dt>.028?slowFrames+1:Math.max(0,slowFrames-2)
        if(slowFrames>=24){auto--;slowFrames=0;resize()}
      }
      s.phase+=dt*s.speed
      if(s.auto && !(editingFold && !s.fold.repeat) && !s.name && !photo && !rocks(s.form) && !facingFront(s))s.yaw+=dt*.23*s.speed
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
  function updateEngraving(){
    mark.update(!photo && !s.name && liquidFor(s.form)?.name==='Fold'?s.fold:undefined,()=>{dirty=true})
  }
  function render(w:number,h:number,poster:boolean,phase=s.phase,angle=yaw,beat=level(),transparent=false,jitterX=0,jitterY=0){
    if(!w||!h)return
    if(immersive || cameraFeed){transparent=true;angle+=orientation}
    if(s.name && s.name!==text && supportsName(s.name)) install(lettering(s.name))
    const special=photo || !!(s.name && text===s.name)
    feature.visible=special
    updateEngraving()
    const look=special?undefined:liquidFor(s.form)
    const jelly=look?.name==='Jelly'
    const ice=look?.name==='Glacier'
    const grounded=jelly||ice
    liquid.floor.visible=ice || (jelly && !transparent)
    pieces.root.visible=!!look && personalForm(s.form)
    liquid.root.visible=!!look && !pieces.root.visible
    stack.visible=!special && !look
    const [top,bottom]=palette(s,photo)
    const surface=photo ? photoFinish : material
    const u=surface.uniforms
    u.paint.value.set(top)
    u.base.value.set(bottom)
    u.style.value=s.material
    u.orb.value=0
    u.gloss.value=s.gloss/100
    const rigid=!photo && rigidSurface(s)
    u.elastic.value=rigid ? 0 : s.elastic/100
    u.cursor.value.set(body.x,body.y)
    u.exposure.value=s.exposure/100
    u.photoMap.value=photo ? feature.geometry.userData.texture : null
    // Keep camera and orbit time independent of soft shape animation.
    u.phase.value=rigid && look?.name!=='Crown' ? 0 : phase
    u.height.value=featureHeight
    u.bend.value=rigid ? 0 : s.twist/115
    u.beat.value=beat
    u.dark.value=Number(s.dark)
    const side=look?.name==='Rose' ? T.DoubleSide : T.FrontSide
    if(!photo && surface.side!==side){
      surface.side=surfaces.depth.side=side
      surface.needsUpdate=surfaces.depth.needsUpdate=true
    }
    surface.transparent=s.material===1
    surface.depthWrite=s.material!==1
    scene.background=transparent?null:background.set(s.dark?'#101117':'#f4f3ef')
    shade.visible=!transparent && !s.dark && !grounded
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
    const pulse=rigid ? 1 : 1+beat*.14
    const height=look?3.75:(s.layers-1)*s.spacing/100
    const size=special?5.9:Math.max(5.8,height+2.25)
    const aspect=w/h
    const [truck,boom,dolly]=cameraPath(s.camera,phase,s.travel)
    span=Math.max(size/.9,(special?(poster?5.25:6):!poster && w>780?5.8:4.5)/aspect)*100/zoom
    camera.aspect=aspect
    if(look && aspect<.91 && s.camera)span*=1.09
    camera.fov=2*Math.atan(span/26)*180/Math.PI
    const path=photo?.19:1
    const elevation=grounded?Math.tan(clamp(pitch+boom*.42,.1,1.24)):boom*path
    camera.position.set(truck*path,elevation,1).normalize().multiplyScalar(13/dolly).add(center)
    camera.lookAt(center)
    if(jitterX||jitterY)camera.setViewOffset(w,h,jitterX,jitterY,w,h)
    else camera.clearViewOffset()
    camera.updateProjectionMatrix()
    if(pieces.root.visible)pieces.pose(s,phase,angle,pitch,pulse)
    else if(look){
      if(ice){
        const {x,y,z,rounding}=iceShape(s.material===18?s.ice.melt:0)
        u.isolated.value=Number(transparent)
        u.iceBlock.value.set(x,y,z,rounding)
        u.iceFinish.value.set(s.ice.melt/100,s.ice.frost/100,s.ice.fractures/100)
      }
      if(jelly){
        const force=body.positions[clamp(Math.round((body.y/5+.5)*31),0,31)]
        const {radius,height,leanX,leanZ}=jellyPose(s.jelly,phase,u.elastic.value,force,beat,angle,body.x)
        u.gelBody.value.set(radius,height,s.jelly.shape,u.elastic.value)
        u.gelLean.value.set(leanX,leanZ)
        u.gelDetails.value.set(s.jelly.bubbles/100,s.jelly.density/100)
      }
      const sway=facingFront(s) && s.auto ? Math.sin(phase)*.16 : 0
      u.orb.value=liquid.pose(look,s.form,phase,angle+sway,pitch,pulse,s.auto,rigid)
    }
    if(special){
      feature.position.set(0,.1,-10)
      const parallax=photo?s.twist/2400:.35
      const tilt=photo?(s.auto?parallax*.1:0):.045
      feature.rotation.set(pitch+tilt*Math.cos(phase),angle+(s.auto?parallax*Math.sin(phase):0),0)
      feature.scale.set(pulse,pulse,photo?s.layers/32:s.spacing/12*(.5+s.layers/64))
    }else if(!look){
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
    const foot=special?-featureHeight/2-.46:look?-2.04:-height/2*Math.cos(pitch)-1.45*Math.abs(Math.sin(pitch))-.22
    shade.scale.set(s.name?7:5,.83,1)
    shade.position.set(-.16*rig.uniforms.light.value.x,foot,-10.25)
    // Quality changes the light pass, spatial sampling, reflection detail and pixel budget.
    const detail=immersive?0:Math.min(tier-1,2)
    const directLighting=(jelly && s.material===17)||(ice && s.material===18)
    rig.update(s.rig,photo || directLighting?0:detail,special?6:size,jitterX*.37,jitterY*.37)
    if(!photo && !directLighting && !pieces.root.visible)rig.shadows(renderer,scene,surfaces.depth)
    else rig.uniforms.detail.value=0
    renderer.render(scene,immersive?viewer:camera)
  }
  draw(performance.now())
  return {
    cameraOverlay(on:boolean,rotation=0){cameraFeed=on;orientation=rotation;dirty=true},
    place(session:XRSession,overlay:HTMLElement,done:()=>void){
      immersive=true
      let last=0
      return placeXR(renderer,scene,objects,session,overlay,time=>{
        if(last && s.playing)s.phase+=clamp((time-last)/1000,0,.05)*s.speed
        last=time
        render(canvas.width,canvas.height,false)
      },()=>{immersive=false;resize();done()},!photo && (isJelly(s)||isGlacier(s))?-jellyFloor:undefined)
    },
    editFold(on:boolean){editingFold=on;dirty=true},
    quality(){return {choice:quality,auto}},
    setQuality(next:number){
      if(!next){auto=initial;slowFrames=0}
      quality=next
      resize()
    },
    interact(x:number,y:number,strength:number,press:boolean){
      if(!s.elastic || immersive || cameraFeed || photo || suspended || exporting || rigidSurface(s))return
      const w=canvas.clientWidth,h=canvas.clientHeight
      const px=(x-.5)*span*w/h,py=(.5-y)*span
      if(Math.abs(px)>2.8||Math.abs(py)>2.9){held=false;body.release();return}
      held=press
      body.push(px,py,strength)
    },
    release(){held=false;body.release()},
    setAudio(fn:()=>number){level=fn},
    usePhoto(geometry:T.BufferGeometry){install(geometry,true);dirty=true},
    clearPhoto(){
      if(photo){feature.geometry.userData.texture?.dispose();feature.geometry.dispose();feature.geometry=new T.BufferGeometry();photo=false;dirty=true}
    },
    hasPhoto(){return photo},
    refresh(){
      if(body.active && (!s.elastic || rigidSurface(s))){body.reset();held=false}
      dirty=true
    },
    reset(){body.reset();held=false;yaw=s.yaw;pitch=s.pitch;zoom=s.zoom;dirty=true},
    suspend(value:boolean){suspended=value;dirty=true},
    snapshot(): State { return {...s,yaw,pitch} },
    // Change the drawing buffer only for this frame. Keep the CSS and orbit intact.
    async capture(width?:number,height?:number,transparent=false):Promise<Blob>{
      updateEngraving()
      await Promise.all([mark.ready(),rig.ready])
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
    async progressive(width:number|undefined,height:number|undefined,transparent:boolean,signal:AbortSignal,progress:(n:number)=>void){
      updateEngraving()
      await Promise.all([mark.ready(),rig.ready])
      const w=width||canvas.width,h=height||canvas.height
      const output=document.createElement('canvas')
      output.width=w;output.height=h
      const ctx=output.getContext('2d')!
      const beat=level(),samples=12
      exporting=true
      const prev=tier
      try{
        tier=4
        renderer.setDrawingBufferSize(w,h,1)
        for(let i=0;i<samples;i++){
          signal.throwIfAborted()
          const r=.55*Math.sqrt((i+.5)/samples)
          const a=i*2.39996323
          render(w,h,!!width,s.phase,yaw,beat,transparent,r*Math.cos(a),r*Math.sin(a))
          if(transparent){
            ctx.globalCompositeOperation='lighter'
            ctx.globalAlpha=(i===samples-1?24:21)/255
          }else ctx.globalAlpha=1/(i+1)
          ctx.drawImage(canvas,0,0)
          progress(i+1)
          await new Promise<void>(resolve=>setTimeout(resolve,0))
        }
        return await new Promise<Blob>((resolve,reject)=>output.toBlob(b=>b?resolve(b):reject(Error('PNG unavailable'))))
      }finally{
        output.width=1
        tier=prev
        exporting=false
        resize()
        render(canvas.clientWidth,canvas.clientHeight,false)
      }
    },
    async movie(width:number,height:number,run:(frame:(t:number,volume:number)=>HTMLCanvasElement)=>Promise<Blob>){
      updateEngraving()
      await Promise.all([mark.ready(),rig.ready])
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
      mark.dispose();rig.dispose();surfaces.depth.dispose();liquid.dispose();pieces.dispose()
      stack.dispose();geometry.dispose();material.dispose()
      for(const mesh of [shade,stars,halo]){mesh.geometry.dispose();mesh.material.dispose()}
      feature.geometry.userData.texture?.dispose();feature.geometry.dispose();photoFinish.dispose();renderer.dispose()
    }
  }
}
