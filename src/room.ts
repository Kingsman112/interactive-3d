import * as T from 'three'
import type {studio} from './scene'

// The same model and shaders render in the session. The root is scaled
// from studio units to metres, with a separate child for the studio origin.
export async function placeXR(renderer:T.WebGLRenderer,scene:T.Scene,objects:T.Group,
  session:XRSession,overlay:HTMLElement,render:(t:number)=>void,onEnd:()=>void,baseHeight=1.9){
  const xr=renderer.xr
  const root=new T.Group()
  const ring=new T.Mesh(new T.RingGeometry(.068,.075,56).rotateX(-Math.PI/2),
    new T.MeshBasicMaterial({color:0xffd279,side:T.DoubleSide}))
  const info=overlay.querySelector('output')!
  let source:XRHitTestSource|undefined,placed=false,done=false,heading=0
  const reset=overlay.querySelector<HTMLButtonElement>('#reposition')!
  const size=overlay.querySelector<HTMLInputElement>('#room-size')!
  const turn=overlay.querySelector<HTMLInputElement>('#room-turn')!
  function search(){
    placed=false;root.visible=false;ring.visible=false
    info.textContent='Move slowly over a desk to find a flat surface.'
    reset.hidden=true
  }
  function cleanup(){
    if(done)return
    done=true
    session.removeEventListener('select',select)
    session.removeEventListener('end',cleanup)
    if(session.visibilityState!=='hidden')try{source?.cancel()}catch{/* the session already ended */}
    renderer.setAnimationLoop(null)
    xr.enabled=false
    reset.onclick=null
    scene.remove(root,ring);scene.add(objects)
    objects.position.set(0,0,0)
    ring.geometry.dispose();ring.material.dispose()
    onEnd()
  }
  function select(){
    if(placed || !ring.visible)return
    root.position.copy(ring.position)
    const eye=xr.getCamera().position
    heading=Math.atan2(eye.x-ring.position.x,eye.z-ring.position.z)
    placed=true;root.visible=true;ring.visible=false
    reset.hidden=false;info.textContent='Placed on your desk'
  }
  try{
    xr.enabled=true
    xr.setReferenceSpaceType('local')
    await xr.setSession(session)
    session.addEventListener('end',cleanup)
    const viewer=await session.requestReferenceSpace('viewer')
    source=await session.requestHitTestSource?.({space:viewer})
    if(!source||done)throw Error('Surface tracking unavailable')
    root.add(objects);scene.add(root,ring)
    objects.position.set(0,baseHeight,10)
    search()
    reset.onclick=search
    session.addEventListener('select',select)
    renderer.setAnimationLoop((time,frame)=>{
      const ref=xr.getReferenceSpace()
      if(!placed && ref && source && frame){
        const pose=frame.getHitTestResults(source)[0]?.getPose(ref)
        const flat=!!pose && pose.transform.matrix[5]>.9
        if(ring.visible!==flat)info.textContent=flat?'Tap to place the sculpture.':'Point at a clear, flat surface.'
        ring.visible=flat
        if(pose && flat)ring.position.setFromMatrixPosition(new T.Matrix4().fromArray(pose.transform.matrix))
      }
      root.scale.setScalar(.044*size.valueAsNumber/100)
      root.rotation.y=heading+turn.valueAsNumber*Math.PI/180
      render(time)
    })
  }catch(e){
    await session.end().catch(()=>{})
    cleanup()
    throw e
  }
}

const get=(id:string)=>document.getElementById(id)!
export function connectRoom(view:ReturnType<typeof studio>){
  const prompt=get('room-dialog') as HTMLDialogElement
  const overlay=get('room'),stage=get('stage')
  const live=get('room-video') as HTMLVideoElement
  const info=get('room-info'),status=get('room-status')
  const size=get('room-size') as HTMLInputElement,turn=get('room-turn') as HTMLInputElement
  const xrButton=get('xr-start') as HTMLButtonElement
  const preview=get('camera-start') as HTMLButtonElement
  let session:XRSession|undefined,stream:MediaStream|undefined
  let ticket=0,drag=-1,x=0,y=0
  const abort=new AbortController()
  function restore(){
    ticket++
    session=undefined
    stream?.getTracks().forEach(t=>t.stop())
    stream=undefined;live.srcObject=null
    view.cameraOverlay(false)
    overlay.hidden=true;live.hidden=true
    document.body.classList.remove('placing')
    stage.style.removeProperty('transform')
    preview.disabled=xrButton.disabled=false
    drag=-1;x=y=0
  }
  function exit(){
    if(session)void session.end().catch(restore)
    else if(stream||!overlay.hidden)restore()
  }
  function show(manual:boolean){
    prompt.close()
    overlay.hidden=false
    live.hidden=!manual
    get('reposition').hidden=true
    document.body.classList.add('placing')
    size.value=manual?'70':'100'
    turn.value='0'
    status.textContent=manual?'Camera preview · Drag to position':'Looking for your desk…'
  }
  get('place').onclick=async()=>{
    const effects=get('effects-dialog') as HTMLDialogElement
    effects.close()
    info.textContent=''
    prompt.showModal()
    xrButton.hidden=true
    const supported=await navigator.xr?.isSessionSupported('immersive-ar').catch(()=>false)
    xrButton.hidden=!supported
    get('room-help').textContent=supported?
      'Scan a flat surface, then tap to place your design. You can also position it manually in the camera preview.':
      'This browser has no tracked AR. Use the camera preview to drag your design into position, or try a WebXR phone for desk tracking.'
  }
  function error(text:string){
    restore()
    if(!prompt.open)prompt.showModal()
    info.textContent=text
  }
  xrButton.onclick=async()=>{
    xrButton.disabled=preview.disabled=true
    try{
      session=await navigator.xr!.requestSession('immersive-ar',{requiredFeatures:['hit-test'],
        optionalFeatures:['dom-overlay'],domOverlay:{root:overlay}})
      if(!prompt.open){exit();restore();return}
      show(false)
      await view.place(session,overlay,restore)
    }catch{error('Could not start surface tracking. Allow AR access or use the camera preview.')}
  }
  preview.onclick=async()=>{
    const token=++ticket
    preview.disabled=xrButton.disabled=true
    info.textContent='Waiting for camera access…'
    try{
      const video=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false})
      if(token!==ticket || !prompt.open){video.getTracks().forEach(t=>t.stop());return}
      stream=video;live.srcObject=video
      await live.play()
      if(token!==ticket || !prompt.open){restore();return}
      stream.getVideoTracks()[0].onended=restore
      show(true)
      view.cameraOverlay(true)
      transform()
    }catch{
      if(token===ticket)error('Camera unavailable. Allow camera access and retry on a supported device.')
    }
  }
  prompt.onclose=()=>{if(overlay.hidden)restore()}
  function transform(){
    if(!stream)return
    stage.style.transform='translate('+x+'px,'+y+'px) scale('+size.valueAsNumber/100+')'
    view.cameraOverlay(true,turn.valueAsNumber*Math.PI/180)
  }
  size.oninput=turn.oninput=transform
  overlay.onpointerdown=e=>{
    if(!stream||e.target!==overlay)return
    drag=e.pointerId;overlay.setPointerCapture(drag)
    x=e.clientX-innerWidth/2;y=e.clientY-innerHeight/2;transform()
  }
  overlay.onpointermove=e=>{
    if(e.pointerId!==drag)return
    x=e.clientX-innerWidth/2;y=e.clientY-innerHeight/2;transform()
  }
  overlay.onlostpointercapture=()=>{drag=-1}
  overlay.addEventListener('beforexrselect',e=>{if(e.target!==overlay)e.preventDefault()})
  get('room-exit').onclick=exit
  window.addEventListener('pagehide',exit,{signal:abort.signal})
  return {exit,dispose(){abort.abort();exit()}}
}
