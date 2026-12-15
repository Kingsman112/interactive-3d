import './style.css'
import {icon} from './icons'
import {studio,forms,defaults,clamp} from './scene'

const get=<T extends HTMLElement=HTMLElement>(q:string)=>document.querySelector<T>(q)!
const canvas=get<HTMLCanvasElement>('canvas')
const state=defaults()
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
state.playing=!reduced
const loading=get('#loading')
const dialog=get<HTMLDialogElement>('dialog')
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
get('dialog button').onclick=()=>dialog.close()
document.querySelectorAll<HTMLElement>('[data-icon]').forEach(el=>{
  el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon!))
  if(el.title)el.setAttribute('aria-label',el.title)
})
try{start()}catch(e){loading.hidden=false;loading.textContent=String(e)}
function start(){
  const view=studio(canvas,state)
  loading.hidden=true
  const events=new AbortController()
  const signal=events.signal
  window.addEventListener('pagehide',e=>{
    if(!e.persisted){view.dispose();events.abort();compact.onchange=null}
  },{signal})
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault()
    loading.hidden=false
    loading.textContent='Graphics interrupted. Waiting for recovery…'
  },{signal})
  canvas.addEventListener('webglcontextrestored',()=>{loading.hidden=true;view.refresh()},{signal})
  const updates:Array<()=>void>=[]
  const finishes={Tangerine:'#fa6026',Cobalt:'#426ceb',Sage:'#829d80',Lilac:'#b399de',Graphite:'#494949'}
  for(const [name,color] of Object.entries(finishes)){
    const button=document.createElement('button')
    button.title=name
    button.setAttribute('aria-label',name)
    button.style.setProperty('--paint',color)
    button.onclick=()=>{state.color=color;sync()}
    get('#colors').append(button)
    updates.push(()=>{
      button.setAttribute('aria-pressed',String(state.color===color))
      if(state.color===color)get('#finish').textContent=name
    })
  }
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
  slider('layers','Layers',6,60,1,'')
  slider('twist','Twist',0,540,1,'°')
  slider('spacing','Spacing',9,24,1,' mm')
  slider('speed','Speed',.1,3,.1,'×')
  function sync(){
    updates.forEach(fn=>fn())
    get('h1').textContent=forms[state.form]
    get('#counter').textContent='0'+(state.form+1)+' / 05'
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
  function form(index:number){state.form=(index+forms.length)%forms.length;sync()}
  get('#prev').onclick=()=>form(state.form-1)
  get('#next').onclick=()=>form(state.form+1)
  get('#minus').onclick=()=>zoom(state.zoom-10)
  get('#plus').onclick=()=>zoom(state.zoom+10)
  get('#auto').onclick=()=>{state.auto=!state.auto;sync()}
  get('#play').onclick=()=>{state.playing=!state.playing;sync()}
  get('#reset').onclick=()=>{Object.assign(state,defaults(),{playing:!reduced});view.reset();sync()}
  get('#export').onclick=view.export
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
    if(compact.matches)panel(false)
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
    if(e.metaKey||e.ctrlKey||e.altKey||dialog.open)return
    const key=e.key.toLowerCase()
    if(e.target instanceof HTMLInputElement && key.startsWith('arrow'))return
    if(key===" "&&e.target instanceof HTMLButtonElement&&e.target.matches(":focus-visible"))return
    if(/^[1-5]$/.test(key))form(Number(key)-1)
    else if(key==='escape'){document.body.classList.remove('focus');if(compact.matches)panel(false)}
    else if(key.startsWith('arrow'))orbit(key==='arrowleft'?-.12:key==='arrowright'?.12:0,key==='arrowup'?-.12:key==='arrowdown'?.12:0)
    else{
      const actions:Record<string,string>={' ':'play',r:'reset',f:'full','+':'plus','=':'plus','-':'minus'}
      if(!actions[key])return
      get('#'+actions[key]).click()
    }
    e.preventDefault()
  },{signal})
}
