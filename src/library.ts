import {decode, encode, forms, materials, type State} from './design'
import type {studio} from './scene'

interface Preset {title:string; design:string; photo:boolean}
const key='forma.presets.v1'
const el=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
export function library(view:ReturnType<typeof studio>,apply:(state:State,photo:boolean)=>void){
  const dialog=el<HTMLDialogElement>('library-dialog')
  const name=el<HTMLInputElement>('preset-title')
  const status=el('preset-status'), list=el('preset-list')
  let entries:Preset[]=[]
  function write(next:Preset[]){
    try{
      localStorage.setItem(key,JSON.stringify(next))
      entries=next
      show()
      return true
    }catch{
      status.textContent='Could not save. Check your browser storage settings or free up space.'
      return false
    }
  }
  function show(){
    list.replaceChildren()
    for(const item of entries){
      const s=decode(item.design)!
      const row=document.createElement('div')
      const load=document.createElement('button'),del=document.createElement('button')
      const title=document.createElement('span'),note=document.createElement('span')
      title.textContent=item.title
      note.textContent=(item.photo?'Photo':s.name||forms[s.form])+' · '+materials[s.material]
      load.append(title,note)
      load.onclick=()=>{
        if(item.photo && !view.hasPhoto()){
          status.textContent='Open a photo in the studio, then choose this preset.'
          return
        }
        apply(s,item.photo)
        dialog.close()
      }
      del.textContent='Delete'
      del.setAttribute('aria-label','Delete '+item.title)
      del.onclick=()=>{
        if(del.textContent==='Delete'){del.textContent='Confirm';return}
        if(write(entries.filter(p=>p!==item)))status.textContent='Preset deleted.'
      }
      del.onblur=()=>{del.textContent='Delete'}
      row.append(load,del)
      list.append(row)
    }
  }
  el('library').onclick=()=>{
    status.textContent=''
    name.value=''
    try{
      const saved=JSON.parse(localStorage.getItem(key)??'[]')
      entries=Array.isArray(saved)?saved.filter(p=>typeof p?.title==='string' &&
        typeof p.design==='string' && typeof p.photo==='boolean' && decode(p.design)):[]
    }catch{status.textContent='Could not read your preset library.'}
    show()
    dialog.showModal()
  }
  el('save-preset').onsubmit=e=>{
    e.preventDefault()
    const title=name.value.trim()
    if(!title){status.textContent='Enter a preset name.';return}
    const entry={title,design:encode(view.snapshot()),photo:view.hasPhoto()}
    if(write([entry,...entries])){
      name.value=''
      status.textContent='Saved in this browser.'
    }
  }
}
