import {count} from "./activity"
import './style.css'
import {icon} from './icons'
import {studio,clamp} from './scene'
import {connectRoom} from './room'
import {presentation} from './presentation'
import {isGlacier,isJelly,swatches,today,forms,readShare,personalForm,inscribed,liquidFor,defaultMaterial,opening,collection,adjacent,rigidSurface,decode,encode,daily,remix,finishes,sliders,type State} from './design'
import {library} from './library'
import {foldEditor} from './fold-editor'
import {creative} from './creative'
import {connectSound} from './sound'
import {supportsName} from './objects'
import {connectOutput} from './output'
import {impact, installLifecycle, setHaptics} from './native'
import {connectUpdater} from './updater'

const get=<T extends HTMLElement=HTMLElement>(q:string)=>document.querySelector<T>(q)!
const canvas=get<HTMLCanvasElement>('canvas')
const initial=readShare(location.hash)
const state=initial.state ?? opening()
if(localStorage.getItem('forma.motion')===null) localStorage.setItem('forma.motion','on')
if(localStorage.getItem('forma.motion')==='on') state.playing=true
if(!supportsName(state.name))state.name=''
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
if(reduced)state.playing=false
const loading=get('#loading')
const dialog=get<HTMLDialogElement>('dialog')
const sheet=matchMedia("(max-width:650px) and (min-height:521px)")
const compact=matchMedia('(max-width:960px),(max-height:690px)')
const settings=get('#settings')
function panel(open:boolean){
  settings.hidden=!open
  get('#collapse').setAttribute('aria-expanded',String(open))
}
panel(!compact.matches)
compact.onchange=()=>panel(!compact.matches)
get('#collapse').onclick=()=>panel(!!settings.hidden)
get('#help').onclick=()=>dialog.showModal()
document.querySelectorAll('dialog').forEach(modal=>{
  modal.querySelector('button')!.onclick=()=>modal.close()
})
document.querySelectorAll<HTMLElement>('[data-icon]').forEach(el=>{
  el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon!))
  if(el.title)el.setAttribute('aria-label',el.title)
})
try{start()}catch(e){
  document.body.classList.add('unavailable')
  loading.hidden=false
  loading.textContent=String(e)
}finally{
  document.body.classList.remove('booting')
}
function start(){
  const view=studio(canvas,state)
  const lifecycle=installLifecycle(()=>{ view.suspend(true) },()=>{ view.suspend(false); view.refresh() })
  setHaptics(localStorage.getItem('forma.haptics')!=='off')
  count('studio')
  if(location.hash==='#daily')count('daily')
  if(/^#v[1234567]\//.test(location.hash) && decode(location.hash))count('shared')
  loading.hidden=true
  const audio=connectSound(state,()=>{state.playing=true;sync()})
  const appSettings=get<HTMLDialogElement>('#app-settings-dialog')
  const hapticsSetting=get<HTMLInputElement>('#settings-haptics')
  const motionSetting=get<HTMLInputElement>('#settings-motion')
  const themeSetting=get<HTMLSelectElement>('#settings-theme')
  hapticsSetting.checked=localStorage.getItem('forma.haptics')!=='off'
  motionSetting.checked=state.playing
  themeSetting.value=localStorage.getItem('forma.theme')??'system'
  get('#app-settings').onclick=()=>appSettings.showModal()
  hapticsSetting.onchange=()=>{setHaptics(hapticsSetting.checked);localStorage.setItem('forma.haptics',hapticsSetting.checked?'on':'off')}
  motionSetting.onchange=()=>{state.playing=motionSetting.checked;localStorage.setItem('forma.motion',motionSetting.checked?'on':'off');sync()}
  themeSetting.onchange=()=>{
    localStorage.setItem('forma.theme',themeSetting.value)
    document.body.classList.toggle('night',themeSetting.value==='dark'||(themeSetting.value==='system'&&matchMedia('(prefers-color-scheme: dark)').matches))
  }
  view.setAudio(audio.sample)
  connectOutput(view,state,audio)
  connectUpdater()
  const room=connectRoom(view)
  const engraver=foldEditor(view,state,sync)
  const effects=creative(view,state,sync,next=>{setHash('');load(next)})
  library(view,(next,photo)=>{
    setHash('')
    load(next,photo)
  })
  const events=new AbortController()
  const signal=events.signal
  window.addEventListener('pagehide',e=>{
    audio.stop()
    if(!e.persisted){lifecycle();room.dispose();show.close();audio.dispose();view.dispose();events.abort();compact.onchange=null}
  },{signal})
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault()
    loading.hidden=false
    loading.textContent='Graphics interrupted. Waiting for recovery…'
  },{signal})
  canvas.addEventListener('webglcontextrestored',()=>{loading.hidden=true;view.refresh()},{signal})
  const updates:Array<()=>void>=[]
  finishes.forEach((_,index)=>{
    const button=document.createElement('button')
    button.onclick=()=>{state.finish=index;state.colors='';sync()}
    get('#colors').append(button)
    updates.push(()=>{
      const [name,color,bottom]=swatches(state,view.hasPhoto())[index]
      if(button.title!==name){
        button.title=name
        button.setAttribute('aria-label',name)
        button.style.setProperty('--paint',bottom?'linear-gradient('+color+','+bottom+')':color)
      }
      button.setAttribute('aria-pressed',String(!state.colors && state.finish===index))
      if(state.finish===index)get('#finish').textContent=name
    })
  })
  const jellyPanel=get('#jelly-settings')
  for(const [shape,id] of ['#jelly-drop','#jelly-square'].entries()){
    const button=get(id)
    button.onclick=()=>{state.jelly.shape=shape;sync()}
    updates.push(()=>button.setAttribute('aria-pressed',String(state.jelly.shape===shape)))
  }
  const icePanel=get('#ice-settings')
  const thaw=get<HTMLButtonElement>('#thaw')
  let melting=false,lastMelt=0,meltFrame=0
  function advanceMelt(now:number){
    if(!melting)return
    if(document.hidden || document.querySelector('dialog[open]') || !state.playing ||
      !isGlacier(state) || view.hasPhoto() || state.material!==defaultMaterial(state.form)){
      melting=false
      sync()
      return
    }
    state.ice.melt=Math.min(100,state.ice.melt+clamp(now-lastMelt,0,500)/250*state.speed)
    lastMelt=now
    if(state.ice.melt===100)melting=false
    updateIce()
    view.refresh()
    if(melting)meltFrame=requestAnimationFrame(advanceMelt)
  }
  thaw.onclick=()=>{
    if(state.ice.melt>=100)state.ice.melt=0
    else{
      melting=!melting
      if(melting){
        state.playing=true
        lastMelt=performance.now()
        cancelAnimationFrame(meltFrame)
        meltFrame=requestAnimationFrame(advanceMelt)
      }
    }
    sync()
  }
  const iceUpdates:Array<()=>void>=[]
  function updateIce(){
    thaw.textContent=state.ice.melt===100?'Refreeze':melting?'Pause melt':'Start melting'
    iceUpdates.forEach(update=>update())
  }
  updates.push(updateIce)
  function slider(key:'layers'|'twist'|'spacing'|'speed'|'height'|'density'|'bubbles'|'melt'|'frost'|'fractures',label:string,min:number,max:number,step:number,unit:string){
    const ice=key==='melt'||key==='frost'||key==='fractures'
    const jelly=key==='height'||key==='density'||key==='bubbles'
    const wrap=document.createElement('label')
    wrap.innerHTML='<span class="label">'+label+'<output></output></span><input type="range">'
    const input=wrap.querySelector('input')!
    Object.assign(input,{min,max,step})
    input.setAttribute('aria-label',label)
    input.oninput=()=>{
      if(ice){
        if(key==='melt')melting=false
        state.ice[key]=input.valueAsNumber
      }else if(jelly)state.jelly[key]=input.valueAsNumber
      else state[key]=input.valueAsNumber
      sync()
    }
    const panel=ice?icePanel:jelly?jellyPanel:get(key==='speed'?'#motion':'#geometry')
    panel.append(wrap)
    const refresh=ice?iceUpdates:updates
    refresh.push(()=>{
      if(key==='density'||key==='bubbles')wrap.hidden=state.material!==defaultMaterial(state.form)
      const current=ice?Math.round(state.ice[key]):jelly?state.jelly[key]:state[key]
      input.value=String(current)
      input.style.setProperty('--value',(current-min)/(max-min)*100+'%')
      const value=current.toFixed(step<1?1:0)+unit
      input.setAttribute('aria-valuetext',value)
      wrap.querySelector('output')!.textContent=value
    })
  }
  sliders.forEach(([key,label,min,max,step,unit])=>slider(key,label,min,max,step,unit))
  slider('height','Height',65,130,1,'%')
  slider('bubbles','Bubbles',0,100,1,'%')
  slider('density','Density',0,100,1,'%')
  slider('melt','Melt',0,100,1,'%')
  slider('frost','Frost',0,100,1,'%')
  slider('fractures','Fractures',0,100,1,'%')
  function sync(){
    icePanel.hidden=view.hasPhoto()||!isGlacier(state)||state.material!==defaultMaterial(state.form)
    if(icePanel.hidden || !state.playing)melting=false
    updates.forEach(fn=>fn())
    effects()
    engraver.update()
    if(state.colors)get('#finish').textContent='Custom'
    const special=!!state.name || view.hasPhoto()
    const sliderLabels=document.querySelectorAll<HTMLElement>('#geometry .label')
    const photo=view.hasPhoto(),orb=!special && !!liquidFor(state.form)
    jellyPanel.hidden=photo||!isJelly(state)
    get('#geometry').hidden=orb
    get('#geometry + hr').hidden=orb
    const natural=photo && !state.material
    get('#colors').hidden=get('#settings>.label').hidden=get('#colors + hr').hidden=natural
    const labels=photo?['Depth','Parallax','']:special?['Depth',rigidSurface(state)?'':'Wave','Thickness']:['Layers','Twist','Spacing']
    sliderLabels.forEach((el,i)=>{
      el.parentElement!.hidden=!labels[i]
      if(photo && i<2){
        const pct=Math.round(i?state.twist/5.4:state.layers/32*100)
        el.querySelector('output')!.textContent=pct+'%'
        el.parentElement!.querySelector('input')!.setAttribute('aria-valuetext',pct+'%')
      }
      el.firstChild!.textContent=labels[i]
      el.parentElement!.querySelector('input')!.setAttribute('aria-label',labels[i])
    })
    get('#category').textContent=special?'CREATE':'FORM'
    get('h1').textContent=state.name?'3D name':view.hasPhoto()?'Photo':forms[state.form]
    get('#hint').textContent=photo?'Drag to tilt':orb && !rigidSurface(state) && state.elastic?(isJelly(state)?'Press to wobble':forms[state.form]==='Ink'?'Touch to scatter':'Touch or hover to sculpt'):'Drag to orbit'
    const position=collection.indexOf(state.form)
    get('#counter').textContent=special?'':position<0?'ARCHIVE':String(position+1).padStart(2,'0')+' / '+collection.length
    get('#auto').setAttribute('aria-checked',String(state.auto))
    const play=get('#play')
    play.innerHTML=icon(state.playing?'pause':'play')
    play.title=(state.playing?'Pause':'Play')+' motion (Space)'
    play.setAttribute('aria-label',play.title)
    get('#zoom').textContent=state.zoom+'%'
    get<HTMLButtonElement>('#minus').disabled=state.zoom<=50
    get<HTMLButtonElement>('#plus').disabled=state.zoom>=200
    view.refresh()
  }
  sync()
  const show=presentation(view,state,sync)
  show.show(initial)
  function zoom(value:number){state.zoom=clamp(Math.round(value),50,200);sync()}
  const lettering=new Map<number,{label:string,date:string}>()
  function form(id:number){
    const oldMaterial=defaultMaterial(state.form)
    const previous=state.name || view.hasPhoto()?undefined:liquidFor(state.form)
    if(state.name || view.hasPhoto()){view.clearPhoto();state.name=''}
    if(state.form!==id){
      if(personalForm(state.form))lettering.set(state.form,{label:state.label,date:state.date})
      Object.assign(state,lettering.get(id)??{label:'',date:''})
    }
    state.form=id
    const liquid=liquidFor(state.form)
    if(liquid){
      if(!previous || state.material===oldMaterial)state.material=defaultMaterial(state.form)
      // Preserve visitor edits while following the collection's default looks.
      for(const key of ['finish','rig','camera'] as const){
        if(!previous || state[key]===previous[key])state[key]=liquid[key]
      }
      state.yaw=liquid.yaw
      state.pitch=liquid.pitch
      state.phase=liquid.phase
    }else if(previous){
      if(state.material===oldMaterial)state.material=0
      if(state.finish===previous.finish)state.finish=5
      if(state.camera===previous.camera)state.camera=0
      if(state.rig===previous.rig)state.rig=0
    }
    if(inscribed(state)){
      state.yaw=-.16;state.pitch=.18
    }
    if(liquid || previous)view.reset()
    view.release()
    setHash(encode(state))
    sync()
  }
  get('#prev').onclick=()=>form(adjacent(state.form,-1))
  get('#next').onclick=()=>form(adjacent(state.form,1))
  get('#minus').onclick=()=>zoom(state.zoom-10)
  get('#plus').onclick=()=>zoom(state.zoom+10)
  get('#auto').onclick=()=>{state.auto=!state.auto;sync()}
  get('#play').onclick=()=>{state.playing=!state.playing;sync()}
  function load(next:State,keepPhoto=false){
    melting=false
    if(engraver.open())engraver.close()
    if(!keepPhoto)view.clearPhoto()
    if(!supportsName(next.name))next.name=''
    lettering.clear()
    Object.assign(state,next)
    if(reduced)state.playing=false
    view.reset()
    sync()
    if(compact.matches)panel(false)
  }
  function setHash(value:string){
    history.replaceState(null,'',location.pathname+location.search+value)
  }
  get('#reset').onclick=()=>{audio.stop();get<HTMLSelectElement>('#render-quality').value='0';get('#render-quality').dispatchEvent(new Event('change'));setHash('');load(opening())}
  const challenge=get<HTMLDialogElement>('#challenge')
  get('#daily').onclick=()=>{get('#prompt').textContent=today();challenge.showModal()}
  get('#begin').onclick=()=>{challenge.close();count('daily');setHash('#daily');load(daily())}
  get('#shuffle').onclick=()=>{
    const next=remix()
    next.playing=state.playing
    next.auto=state.auto
    setHash(encode(next))
    load(next)
  }
  get('.gallery-link').onclick=()=>{if(!view.hasPhoto())setHash(encode(view.snapshot()))}
  window.addEventListener('hashchange',()=>{
    document.querySelectorAll('dialog[open]').forEach(el=>(el as HTMLDialogElement).close())
    room.exit();show.close()
    const link=readShare(location.hash)
    load(link.state ?? opening())
    show.show(link)
  },{signal})
  get('#full').onclick=async()=>{
    if(document.fullscreenElement)await document.exitFullscreen()
    else if(document.fullscreenEnabled)await document.documentElement.requestFullscreen().catch(focusMode)
    else focusMode()
  }
  function focusMode(){document.body.classList.toggle('focus')}
  function orbit(x:number,y:number){
    const photo=view.hasPhoto()
    state.yaw=photo?clamp(state.yaw+x*.38,-.44,.44):state.yaw+x
    const bound=photo?.32:1.5
    state.pitch=!photo && (isJelly(state)||isGlacier(state))?clamp(state.pitch+y,.1,1.24):clamp(state.pitch+y*(photo?.38:1),-bound,bound)
    view.refresh()
  }
  const pointers=new Map<number,PointerEvent>()
  function distance(){
    const [a,b]=pointers.values()
    return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
  }
  function touch(e:PointerEvent,pressed:boolean){
    const rect=canvas.getBoundingClientRect()
    const x=(e.clientX-rect.left)/rect.width, y=(e.clientY-rect.top)/rect.height
    const strength=pressed?.83+Math.min(1,e.pressure)*.48:state.material===6?.66:.19
    view.interact(x,y,strength,pressed)
  }
  canvas.onpointerdown=e=>{
    void audio.tap()
    void impact()
    touch(e,true)
    if(compact.matches && !sheet.matches)panel(false)
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId,e)
  }
  canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>{
    pointers.delete(e.pointerId)
    if(!pointers.size)view.release()
  }
  canvas.onpointerleave=()=>{if(!pointers.size)view.release()}
  canvas.onpointermove=e=>{
    const old=pointers.get(e.pointerId)
    if(pointers.size<2)touch(e,!!old)
    if(!old)return
    const pinch=pointers.size===2?distance():0
    pointers.set(e.pointerId,e)
    if(pinch>0)zoom(state.zoom*distance()/pinch)
    else orbit((e.clientX-old.clientX)*.01,(e.clientY-old.clientY)*.01)
  }
  canvas.onwheel=e=>{e.preventDefault();zoom(state.zoom-Math.sign(e.deltaY)*5)}
  window.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||document.querySelector("dialog[open]"))return
    const key=e.key.toLowerCase()
    if(document.body.classList.contains('placing')){
      if(key==='escape')room.exit()
      return
    }
    if(document.body.classList.contains('presenting')){
      if(key==='escape')show.exit()
      return
    }
    if(engraver.open()){
      if(key==='escape'||(key==='enter' && e.target instanceof HTMLInputElement && e.target.type==='text' && !e.isComposing)){
        e.preventDefault()
        engraver.close()
      }
      return
    }
    if(e.target instanceof HTMLInputElement && key.startsWith('arrow'))return
    if(key===" "&&e.target instanceof HTMLButtonElement&&e.target.matches(":focus-visible"))return
    if(/^[0-9]$/.test(key))form(collection[(Number(key)||10)-1])
    else if(key==='escape'){document.body.classList.remove('focus');if(compact.matches)panel(false)}
    else if(key.startsWith('arrow'))orbit(key==='arrowleft'?-.12:key==='arrowright'?.12:0,key==='arrowup'?-.12:key==='arrowdown'?.12:0)
    else{
      const actions:Record<string,string>={'[':'prev',']':'next',' ':'play',r:'reset',s:'shuffle',f:'full','+':'plus','=':'plus','-':'minus'}
      if(!actions[key])return
      get('#'+actions[key]).click()
    }
    e.preventDefault()
  },{signal})
}
