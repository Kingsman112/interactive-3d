import {foldDefaults,foldRanges,fonts,inlays,inscribed,isFold,marbles,validLine,type State} from './design'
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
    get<HTMLButtonElement>('erase').disabled=!inscribed(s)
    bindings.forEach(fn=>fn())
    view.refresh()
  }
  function face(){
    s.yaw=-.16;s.pitch=.18
    view.reset()
    sync()
  }
  for(const key of ['inscription','caption'] as const){
    const field=input(key)
    field.oninput=()=>{
      const value=field.value.trim()
      if(!validLine(value)){field.value=s.fold[key];return}
      s.fold[key]=value
      refresh()
    }
  }
  function select(key:'font'|'ornament'|'relief'|'repeat',options:string[]){
    const control=get<HTMLSelectElement>(key)
    options.forEach((label,i)=>control.add(new Option(label,String(i))))
    control.onchange=()=>{
      s.fold[key]=+control.value
      if(key==='repeat')face()
      refresh()
    }
    bindings.push(()=>{control.value=String(s.fold[key])})
  }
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
  function range(key:'size'|'elevation'|'tracking'|'depth'|'veins'|'curl'|'edge',label:string,unit='%',stone=false){
    const [min,max]=foldRanges[key]
    const wrap=document.createElement('label'),value=document.createElement('output')
    const el=document.createElement('input')
    Object.assign(el,{type:'range',min,max,step:1})
    el.setAttribute('aria-label',label)
    el.oninput=()=>{
      s.fold[key]=el.valueAsNumber
      if(key==='veins'){s.material=13;sync()}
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
  range('veins','Vein contrast','%',true)
  range('curl','Twist','%',true)
  range('edge','Corner sharpness','',true)
  get('restore-stone').onclick=()=>{
    const {stone,vein,veins,curl,edge}=foldDefaults()
    Object.assign(s.fold,{stone,vein,veins,curl,edge})
    s.material=13;sync();refresh()
  }
  function close(){
    editor.hidden=true
    button.setAttribute('aria-expanded','false')
    view.editFold(false)
    button.focus({preventScroll:true})
  }
  button.onclick=()=>{
    editor.hidden=false
    button.setAttribute('aria-expanded','true')
    view.editFold(true)
    name.value=s.fold.inscription
    input('caption').value=s.fold.caption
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
      button.hidden=!isFold(s) || view.hasPhoto()
      if(button.hidden && !editor.hidden)close()
    }
  }
}
