import {count} from "./activity"
import {encode, forms, type State} from './design'
import type {studio} from './scene'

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

  function open(dialog: HTMLDialogElement) {
    view.suspend(true)
    dialog.showModal()
  }
  sharing.onclose = () => view.suspend(false)
  el('share').onclick = () => {
    if(view.hasPhoto()){
      el('export').click()
      el('export-title').textContent='Share photo as a file'
      return
    }
    const link = new URL(location.pathname, location.origin)
    link.hash = encode(view.snapshot())
    url.value = link.href
    const issue=new URL('https://github.com/Kingsman112/interactive-3d/issues/new')
    issue.searchParams.set('title','[Forma] '+(state.name?'3D type':forms[state.form])+' remix')
    issue.searchParams.set('body','My Forma design\n\n'+link.href+'\n\nVote with a thumbs up on this post.')
    el<HTMLAnchorElement>('submit-work').href=issue.href
    el('share-note').textContent=(state.name?'Your text is included in this link. ':'')+'Anyone with the link can remix it. Submitting to the gallery makes your design and GitHub name public.'
    feedback.textContent = ''
    native.hidden = !navigator.share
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
      await navigator.share({title: 'Forma', text: 'Remix my design in Forma', url: url.value})
    } catch (e) {
      if (!(e instanceof DOMException && e.name === 'AbortError')) feedback.textContent = 'Use Copy link to share this design.'
    }
  }

  const kind=el<HTMLSelectElement>('kind')
  const length=el<HTMLSelectElement>('length')
  const resolution=el<HTMLSelectElement>('resolution')
  const video=el<HTMLVideoElement>('loop')
  const render=el<HTMLButtonElement>('render')
  const cancel=el<HTMLButtonElement>('cancel')
  const bar=el<HTMLProgressElement>('encoding')
  const still=()=>['cutout','png'].includes(kind.value)
  save.onclick=()=>count('exports')
  let generation=0, blobURL=''
  let running:AbortController|undefined
  function release(){
    video.pause()
    video.hidden=true
    video.removeAttribute('src')
    preview.removeAttribute('src')
    if(blobURL)URL.revokeObjectURL(blobURL)
    blobURL=''
    save.removeAttribute('href')
    save.hidden=true
  }
  function display(blob:Blob,ext:string){
    release()
    blobURL=URL.createObjectURL(blob)
    if(blob.type.startsWith('video')){
      video.src=blobURL
      video.hidden=false
      video.controls=true
    }else preview.src=blobURL
    save.href=blobURL
    save.download='Forma-'+(view.hasPhoto()?'Photo':state.name?'Name':forms[state.form])+'-'+format.value+'.'+ext
    save.hidden=false
    render.hidden=true
    progress.textContent=''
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
    render.hidden=still()
    progress.textContent='Preparing preview…'
    const [w,h]=still()?formats[format.value]:dimensions()
    try{
      const blob=await view.capture(w,h,kind.value==='cutout')
      if(current!==generation)return
      if(still())display(blob,'png')
      else{
        preview.src=blobURL=URL.createObjectURL(blob)
        progress.textContent=''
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
    for(const id of ['quality','duration','motion-note'])el(id).hidden=still()
    resolution.replaceChildren()
    for(const size of kind.value==='gif'?[288,432,576]:[360,720,1080]){
      resolution.add(new Option(size+' px short side',String(size)))
    }
    resolution.selectedIndex=1
    void prepare()
  }
  function lock(on:boolean){
    for(const input of [kind,format,length,resolution])input.disabled=on
    render.disabled=on
    cancel.hidden=bar.hidden=!on
    if(on)bar.value=0
  }
  render.onclick=async()=>{
    if(running || still())return
    const ctrl=running=new AbortController()
    const current=++generation
    const [width,height]=dimensions(),seconds=Number(length.value)
    lock(true)
    progress.textContent='Preparing encoder…'
    try{
      const {encodeLoop}=await import('./encode')
      ctrl.signal.throwIfAborted()
      const volume=audio.envelope(seconds)
      const blob=await view.movie(width,height,frame=>encodeLoop({
        kind:kind.value,width,height,frame,seconds,signal:ctrl.signal,volume,
        update:value=>{bar.value=value;progress.textContent='Rendering '+value+'%'}
      }))
      if(current===generation)display(blob,kind.value)
    }catch(e){
      if(current===generation)progress.textContent=ctrl.signal.aborted?'Render cancelled':e instanceof Error?e.message:'Try a smaller resolution.'
    }finally{lock(false);running=undefined}
  }
  cancel.onclick=()=>running?.abort()
  el('export').onclick=()=>{
    el('export-title').textContent='Export design'
    open(exporting)
    changeType()
  }
  kind.onchange=changeType
  format.onchange=length.onchange=resolution.onchange=prepare
  exporting.onclose=()=>{
    running?.abort()
    generation++
    release()
    view.suspend(false)
  }
}
