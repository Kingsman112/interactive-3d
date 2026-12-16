import { cameras, qualities, lightingNames, isGlacier, isJelly, decode, rigidSurface, foldDefaults, identity, materials, palette, skies, validName, type State } from './design'
import { relief } from './photo'
import { supportsName } from './objects'
import { icon } from './icons'
import type { studio } from './scene'
import {pickPhoto, isNative} from './native'

const el = <T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
const input = (id:string)=>el<HTMLInputElement>(id)
export function creative(view:ReturnType<typeof studio>, s:State, sync:()=>void, load:(v:State)=>void){
  const material=el<HTMLSelectElement>('material'), sky=el<HTMLSelectElement>('sky')
  const dialog=(id:string)=>el<HTMLDialogElement>(id+'-dialog')
  const choose=(id:string,options:string[])=>{
    const control=el<HTMLSelectElement>(id)
    options.forEach((name,i)=>control.add(new Option(name,String(i))))
    return control
  }
  choose('material',materials)
  const letters=choose('letter-material',materials)
  const rig=choose('rig',lightingNames),camera=choose('camera',cameras)
  const quality=choose('render-quality',qualities)
  const showTier=()=>{quality.options[0].textContent='Auto · '+qualities[view.quality().auto]}
  function setQuality(value:number){
    view.setQuality(value)
    showTier()
    quality.value=String(value)
    el('quality-note').textContent=[
      'Chosen for this device. Quality stays local.',
      'Lighter rendering for phones and tablets.',
      'Studio reflections and soft shadows.',
      'Detailed reflections and higher resolution shadows.',
      'Ultra preview. Export a PNG to combine 12 light and edge samples.'
    ][value]
  }
  try{const stored=localStorage.getItem('forma.quality')
    const value=stored===null && isNative()?3:stored===null?0:Number(stored)
    setQuality(qualities[value]?value:0)
    if(stored===null && isNative())localStorage.setItem('forma.quality',String(value))
  }catch{setQuality(0)}
  quality.onchange=()=>{
    setQuality(+quality.value)
    try{localStorage.setItem('forma.quality',quality.value)}catch{/* session only */}
  }
  rig.onchange=()=>{s.rig=+rig.value;sync()}
  camera.onchange=()=>{s.camera=+camera.value;sync()}
  const tuning:Array<()=>void>=[]
  function adjust(key:'travel'|'elastic'|'gloss'|'exposure',title:string,min:number,max:number){
    const wrap=document.createElement('label')
    const slider=document.createElement('input'),label=document.createElement('span')
    label.textContent=title
    const value=document.createElement('output')
    label.append(value)
    Object.assign(slider,{type:'range',min,max,step:1})
    slider.setAttribute('aria-label',title)
    slider.oninput=()=>{s[key]=slider.valueAsNumber;sync()}
    wrap.append(label,slider)
    el('tuning').append(wrap)
    tuning.push(()=>{
      slider.value=String(s[key])
      slider.style.setProperty('--value',(s[key]-min)/(max-min)*100+'%')
      value.textContent=s[key]+'%'
      wrap.hidden=(key==='travel' && !s.camera) || (key==='elastic' && (view.hasPhoto() || rigidSurface(s))) ||
        (key==='gloss' && view.hasPhoto() && s.material===0)
    })
  }
  adjust('exposure','Exposure',50,160)
  adjust('gloss','Roughness',35,180)
  adjust('elastic','Elasticity',0,100)
  adjust('travel','Camera travel',0,100)
  skies.forEach((name,i)=>sky.add(new Option(name,String(i))))
  for(const mode of ['type','effects','sound','photo']){
    el(mode).onclick=()=>{
      const [a,b]=palette(s,view.hasPhoto())
      input('top').value=input('paint1').value=a
      input('bottom').value=input('paint2').value=b
      input('letters').value=s.name
      letters.value=s.name?String(s.material):'4'
      el('type-status').textContent=el('photo-status').textContent=''
      if(mode==='effects')showTier()
      dialog(mode).showModal()
      if(mode==='type')input('letters').focus()
    }
  }
  el('open-ice').onclick=()=>{
    const ice=decode('#glacier')!
    ice.dark=s.dark
    ice.playing=s.playing
    ice.colors=s.colors
    dialog('effects').close()
    load(ice)
  }
  el('open-jelly').onclick=()=>{
    const jelly=decode('#jelly')!
    jelly.colors=palette(s,view.hasPhoto()).map(v=>v.slice(1)).join('')
    jelly.playing=s.playing
    jelly.dark=s.dark
    dialog('effects').close()
    load(jelly)
  }
  material.onchange=()=>{s.material=+material.value;sync()}
  sky.onchange=()=>{s.sky=+sky.value;if(s.sky)s.dark=true;sync()}
  el('done').onclick=()=>dialog('effects').close()
  el('theme').onclick=()=>{s.dark=!s.dark;if(!s.dark)s.sky=0;sync()}
  const gradient=(a:string,b:string)=>input(a).value.slice(1)+input(b).value.slice(1)
  input('paint1').oninput=input('paint2').oninput=()=>{s.colors=gradient('paint1','paint2');sync()}
  el('lettering').onsubmit=e=>{
    e.preventDefault()
    const name=input('letters').value.trim()
    if(!name || !validName(name) || !supportsName(name)){
      el('type-status').textContent='Use letters from the Latin, Greek or Cyrillic alphabets, or numbers.'
      return
    }
    const base=s.name?s:identity(name)
    load({...base,name,material:+letters.value,colors:gradient('top','bottom')})
    dialog('type').close()
  }
  let task:AbortController|undefined
  dialog('photo').onclose=()=>{task?.abort();input('picture').value=''}
  const status=(msg:string)=>{el('photo-status').textContent=msg}
  input('picture').onchange=async()=>{
    const file=input('picture').files?.[0]
    if(!file)return
    task?.abort()
    const {signal}=task=new AbortController()
    status('Opening photo…')
    try{
      const geometry=await relief(file,signal,status,input('manual-map').checked)
      if(signal.aborted){geometry.userData.texture.dispose();geometry.dispose();return}
      load({...s,fold:foldDefaults(),name:'',yaw:0,pitch:0,zoom:100,twist:290,material:0,phase:0,auto:true,camera:0,exposure:100,layers:32})
      view.usePhoto(geometry)
      sync()
      dialog('photo').close()
    }catch(e){
      if(signal.aborted)return
      input('picture').value=''
      status(e instanceof Error && e.message==='Depth unavailable'
        ? 'Depth estimation is unavailable. Try again or select brightness relief and reopen your image.'
        : 'Could not open this image. Try a smaller JPG or PNG.')
    }
  }
  el('camera-photo').onclick=async()=>{
    const file=await pickPhoto()
    if(!file)return
    const transfer=new DataTransfer(); transfer.items.add(file); input('picture').files=transfer.files
    input('picture').dispatchEvent(new Event('change'))
  }
  return ()=>{
    tuning.forEach(update=>update())
    rig.value=String(s.rig)
    camera.value=String(s.camera)
    material.options[0].textContent=view.hasPhoto()?'Original':'Satin'
    material.value=String(s.material)
    el('open-ice').hidden=materials[s.material]!=='Melting ice'||(isGlacier(s)&&!view.hasPhoto())
    el('open-jelly').hidden=materials[s.material]!=='Jelly'||(isJelly(s)&&!view.hasPhoto())
    sky.value=String(s.sky)
    document.body.classList.toggle('night',s.dark)
    el('theme').setAttribute('aria-pressed',String(s.dark))
    el('theme').innerHTML=icon(s.dark?'sun':'moon')
    el('type').setAttribute('aria-pressed',String(!!s.name))
    el('photo').setAttribute('aria-pressed',String(view.hasPhoto()))
    el('effects').setAttribute('aria-pressed',String(!!(s.sky||s.material||s.camera||s.rig)))
  }
}
