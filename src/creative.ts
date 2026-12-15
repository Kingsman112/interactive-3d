import { identity, materials, palette, skies, validName, type State } from './design'
import { relief, supportsName } from './objects'
import { icon } from './icons'
import type { studio } from './scene'

const el = <T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
const input = (id:string)=>el<HTMLInputElement>(id)
export function creative(view:ReturnType<typeof studio>, s:State, sync:()=>void, load:(v:State)=>void){
  const material=el<HTMLSelectElement>('material'), sky=el<HTMLSelectElement>('sky')
  const dialog=(id:string)=>el<HTMLDialogElement>(id+'-dialog')
  materials.forEach((name,i)=>material.add(new Option(name,String(i))))
  skies.forEach((name,i)=>sky.add(new Option(name,String(i))))
  for(const mode of ['type','effects','sound','photo']){
    el(mode).onclick=()=>{
      const [a,b]=palette(s)
      input('top').value=input('paint1').value=a
      input('bottom').value=input('paint2').value=b
      input('letters').value=s.name
      el('type-status').textContent=el('photo-status').textContent=''
      dialog(mode).showModal()
      if(mode==='type')input('letters').focus()
    }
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
    load({...identity(name),colors:gradient('top','bottom')})
    dialog('type').close()
  }
  let task=0
  dialog('photo').onclose=()=>{task++;input('picture').value=''}
  input('picture').onchange=async()=>{
    const file=input('picture').files?.[0]
    if(!file)return
    const id=++task
    el('photo-status').textContent='Building the surface…'
    try{
      const geometry=await relief(file)
      if(id!==task){geometry.dispose();return}
      load({...s,name:'',yaw:.15,pitch:.05,zoom:100,material:0,phase:0})
      view.usePhoto(geometry)
      sync()
      dialog('photo').close()
    }catch{
      if(id===task)el('photo-status').textContent='Could not open this image. Try a smaller JPG or PNG.'
    }
  }
  return ()=>{
    material.value=String(s.material)
    sky.value=String(s.sky)
    document.body.classList.toggle('night',s.dark)
    el('theme').setAttribute('aria-pressed',String(s.dark))
    el('theme').innerHTML=icon(s.dark?'sun':'moon')
    el('type').setAttribute('aria-pressed',String(!!s.name))
    el('photo').setAttribute('aria-pressed',String(view.hasPhoto()))
    el('effects').setAttribute('aria-pressed',String(!!(s.sky||s.material)))
  }
}
