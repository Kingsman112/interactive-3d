// Three URL-safe characters per point, with a pen lift between strokes.
// Only the path is stored. No timing, device ID or pressure data.
const digits='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
type Stroke=[number,number][]
export function unpack(path:string):Stroke[]{
  if(!path)return []
  return path.split('.').map(line=>{
    const stroke:Stroke=[]
    for(let i=0;i<line.length;i+=3){
      const n=digits.indexOf(line[i])*4096+digits.indexOf(line[i+1])*64+digits.indexOf(line[i+2])
      stroke.push([n>>9,n&511])
    }
    return stroke
  })
}
export function pack(lines:Stroke[]){
  return lines.map(stroke=>stroke.map(([x,y])=>{
    const n=(x<<9)+y
    return digits[n>>12]+digits[(n>>6)&63]+digits[n&63]
  }).join('')).join('.')
}
export function drawPath(ctx:CanvasRenderingContext2D,lines:Stroke[],x:number,y:number,w:number,h:number,fit=true){
  const points=lines.flat()
  if(!points.length)return
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
  const l=fit?Math.min(...xs):0,r=fit?Math.max(...xs):511
  const top=fit?Math.min(...ys):0,bottom=fit?Math.max(...ys):255
  const scale=Math.min(w/Math.max(55,r-l),h/Math.max(42,bottom-top))
  ctx.save()
  ctx.translate(x+w/2,y+h/2)
  ctx.scale(scale,scale)
  ctx.translate(-(l+r)/2,-(top+bottom)/2)
  ctx.lineWidth=fit?Math.max(4,11/scale):4
  ctx.lineCap='round';ctx.lineJoin='round'
  for(const line of lines){
    ctx.beginPath();ctx.moveTo(...line[0])
    for(let i=1;i<line.length-1;i++){
      const [x,y]=line[i],[xx,yy]=line[i+1]
      ctx.quadraticCurveTo(x,y,(x+xx)/2,(y+yy)/2)
    }
    const [ex,ey]=line[line.length-1]
    ctx.lineTo(ex+.01,ey);ctx.stroke()
  }
  ctx.restore()
}

export function signaturePad(commit:(path:string)=>void){
  const dialog=document.querySelector<HTMLDialogElement>('#sign-dialog')!
  const pad=dialog.querySelector('canvas')!,ctx=pad.getContext('2d')!
  const undo=dialog.querySelector<HTMLButtonElement>('#undo-stroke')!
  const notice=dialog.querySelector('output')!
  let lines:Stroke[]=[],pointer=-1
  function render(){
    ctx.clearRect(0,0,pad.width,pad.height)
    ctx.strokeStyle='#412d1b'
    drawPath(ctx,lines,0,0,pad.width,pad.height,false)
    undo.disabled=!lines.length
    notice.textContent=pack(lines).length>1095?'Drawing full. Undo a stroke to make room.':''
  }
  function point(e:PointerEvent){
    const rect=pad.getBoundingClientRect()
    return [Math.max(0,Math.min(511,Math.round((e.clientX-rect.left)/rect.width*511))),
      Math.max(0,Math.min(255,Math.round((e.clientY-rect.top)/rect.height*255)))] as [number,number]
  }
  pad.onpointerdown=e=>{
    if(pointer!==-1||pack(lines).length>1096)return
    pad.setPointerCapture(e.pointerId);pointer=e.pointerId
    lines.push([point(e)]);render()
  }
  pad.onpointermove=e=>{
    if(e.pointerId!==pointer || pack(lines).length>1097)return
    const p=point(e),line=lines.at(-1)!,last=line.at(-1)!
    if(Math.hypot(p[0]-last[0],p[1]-last[1])<2.7)return
    line.push(p);render()
  }
  pad.onlostpointercapture=()=>{pointer=-1}
  undo.onclick=()=>{lines.pop();render()}
  dialog.querySelector<HTMLButtonElement>('#clear-sign')!.onclick=()=>{lines=[];render()}
  dialog.querySelector<HTMLButtonElement>('#save-sign')!.onclick=()=>{commit(pack(lines));dialog.close()}
  return (path:string)=>{lines=unpack(path);pointer=-1;render();dialog.showModal()}
}
