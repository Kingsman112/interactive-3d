import {count} from "./activity"
import './style.css'
import {icon} from './icons'
import {studio,clamp} from './scene'
import {today,forms,defaults,decode,encode,daily,remix,finishes,sliders,type State} from './design'
import {creative} from './creative'
import {connectSound} from './sound'
import {supportsName} from './objects'
import {connectOutput} from './output'

const get=<T extends HTMLElement=HTMLElement>(q:string)=>document.querySelector<T>(q)!
const canvas=get<HTMLCanvasElement>('canvas')
const state=decode(location.hash) ?? defaults()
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
  count('studio')
  if(location.hash==='#daily')count('daily')
  if(/^#v[12]\//.test(location.hash) && decode(location.hash))count('shared')
  loading.hidden=true
  const audio=connectSound(()=>{state.playing=true;sync()})
  view.setAudio(audio.sample)
  connectOutput(view,state,audio)
  const effects=creative(view,state,sync,next=>{setHash('');load(next)})
  const events=new AbortController()
  const signal=events.signal
  window.addEventListener('pagehide',e=>{
    audio.stop()
    if(!e.persisted){audio.dispose();view.dispose();events.abort();compact.onchange=null}
  },{signal})
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault()
    loading.hidden=false
    loading.textContent='Graphics interrupted. Waiting for recovery…'
  },{signal})
  canvas.addEventListener('webglcontextrestored',()=>{loading.hidden=true;view.refresh()},{signal})
  const updates:Array<()=>void>=[]
  finishes.forEach(([name,color,bottom],index)=>{
    const button=document.createElement('button')
    button.title=name
    button.setAttribute('aria-label',name)
    button.style.setProperty('--paint',bottom?'linear-gradient('+color+','+bottom+')':color)
    button.onclick=()=>{state.finish=index;state.colors='';sync()}
    get('#colors').append(button)
    updates.push(()=>{
      button.setAttribute('aria-pressed',String(!state.colors && state.finish===index))
      if(state.finish===index)get('#finish').textContent=name
    })
  })
  function slider(key:'layers'|'twist'|'spacing'|'speed',label:string,min:number,max:number,step:number,unit:string){
    const wrap=document.createElement('label')
    wrap.innerHTML='<span class="label">'+label+'<output></output></span><input type="range">'
    const input=wrap.querySelector('input')!
    Object.assign(input,{min,max,step})
    input.setAttribute('aria-label',label)
    input.oninput=()=>{state[key]=input.valueAsNumber;sync()}
    get(key==='speed'?'#motion':'#geometry').append(wrap)
    updates.push(()=>{
      input.value=String(state[key])
      input.style.setProperty('--value',(state[key]-min)/(max-min)*100+'%')
      const value=state[key].toFixed(step<1?1:0)+unit
      input.setAttribute('aria-valuetext',value)
      wrap.querySelector('output')!.textContent=value
    })
  }
  sliders.forEach(([key,label,min,max,step,unit])=>slider(key,label,min,max,step,unit))
  function sync(){
    updates.forEach(fn=>fn())
    effects()
    if(state.colors)get('#finish').textContent='Custom'
    const special=!!state.name || view.hasPhoto()
    const sliderLabels=document.querySelectorAll<HTMLElement>('#geometry .label')
    const labels=special?['Depth','Wave','Thickness']:['Layers','Twist','Spacing']
    sliderLabels.forEach((el,i)=>{
      el.firstChild!.textContent=labels[i]
      el.parentElement!.querySelector('input')!.setAttribute('aria-label',labels[i])
    })
    get('#category').textContent=special?'CREATE':'FORM'
    get('h1').textContent=state.name?'3D name':view.hasPhoto()?'Relief':forms[state.form]
    get('#counter').textContent=special?'':'0'+(state.form+1)+' / 05'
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
  function zoom(value:number){state.zoom=clamp(Math.round(value),50,200);sync()}
  function form(index:number){
    if(state.name || view.hasPhoto()){view.clearPhoto();state.name='';setHash('')}
    state.form=(index+forms.length)%forms.length;sync()}
  get('#prev').onclick=()=>form(state.form-1)
  get('#next').onclick=()=>form(state.form+1)
  get('#minus').onclick=()=>zoom(state.zoom-10)
  get('#plus').onclick=()=>zoom(state.zoom+10)
  get('#auto').onclick=()=>{state.auto=!state.auto;sync()}
  get('#play').onclick=()=>{state.playing=!state.playing;sync()}
  function load(next:State){
    view.clearPhoto()
    if(!supportsName(next.name))next.name=''
    Object.assign(state,next)
    if(reduced)state.playing=false
    view.reset()
    sync()
    if(compact.matches)panel(false)
  }
  function setHash(value:string){
    history.replaceState(null,'',location.pathname+location.search+value)
  }
  get('#reset').onclick=()=>{audio.stop();setHash('');load(defaults())}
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
    load(decode(location.hash) ?? defaults())
  },{signal})
  get('#full').onclick=async()=>{
    if(document.fullscreenElement)await document.exitFullscreen()
    else if(document.fullscreenEnabled)await document.documentElement.requestFullscreen().catch(focusMode)
    else focusMode()
  }
  function focusMode(){document.body.classList.toggle('focus')}
  function orbit(x:number,y:number){
    state.yaw+=x
    state.pitch=clamp(state.pitch+y,-1.5,1.5)
    view.refresh()
  }
  const pointers=new Map<number,PointerEvent>()
  function distance(){
    const [a,b]=pointers.values()
    return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
  }
  canvas.onpointerdown=e=>{
    if(compact.matches && !sheet.matches)panel(false)
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId,e)
  }
  canvas.onlostpointercapture=e=>{pointers.delete(e.pointerId)}
  canvas.onpointermove=e=>{
    const old=pointers.get(e.pointerId)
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
    if(e.target instanceof HTMLInputElement && key.startsWith('arrow'))return
    if(key===" "&&e.target instanceof HTMLButtonElement&&e.target.matches(":focus-visible"))return
    if(/^[1-5]$/.test(key))form(Number(key)-1)
    else if(key==='escape'){document.body.classList.remove('focus');if(compact.matches)panel(false)}
    else if(key.startsWith('arrow'))orbit(key==='arrowleft'?-.12:key==='arrowright'?.12:0,key==='arrowup'?-.12:key==='arrowdown'?.12:0)
    else{
      const actions:Record<string,string>={' ':'play',r:'reset',s:'shuffle',f:'full','+':'plus','=':'plus','-':'minus'}
      if(!actions[key])return
      get('#'+actions[key]).click()
    }
    e.preventDefault()
  },{signal})
}
