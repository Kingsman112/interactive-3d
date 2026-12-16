import {strike} from './chimes'
import type {State} from './design'
// The analyser never sends samples to a server. Only scalar levels enter the renderer.
export function connectSound(state:State,onStart:()=>void) {
  const player=document.querySelector<HTMLAudioElement>('#music')!
  const file=document.querySelector<HTMLInputElement>('#song')!
  const status=document.querySelector<HTMLOutputElement>('#listening')!
  const button=document.querySelector<HTMLButtonElement>('#sound')!
  const meter=document.querySelector<HTMLMeterElement>('#volume')!
  let context:AudioContext|undefined,analyser:AnalyserNode|undefined
  let playerNode:MediaElementAudioSourceNode|undefined, mic:MediaStream|undefined
  let micNode:MediaStreamAudioSourceNode|undefined, objectURL='', request=0
  let history:{t:number,energy:number}[]=[]
  const samples=new Uint8Array(512)
  let energy=0
  function stop(){
    request++
    mic?.getTracks().forEach(track=>track.stop())
    mic=undefined
    micNode?.disconnect()
    micNode=undefined
    player.pause()
    player.removeAttribute('src')
    player.hidden=true
    if(objectURL)URL.revokeObjectURL(objectURL)
    objectURL=''
    file.value=''
    button.setAttribute('aria-pressed','false')
    status.textContent='No audio connected'
    meter.value=energy=0
    history=[]
  }
  async function ready(){
    if(!context){
      context=new AudioContext()
      analyser=context.createAnalyser()
      analyser.fftSize=1024
      analyser.smoothingTimeConstant=.67
      playerNode=context.createMediaElementSource(player)
      playerNode.connect(context.destination)
      playerNode.connect(analyser)
    }
    await context.resume()
    return context
  }
  const touch=document.querySelector<HTMLInputElement>('#touch-audio')!
  const gain=document.querySelector<HTMLInputElement>('#tone-level')!
  const test=document.querySelector<HTMLButtonElement>('#test-tone')!
  let last=-200
  async function tap(){
    const now=performance.now()
    if(!touch.checked||now-last<85)return
    last=now
    try{strike(await ready(),state,+gain.value/100)}
    catch{touch.checked=false;status.textContent='Touch audio is unavailable in this browser.'}
  }
  touch.onchange=()=>{if(touch.checked)void tap()}
  test.onclick=()=>{touch.checked=true;void tap()}
  file.onchange=async()=>{
    const track=file.files?.[0]
    if(!track)return
    stop()
    const token=request
    try{
      await ready()
      if(request!==token)return
      player.src=objectURL=URL.createObjectURL(track)
      player.hidden=false
      await player.play()
      if(request!==token)return
      status.textContent='Following '+track.name
      button.setAttribute('aria-pressed','true')
      onStart()
    }catch{
      if(request===token){stop();status.textContent='Unable to play this file. Try MP3 or WAV.'}
    }
  }
  document.getElementById('mic')!.onclick=async()=>{
    stop()
    const token=request
    status.textContent='Waiting for microphone access…'
    try{
      const ctx=await ready()
      if(request!==token)return
      const stream=await navigator.mediaDevices.getUserMedia({audio:true})
      if(request!==token){stream.getTracks().forEach(t=>t.stop());return}
      mic=stream
      micNode=ctx.createMediaStreamSource(stream)
      micNode.connect(analyser!)
      stream.getAudioTracks()[0].onended=()=>{if(request===token)stop()}
      status.textContent='Microphone active · monitoring is muted'
      button.setAttribute('aria-pressed','true')
      onStart()
    }catch{
      if(token===request){stop();status.textContent='Microphone unavailable. Allow access or choose a song.'}
    }
  }
  document.getElementById('disconnect')!.onclick=stop
  document.getElementById('sound-dialog')!.addEventListener('close',()=>{
    if(!mic && !objectURL)stop()
  })
  function sample(){
    if(!analyser || !mic && player.paused){
      if(energy!==0)meter.value=energy=0
      return 0
    }
    analyser.getByteFrequencyData(samples)
    let bass=0,mid=0
    for(let i=1;i<9;i++)bass+=samples[i]
    for(let i=9;i<64;i++)mid+=samples[i]
    energy=Math.min(1,Math.pow((bass/8*.7+mid/55*.3)/190,2))
    const t=performance.now()
    history.push({t,energy})
    while(history.length && history[0].t<t-16000)history.shift()
    return meter.value=energy
  }
  function envelope(seconds:number){
    const cutoff=(history.at(-1)?.t ?? 0)-seconds*1000
    const levels=history.filter(x=>x.t>=cutoff)
    if(levels.length<2)return ()=>0
    let cursor=0
    return (fraction:number)=>{
      const time=levels[0].t+fraction*(levels[levels.length-1].t-levels[0].t)
      while(cursor<levels.length-2 && levels[cursor+1].t<time)cursor++
      const a=levels[cursor],b=levels[cursor+1]
      const strength=a.energy+(b.energy-a.energy)*(time-a.t)/Math.max(1,b.t-a.t)
      const blend=Math.max(0,(fraction-.91)/.09)
      return strength*(1-blend)+levels[0].energy*blend
    }
  }
  return {tap,sample,envelope,stop,dispose(){stop();playerNode?.disconnect();void context?.close()}}
}
