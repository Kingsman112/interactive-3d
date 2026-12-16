import {count} from "./activity"
import {shareHash,validLine,forms,inscribed,type Delivery,type State} from './design'
import type {studio} from './scene'
import {isNative, saveBlob, shareFile} from './native'
import {setLiveWallpaper} from './updater'

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const formats: Record<string, [number, number] | []> = {
  view: [], phone: [1440, 3200], desktop: [3840, 2160], square: [2048, 2048]
}

export function connectOutput(view: ReturnType<typeof studio>, state: State, audio: {envelope:(sec:number)=>(t:number)=>number}) {
  const sharing = el<HTMLDialogElement>('sharing')
  const exporting = el<HTMLDialogElement>('exporting')
  const url = el<HTMLInputElement>('url')
  const feedback = el('feedback')
  const native = el<HTMLButtonElement>('native')
  const format = el<HTMLSelectElement>('format')
  const save = el<HTMLAnchorElement>('save')
  const preview = el<HTMLImageElement>('print')
  const progress = el('progress')
  const liveWallpaper = el<HTMLButtonElement>('set-live-wallpaper')
  liveWallpaper.hidden = !isNative()
  liveWallpaper.onclick = async () => {
    try {
      const colors = state.colors || '1011172b2434'
      await setLiveWallpaper({top:colors.slice(0,6),bottom:colors.slice(-6),material:state.label || forms[state.form],yaw:state.yaw,pitch:state.pitch})
      feedback.textContent='Opening Android wallpaper preview…'
    } catch { feedback.textContent='Could not open the Android wallpaper preview.' }
  }

  function open(dialog: HTMLDialogElement) {
    view.suspend(true)
    dialog.showModal()
  }
  sharing.onclose = () => view.suspend(false)
  const to=el<HTMLInputElement>('gift-to'),from=el<HTMLInputElement>('gift-from')
  const previewLink=el<HTMLAnchorElement>('preview-gift')
  const modes=Array.from(sharing.querySelectorAll<HTMLButtonElement>('[data-mode]'))
  let mode:Delivery='design',snapshot:State
  function updateLink(){
    const gift=mode==='gift'
    modes.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.mode===mode)))
    el('gift-fields').hidden=!gift
    const link=new URL(location.pathname,location.origin)
    link.hash=shareHash(snapshot,mode,to.value,from.value)
    url.value=previewLink.href=link.href
    previewLink.textContent=gift?'Preview gift':'Open live wallpaper'
    previewLink.hidden=mode==='design'
    const issue=new URL('https://github.com/Kingsman112/interactive-3d/issues/new')
    issue.searchParams.set('title','[Forma] '+(state.name?'3D type':forms[state.form])+' remix')
    issue.searchParams.set('body','My Forma design\n\n'+link.href+'\n\nVote with a thumbs up on this post.')
    const submit=el<HTMLAnchorElement>('submit-work')
    submit.href=issue.href
    submit.hidden=mode!=='design'
    const content=state.name||inscribed(state)||state.label||state.date
    const privacy=content||gift?' Anyone with this link can read the text and reuse any signature.':''
    el('share-note').textContent=(gift?'They open a velvet box to reveal your design.':mode==='live'?
      'Use this URL in a browser wallpaper app. Press Esc to return to Forma.':
      'Anyone with this link can remix it. Submitting to the gallery makes your design and GitHub name public.')+privacy
    feedback.textContent=''
  }
  modes.forEach(btn=>btn.onclick=()=>{mode=btn.dataset.mode as Delivery;updateLink()})
  for(const field of [to,from])field.oninput=()=>{
    if(!validLine(field.value.trim()))field.value=''
    updateLink()
  }
  el('share').onclick = () => {
    if(view.hasPhoto()){
      el('export').click()
      el('export-title').textContent='Share photo as a file'
      return
    }
    snapshot=view.snapshot()
    mode='design'
    updateLink()
    native.hidden = !navigator.share && !isNative()
    open(sharing)
  }
  url.onclick = () => url.select()
  el('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(url.value)
      feedback.textContent = 'Link copied'
    } catch {
      url.focus()
      url.select()
      feedback.textContent = 'Copy the selected link from the field above.'
    }
  }
  native.onclick = async () => {
    try {
      if(isNative()) await shareFile(url.value, mode==='gift'?'A Forma gift':'Forma design')
      else await navigator.share({title: 'Forma', text: mode==='gift'?'A gift for you':mode==='live'?'My live wallpaper':'Remix my design in Forma', url: url.value})
    } catch (e) {
      if (!(e instanceof DOMException && e.name === 'AbortError')) feedback.textContent = 'Use Copy link to share this design.'
    }
  }

  const kind=el<HTMLSelectElement>('kind')
  const length=el<HTMLSelectElement>('length')
  const resolution=el<HTMLSelectElement>('resolution')
  const gifFps=el<HTMLSelectElement>('gif-fps')
  const video=el<HTMLVideoElement>('loop')
  const render=el<HTMLButtonElement>('render')
  const cancel=el<HTMLButtonElement>('cancel')
  const bar=el<HTMLProgressElement>('encoding')
  const screen=el('screen'), phone=el<HTMLButtonElement>('lock')
  el('date').textContent=new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})
  const still=()=>['cutout','png'].includes(kind.value)
  const photographic=()=>still() && view.quality().choice===4
  function previewPhone(on:boolean){
    phone.setAttribute('aria-pressed',String(on))
    screen.classList.toggle('phone',on)
    screen.style.aspectRatio=on?(still()?'9 / 20':'9 / 16'):''
  }
  phone.onclick=()=>{
    if(format.value!=='phone'){
      format.value='phone'
      void prepare()
    }else previewPhone(!screen.classList.contains('phone'))
  }
  save.onclick=async()=>{
    count('exports')
    if(isNative() && blobURL){
      const response=await fetch(blobURL)
      const uri=await saveBlob(await response.blob(),save.download)
      if(uri)feedback.textContent='Saved to Documents/Forma'
    }
  }
  let generation=0, blobURL=''
  let running:AbortController|undefined
  function release(){
    video.pause()
    video.hidden=true
    video.removeAttribute('src')
    preview.removeAttribute('src')
    if(save.href && save.href!==blobURL)URL.revokeObjectURL(save.href)
    if(blobURL)URL.revokeObjectURL(blobURL)
    blobURL=''
    save.removeAttribute('href')
    save.hidden=true
  }
  function display(blob:Blob,ext:string,file?:Blob){
    release()
    blobURL=URL.createObjectURL(blob)
    if(blob.type.startsWith('video')){
      video.src=blobURL
      video.hidden=false
      video.controls=true
    }else preview.src=blobURL
    save.href=file?URL.createObjectURL(file):blobURL
    save.download='Forma-'+(view.hasPhoto()?'Photo':state.name?'Name':forms[state.form])+'-'+format.value+'.'+ext
    save.hidden=false
    render.hidden=true
    progress.textContent=ext==='gif'?gifFps.value+' fps · '+(blob.size/1e6).toFixed(1)+' MB':''
  }
  function dimensions(){
    const size=Number(resolution.value)
    const long=Math.round(size*16/9/2)*2
    if(format.value==='phone')return [size,long]
    if(format.value==='desktop')return [long,size]
    return [size,size]
  }
  async function prepare(){
    const current=++generation
    release()
    if(kind.value==='gif'){
      const frames=Number(length.value)*Number(gifFps.value)
      const hint=gifFps.value==='50'?'Choose 25 fps for a smaller file.':'Choose 50 fps for smoother motion.'
      el('gif-note').textContent=frames+' frames in a silent loop. '+hint
    }
    previewPhone(format.value==='phone')
    render.hidden=still() && !photographic()
    render.lastChild!.textContent=photographic()?'Render photo':'Create loop'
    progress.textContent='Preparing preview…'
    const [w,h]=still()?formats[format.value]:dimensions()
    try{
      const factor=w && h && (photographic() || !still()) ? Math.min(1,760/Math.max(w,h)) : 1
      const blob=await view.capture(w && Math.round(w*factor),h && Math.round(h*factor),kind.value==='cutout')
      if(current!==generation)return
      if(still() && !photographic())display(blob,'png')
      else{
        preview.src=blobURL=URL.createObjectURL(blob)
        progress.textContent=photographic()?'Preview · Render the final PNG with 12 samples.':''
      }
    }catch{
      if(current===generation)progress.textContent='Could not render. Try a smaller size.'
    }
  }
  function changeType(){
    const prev=format.value
    format.replaceChildren()
    const sizes=still()?['Current view','Phone · 1440 × 3200','Desktop · 3840 × 2160','Square · 2048 × 2048']:['','Phone · 9:16','Desktop · 16:9','Square · 1:1']
    sizes.forEach((label,i)=>{if(label)format.add(new Option(label,Object.keys(formats)[i]))})
    format.value=prev && (prev!=='view'||still())?prev:still()?'view':'square'
    const gif=kind.value==='gif'
    el('gif-rate').hidden=el('gif-note').hidden=!gif
    el('video-note').hidden=gif
    el('resolution-label').textContent=gif?'Short side':'Resolution'
    for(const id of ['quality','duration'])el(id).hidden=still()
    el('wall-note').hidden=kind.value!=='wallpaper'
    el('motion-note').hidden=still()||kind.value==='wallpaper'
    if(kind.value==='wallpaper' && !['phone','desktop'].includes(prev))format.value=matchMedia('(orientation:portrait)').matches?'phone':'desktop'
    resolution.replaceChildren()
    for(const size of gif?[288,432,576]:[360,720,1080]){
      resolution.add(new Option(size+(gif?' px':' px short side'),String(size)))
    }
    resolution.selectedIndex=1
    void prepare()
  }
  function lock(on:boolean){
    for(const input of [kind,format,length,resolution,gifFps])input.disabled=on
    render.disabled=phone.disabled=on
    cancel.hidden=bar.hidden=!on
    if(on)bar.value=0
  }
  render.onclick=async()=>{
    if(running || (still() && !photographic()))return
    const ctrl=running=new AbortController()
    const current=++generation
    const [width,height]=dimensions(),seconds=Number(length.value)
    lock(true)
    progress.textContent='Preparing encoder…'
    try{
      if(photographic()){
        const [w,h]=formats[format.value]
        const png=await view.progressive(w,h,kind.value==='cutout',ctrl.signal,sample=>{
          bar.value=sample/12*100
          progress.textContent='Rendering sample '+sample+' of 12…'
        })
        if(current===generation && !ctrl.signal.aborted)display(png,'png')
        return
      }
      const {encodeLoop}=await import('./encode')
      ctrl.signal.throwIfAborted()
      const volume=audio.envelope(seconds)
      const wallpaper=kind.value==='wallpaper'
      const blob=await view.movie(width,height,frame=>encodeLoop({
        kind:wallpaper?'webm':kind.value,width,height,frame,seconds,signal:ctrl.signal,volume,
        gifFps:gifFps.value==='25'?25:50,
        update:value=>{bar.value=value;progress.textContent='Rendering '+value+'%'}
      }))
      if(wallpaper){
        const data=await new Promise<string>((resolve,reject)=>{
          const reader=new FileReader()
          reader.onload=()=>resolve(String(reader.result));reader.onerror=reject
          reader.readAsDataURL(blob)
        })
        const file=new Blob(['<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Forma · Live wallpaper</title><style>body{margin:0;background:#101117}video{display:block;width:100vw;height:100vh;object-fit:cover}</style><video muted loop autoplay playsinline src="',data,'"></video></html>'],{type:'text/html'})
        if(current===generation&&!ctrl.signal.aborted)display(blob,'html',file)
      }else if(current===generation)display(blob,kind.value)
    }catch(e){
      if(current===generation)progress.textContent=ctrl.signal.aborted?'Render cancelled':e instanceof Error?e.message:'Try a smaller resolution.'
    }finally{lock(false);running=undefined}
  }
  cancel.onclick=()=>running?.abort()
  el('export').onclick=()=>{
    if(running)return
    el('export-title').textContent='Export design'
    open(exporting)
    changeType()
  }
  kind.onchange=changeType
  format.onchange=length.onchange=resolution.onchange=gifFps.onchange=prepare
  exporting.onclose=()=>{
    running?.abort()
    generation++
    release()
    view.suspend(false)
  }
}
