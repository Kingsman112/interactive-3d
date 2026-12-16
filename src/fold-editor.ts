import {signaturePad} from './signature'
import {supportsName} from './objects'
import {forms,personalForm,gemstones,settings,validName,foldDefaults,foldRanges,fonts,inlays,inscribed,isFold,marbles,validLine,type State} from './design'
import type {studio} from './scene'

const get=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
const input=(id:string)=>get<HTMLInputElement>(id)

export function foldEditor(view:ReturnType<typeof studio>,s:State,sync:()=>void){
  const button=get('engrave'), editor=get('engraver'), name=input('inscription')
  const tabs=Array.from(editor.querySelectorAll<HTMLButtonElement>('.fold-tabs button'))
  const scroll=editor.querySelector('.fold-scroll')!
  const bindings:Array<()=>void>=[]
  function showTab(selected:HTMLButtonElement){
    for(const tab of tabs){
      tab.setAttribute('aria-pressed',String(tab===selected))
      get(tab.getAttribute('aria-controls')!).hidden=tab!==selected
    }
    scroll.scrollTop=0
  }
  tabs.forEach(tab=>tab.onclick=()=>showTab(tab))
  function refresh(){
    const f=s.fold
    get('letter-count').textContent=name.value.length+' / 24'
    get('metals').hidden=f.relief===1
    input('enamel').parentElement!.hidden=f.metal!==5
    get('metal-title').textContent=inlays[f.metal][0]
    get('stone-title').textContent=s.material!==13?'Choose marble':
      marbles.find(([,a,b])=>a===f.stone && b===f.vein)?.[0]??'Custom'
    get('repeat-note').textContent=f.repeat?'Auto-rotate turns the stone through all four sides.':
      'Auto-rotate gently rocks the engraved face toward you.'
    get<HTMLButtonElement>('erase').disabled=!(f.inscription||f.caption)
    get('draw-sign').lastChild!.textContent=f.signature?'Edit signature':'Draw a signature'
    get<HTMLSelectElement>('setting').disabled=!f.gem
    input('pattern').value=String(f.pattern)
    bindings.forEach(fn=>fn())
    view.refresh()
  }
  function face(){
    s.yaw=-.16;s.pitch=.18
    view.reset()
    sync()
  }
  const sign=signaturePad(path=>{s.fold.signature=path;face();refresh()})
  get('draw-sign').onclick=()=>sign(s.fold.signature)
  get('turn-stone').onclick=()=>{
    s.yaw=Math.PI-.1;s.pitch=.13
    view.reset();sync()
  }
  get('shuffle-grain').onclick=()=>{
    s.fold.pattern=1+(s.fold.pattern+Math.floor(Math.random()*9998))%9999
    s.material=13;sync();refresh()
  }
  input('pattern').onchange=()=>{
    s.fold.pattern=Math.min(9999,Math.max(0,Math.round(input('pattern').valueAsNumber)||0))
    s.material=13;sync();refresh()
  }
  for(const key of ['inscription','caption','back'] as const){
    const field=input(key)
    field.oninput=()=>{
      const value=field.value.trim()
      if(!validLine(value)){field.value=s.fold[key];return}
      s.fold[key]=value
      if(key==='back')get('turn-stone').click()
      else if(Math.cos(s.yaw)<0)face()
      refresh()
    }
  }
  function select(key:'font'|'ornament'|'relief'|'repeat'|'gem'|'setting',options:string[]){
    const control=get<HTMLSelectElement>(key)
    options.forEach((label,i)=>control.add(new Option(label,String(i))))
    control.onchange=()=>{
      s.fold[key]=+control.value
      if(key==='repeat'||key==='gem'||key==='setting')face()
      refresh()
    }
    bindings.push(()=>{control.value=String(s.fold[key])})
  }
  select('gem',gemstones)
  select('setting',settings)
  select('font',fonts)
  select('relief',['Inlay','Carved','Raised'])
  select('ornament',['None','Diamonds','Fine frame'])
  select('repeat',['Front face','Four sides'])
  function samples(id:string,palette:string[][]){
    for(const [i,[label,color,vein]] of palette.entries()){
      const b=document.createElement('button')
      b.title=label;b.setAttribute('aria-label',label)
      b.style.background=vein
        ? 'linear-gradient(128deg,'+color+' 33%,'+vein+' 36%,'+color+' 39% 62%,'+vein+' 63%,'+color+' 66%)'
        : i===5?'conic-gradient(#ec7171,#edcd6b,#72bdac,#7f8de3,#ec7171)':
          'linear-gradient(135deg,'+color+',color-mix(in srgb,'+color+',white 55%) 38%,'+color+' 59%,color-mix(in srgb,'+color+',black 45%))'
      b.onclick=()=>{
        if(vein){
          s.fold.stone=color;s.fold.vein=vein;s.material=13
          sync()
        }else s.fold.metal=i
        refresh()
      }
      bindings.push(()=>b.setAttribute('aria-pressed',String(vein?
        s.material===13 && s.fold.stone===color && s.fold.vein===vein : i===s.fold.metal)))
      get(id).append(b)
    }
  }
  samples('metal-options',inlays)
  samples('stone-options',marbles)
  for(const key of ['stone','vein','enamel'] as const){
    const el=input(key)
    el.oninput=()=>{
      s.fold[key]=el.value
      if(key!=='enamel'){s.material=13;sync()}
      refresh()
    }
    bindings.push(()=>{el.value=s.fold[key]})
  }
  function range(key:'size'|'elevation'|'tracking'|'depth'|'gold'|'veins'|'curl'|'edge',label:string,unit='%',stone=false){
    const [min,max]=key==='gold'?[0,100]:foldRanges[key]
    const wrap=document.createElement('label'),value=document.createElement('output')
    const el=document.createElement('input')
    Object.assign(el,{type:'range',min,max,step:1})
    el.setAttribute('aria-label',label)
    el.oninput=()=>{
      s.fold[key]=el.valueAsNumber
      if(key==='gold' && !s.fold.veins)s.fold.veins=100
      if(key==='veins'||key==='gold'){s.material=13;sync()}
      refresh()
    }
    bindings.push(()=>{
      const v=s.fold[key]
      el.value=String(v)
      el.style.setProperty('--value',100*(v-min)/(max-min)+'%')
      value.textContent=v+unit
      el.setAttribute('aria-valuetext',value.textContent)
    })
    wrap.append(label,value,el)
    get(stone?'stone-tuning':'type-tuning').append(wrap)
  }
  range('size','Text size')
  range('elevation','Vertical position')
  range('tracking','Letter spacing')
  range('depth','Bevel depth')
  range('gold','Kintsugi gold','%',true)
  range('veins','Vein contrast','%',true)
  range('curl','Twist','%',true)
  range('edge','Corner sharpness','',true)
  get('restore-stone').onclick=()=>{
    const {stone,vein,veins,curl,edge}=foldDefaults()
    Object.assign(s.fold,{stone,vein,veins,curl,edge,pattern:0,gold:0})
    s.material=13;sync();refresh()
  }
  function close(){
    editor.hidden=true
    button.setAttribute('aria-expanded','false')
    view.editFold(false)
    button.focus({preventScroll:true})
  }
  const custom=get<HTMLDialogElement>('inscribe-dialog')
  const label=input('custom-name'), date=input('custom-date'),error=custom.querySelector('output')!
  get('inscribe').onsubmit=e=>{
    e.preventDefault()
    const text=label.value.trim()
    if(!validName(text) || (forms[s.form]==='Crystal' && text && !supportsName(text))){
      error.textContent='Use Latin, Greek or Cyrillic letters and numbers.'
      return
    }
    if(!validLine(date.value.trim())){error.textContent='Use a short, single-line date.';return}
    s.label=text;s.date=date.value.trim()
    custom.close();sync()
  }
  button.onclick=()=>{
    if(personalForm(s.form)){
      const model=forms[s.form]
      get('inscribe-title').textContent='Personalize '+model
      get('custom-title').textContent=model==='Coin'?'Initials or name':model==='Hourglass'?'Base inscription':'Name or word'
      get('coin-date').hidden=model!=='Coin'
      label.placeholder=model==='Coin'?'A':model==='Crystal'?'Aura':model==='Hourglass'?'Tempus':'Ink'
      label.value=s.label;date.value=s.date;error.textContent=''
      custom.showModal();label.focus();return
    }
    editor.hidden=false
    button.setAttribute('aria-expanded','true')
    view.editFold(true)
    name.value=s.fold.inscription
    input('caption').value=s.fold.caption
    input('back').value=s.fold.back
    showTab(tabs[0])
    if(!inscribed(s) && s.zoom===100)s.zoom=118
    face()
    refresh()
    if(matchMedia('(pointer:fine)').matches)name.focus({preventScroll:true})
    else tabs[0].focus({preventScroll:true})
  }
  get('front').onclick=face
  get('erase').onclick=()=>{
    s.fold.inscription=s.fold.caption=name.value=input('caption').value=''
    refresh()
    name.focus({preventScroll:true})
  }
  get('apply-mark').onclick=get('engrave-close').onclick=close
  return {
    close,
    open:()=>!editor.hidden,
    update(){
      const customForm=personalForm(s.form)&&!s.name
      button.hidden=(!isFold(s) && !customForm)||view.hasPhoto()
      button.lastChild!.textContent=customForm?'Edit text':'Engrave'
      button.setAttribute('aria-controls',customForm?'inscribe-dialog':'engraver')
      if((button.hidden||customForm) && !editor.hidden)close()
    }
  }
}
