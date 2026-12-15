import {Muxer as MP4, ArrayBufferTarget as Mp4Target} from 'mp4-muxer'
import {Muxer as WebM, ArrayBufferTarget as WebMTarget} from 'webm-muxer'
import {GIFEncoder, applyPalette, quantize} from 'gifenc'

type Settings = {
  kind: string, width: number, height:number, seconds:number, signal:AbortSignal,
  frame:(fraction:number, volume:number)=>HTMLCanvasElement,
  volume:(fraction:number)=>number,
  update:(percentage:number)=>void
}

const yieldToUI = () => new Promise<void>(resolve=>setTimeout(resolve,0))

// Sample [0,1) exactly once. The next frame after the last is the initial pose.
export async function encodeLoop({kind,width,height,seconds,frame,volume,update,signal}:Settings) {
  const gif=kind==='gif', mp4=kind==='mp4'
  const fps=gif?12:24
  const count=seconds*fps
  const source=(i:number)=>frame(i/count,volume(i/count))
  if(gif){
    const canvas=document.createElement('canvas')
    canvas.width=width
    canvas.height=height
    const ctx=canvas.getContext('2d',{willReadFrequently:true})!
    const out=GIFEncoder()
    for(let i=0;i<count;i++){
      signal.throwIfAborted()
      ctx.drawImage(source(i),0,0)
      const rgba=ctx.getImageData(0,0,width,height).data
      const palette=quantize(rgba,256)
      // GIF delays have 10 ms precision. Round boundaries instead of each delay.
      const delay=(Math.round((i+1)*100/fps)-Math.round(i*100/fps))*10
      out.writeFrame(applyPalette(rgba,palette),width,height,{palette,repeat:0,delay})
      update(Math.floor(100*(i+1)/count))
      await yieldToUI()
    }
    out.finish()
    return new Blob([out.bytes()],{type:'image/gif'})
  }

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
