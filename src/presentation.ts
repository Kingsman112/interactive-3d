import {encode,readShare,type State} from './design'
import type {studio} from './scene'
import type {giftBox} from './box'

const el=(id:string)=>document.getElementById(id)!
export function presentation(view:ReturnType<typeof studio>,state:State,sync:()=>void){
  const hud=el('presentation'),panel=el('parcel'),banner=el('recipient')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let frame=0,serial=0,progress=0,atBack=false
  let box:ReturnType<typeof giftBox>|undefined
  let observer:ResizeObserver|undefined
  function discard(){
    serial++;cancelAnimationFrame(frame);observer?.disconnect()
    box?.dispose();box=undefined;panel.replaceChildren()
  }
  function close(){
    discard()
    hud.hidden=true
    document.body.classList.remove('presenting','wallpaper','wrapped','revealed')
    view.suspend(false);view.refresh()
  }
  function exit(){
    history.replaceState(null,'',location.pathname+location.search+encode(view.snapshot()))
    close();sync()
  }
  el('exit-view').onclick=exit
  el('flip-gift').onclick=()=>{
    state.yaw=atBack?-.12:Math.PI-.12
    state.pitch=.12;atBack=!atBack
    el('flip-gift').textContent=atBack?'View front':'Turn over'
    view.refresh()
  }
  function open(){
    el('unwrap').hidden=true
    view.suspend(false)
    const start=performance.now()
    function animate(t:number){
      progress=reduced.matches?1:Math.min(1,(t-start)/2460)
      box?.draw(progress)
      panel.style.opacity=String(1-Math.max(0,(progress-.5)/.5))
      if(progress>=.37)document.body.classList.remove('wrapped')
      if(progress<1){frame=requestAnimationFrame(animate);return}
      discard();document.body.classList.add('revealed')
      el('gift-options').hidden=false
      el('again').focus({preventScroll:true})
    }
    frame=requestAnimationFrame(animate)
  }
  async function wrap(){
    discard()
    const id=serial
    atBack=false
    el('flip-gift').textContent='Turn over'
    document.body.classList.remove('revealed')
    document.body.classList.add('wrapped')
    view.suspend(true)
    panel.style.opacity='1'
    el('gift-options').hidden=el('unwrap').hidden=true
    const canvas=document.createElement('canvas')
    panel.append(canvas)
    progress=0
    try{
      const {giftBox}=await import('./box')
      if(serial!==id)return
      box=giftBox(canvas);box.draw(0)
      observer=new ResizeObserver(()=>box?.draw(progress));observer.observe(panel)
    }catch{if(serial!==id)return;panel.textContent='✧'}
    el('unwrap').hidden=false
    el('unwrap').focus({preventScroll:true})
  }
  el('again').onclick=()=>{if(state.fold.back){state.yaw=-.12;view.reset()}void wrap()}
  el('unwrap').onclick=open
  return {close,exit,show(link:ReturnType<typeof readShare>){
    if(link.mode==='design')return
    document.body.classList.add('presenting')
    hud.hidden=false
    const live=link.mode==='live'
    document.body.classList.toggle('wallpaper',live)
    if(live){
      state.playing=true;sync();return
    }
    banner.textContent=link.to?'For '+link.to:'For you'
    el('sender').textContent=link.from?'From '+link.from:''
    el('flip-gift').hidden=!state.fold.back
    if(state.fold.back){state.yaw=-.12;state.pitch=.12;view.reset()}
    void wrap()
  }}
}
