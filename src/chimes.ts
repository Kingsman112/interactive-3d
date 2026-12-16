import {forms,materials,type State} from './design'

// Inharmonic partials, attack and decay vary with the selected surface.
// A short filtered noise transient supplies the contact sound.
const voices:Record<string,number[]> = {
  'Diamond':[991,2.13,3.18,1.38,.05], 'Sapphire':[814,2.32,4.22,1.04,.04],
  'Glass':[727,2.65,4.38,1.26,.07], 'Porcelain':[854,1.67,2.88,.52,.15],
  'Chrome':[489,2.88,4.37,.61,.14], 'Titanium':[342,2.7,3.11,.59,.12],
  'Gold':[579,1.74,3.19,.85,.08], 'Rose gold':[515,1.61,2.95,.78,.08],
  'Marble':[197,1.79,2.28,.24,.43], 'Amber':[272,1.82,2.63,.22,.15],
  'Pearl':[585,1.49,2.43,.51,.08], 'Iridescent':[480,1.26,1.88,.56,.09],
  'Satin':[110,1.7,2.34,.18,.61], 'Velvet':[91,2.04,3.27,.19,.91],
  'Neon':[368,1.5,2.,.62,.04], 'Magma':[73,2.31,4.32,.36,.84],
  'Melting ice':[926,1.86,3.43,.42,.19], 'Jelly':[168,1.56,2.23,.36,.055], 'Liquid chrome':[258,1.51,2.15,.35,.14]
}
export function strike(ctx:AudioContext,s:State,volume:number){
  const form=s.name?'':forms[s.form]
  const voice=({Crystal:'Glass',Coin:'Gold',Hourglass:'Glass',Ink:'Liquid chrome'} as Record<string,string>)[form]??materials[s.material]
  const [pitch,b,c,duration,noise]=voices[voice]
  const time=ctx.currentTime
  const group=ctx.createGain()
  group.gain.value=volume*.24
  group.connect(ctx.destination)
  function envelope(level:number,length:number){
    const gain=ctx.createGain()
    gain.gain.setValueAtTime(.0001,time)
    gain.gain.exponentialRampToValueAtTime(Math.max(.0001,level),time+.005)
    gain.gain.exponentialRampToValueAtTime(.0001,time+length)
    gain.connect(group)
    return gain
  }
  for(const [i,ratio] of [1,b,c].entries()){
    const oscillator=ctx.createOscillator()
    const f=pitch*ratio
    oscillator.frequency.setValueAtTime(f,time)
    if(voice==='Liquid chrome')oscillator.frequency.exponentialRampToValueAtTime(f*2.1,time+.132)
    if(voice==='Jelly'){
      oscillator.frequency.exponentialRampToValueAtTime(f*1.85,time+.056)
      oscillator.frequency.exponentialRampToValueAtTime(f*.64,time+.29)
    }
    oscillator.connect(envelope((1-noise)/(i+1),duration/(1+i*.31)))
    oscillator.start(time);oscillator.stop(time+duration+.02)
  }
  const buf=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.23),ctx.sampleRate)
  const samples=buf.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=2*Math.random()-1
  const tap=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
  tap.buffer=buf
  filter.type='lowpass';filter.frequency.value=voice==='Velvet'?1860:3800
  tap.connect(filter).connect(envelope(noise*2,Math.min(duration,.22)))
  tap.start(time)
  setTimeout(()=>group.disconnect(),(duration+.35)*1000)
}
