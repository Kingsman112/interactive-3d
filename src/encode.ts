import {Muxer as MP4, ArrayBufferTarget as Mp4Target} from 'mp4-muxer'
import {Muxer as WebM, ArrayBufferTarget as WebMTarget} from 'webm-muxer'
import {GIFEncoder, nearestColorIndex, quantize} from 'gifenc/dist/gifenc.esm.js'

type Settings = {
  kind: string, width: number, height:number, seconds:number, signal:AbortSignal, gifFps?:25|50,
  frame:(fraction:number, volume:number)=>HTMLCanvasElement,
  volume:(fraction:number)=>number,
  update:(percentage:number)=>void
}

const yieldToUI = () => new Promise<void>(resolve=>setTimeout(resolve,0))

// GIF stores delays in centiseconds. These rates give every frame exactly
// 2 or 4 ticks, avoiding the long delays many viewers substitute for 1 tick.
async function encodeGif({width,height,seconds,gifFps,frame,volume,update,signal}:Settings){
  const fps=gifFps===25?25:50
  const count=seconds*fps
  const delay=1000/fps
  // The audio envelope is forward-only. Read it once before sampling poses.
  const levels=Array.from({length:count},(_,i)=>volume(i/count))
  const source=(i:number)=>frame(i/count,levels[i])
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d',{willReadFrequently:true})!

  // Choose one palette across the motion so highlights and backgrounds
  // don't flicker as the sculpture turns. Only keep a small sample strip.
  const samples=8
  const w=Math.min(width,128), h=Math.min(height,128)
  canvas.width=w*samples
  canvas.height=h
  for(let i=0;i<samples;i++){
    signal.throwIfAborted()
    ctx.drawImage(source(Math.floor(i*count/samples)),i*w,0,w,h)
    await yieldToUI()
  }
  signal.throwIfAborted()
  const palette=quantize(ctx.getImageData(0,0,canvas.width,h).data,255)
  const transparentIndex=palette.length
  const out=GIFEncoder()
  canvas.width=width
  canvas.height=height
  // Cache the nearest palette color per 7-bit RGB channel across frames.
  // 255 is free because one GIF index is reserved for unchanged pixels.
  const colors=new Uint8Array(1<<21).fill(255)
  const previous=new Uint8Array(width*height)
  const pixels=new Uint8Array(width*height)
  for(let i=0;i<count;i++){
    signal.throwIfAborted()
    ctx.drawImage(source(i),0,0)
    const rgba=ctx.getImageData(0,0,width,height).data
    for(let j=0,k=0;j<pixels.length;j++,k+=4){
      const r=rgba[k]>>1,g=rgba[k+1]>>1,b=rgba[k+2]>>1
      const key=(r<<14)|(g<<7)|b
      if(colors[key]===255)colors[key]=nearestColorIndex(palette,[r*2+1,g*2+1,b*2+1])
      const color=colors[key]
      pixels[j]=i>0 && previous[j]===color?transparentIndex:color
      previous[j]=color
    }
    // Start each repeat with an opaque frame. Keep it on screen between
    // frames so later frames can leave unchanged pixels transparent.
    out.writeFrame(pixels,width,height,{
      palette:i===0?[...palette,[0,0,0]]:undefined,repeat:0,delay,
      dispose:1,transparent:i>0,transparentIndex
    })
    update(Math.floor(100*(i+1)/count))
    await yieldToUI()
  }
  signal.throwIfAborted()
  out.finish()
  return new Blob([out.bytesView()],{type:'image/gif'})
}

// Sample [0,1) exactly once. The next frame after the last is the initial pose.
export async function encodeLoop(settings:Settings) {
  if(settings.kind==='gif')return encodeGif(settings)
  const {kind,width,height,seconds,frame,volume,update,signal}=settings
  const mp4=kind==='mp4'
  const fps=24
  const count=seconds*fps
  const source=(i:number)=>frame(i/count,volume(i/count))
  const config:VideoEncoderConfig={
    codec:mp4?'avc1.420028':'vp8',width,height,framerate:fps,
    bitrate:Math.max(1600000,Math.round(width*height*5)),latencyMode:'quality',
    ...(mp4?{avc:{format:'avc' as const}}:{})
  }
  if(!window.VideoEncoder || !(await VideoEncoder.isConfigSupported(config)).supported){
    throw Error('This browser cannot encode '+kind.toUpperCase()+'. Try GIF or a current desktop Chrome browser.')
  }
  const muxer=mp4?
    new MP4({target:new Mp4Target(),video:{codec:'avc',width,height,frameRate:fps},fastStart:'in-memory'}):
    new WebM({target:new WebMTarget(),video:{codec:'V_VP8',width,height,frameRate:fps}})
  let failure:Error|undefined
  let encoded=0
  const encoder=new VideoEncoder({
    output:(chunk,meta)=>{
      try{muxer.addVideoChunk(chunk,meta);encoded++}
      catch(e){failure=e as Error}
    },
    error:e=>{failure=e}
  })
  try{
    encoder.configure(config)
    for(let i=0;i<count;i++){
      signal.throwIfAborted()
      if(failure)throw failure
      const timestamp=Math.round(i*1e6/fps)
      const sample=new VideoFrame(source(i),{timestamp,duration:Math.round((i+1)*1e6/fps)-timestamp})
      try{encoder.encode(sample,{keyFrame:i%(2*fps)===0})}finally{sample.close()}
      update(Math.floor(100*(i+1)/count))
      do{await yieldToUI()}while(encoder.encodeQueueSize>4 && !failure && !signal.aborted)
    }
    await encoder.flush()
    if(failure)throw failure
    signal.throwIfAborted()
    if(encoded!==count)throw Error('Some frames were skipped. Try a smaller resolution.')
    muxer.finalize()
    // webm-muxer stores the last frame start in Segment.Info.Duration.
    // Include that frame's display interval (Float64, one millisecond per tick).
    if(!mp4){
      const header=new DataView(muxer.target.buffer)
      for(let i=0;i<Math.min(512,header.byteLength-11);i++){
        if(header.getUint16(i)===0x4489 && header.getUint8(i+2)===0x88 &&
          header.getFloat64(i+3)===Math.floor(Math.round((count-1)*1e6/fps)/1000)){
          header.setFloat64(i+3,seconds*1000)
          break
        }
      }
    }
    return new Blob([muxer.target.buffer],{type:'video/'+kind})
  }finally{
    if(encoder.state!=='closed')encoder.close()
  }
}
