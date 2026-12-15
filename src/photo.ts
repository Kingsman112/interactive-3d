import * as T from 'three'

function predict(image:ImageData,signal:AbortSignal,update:(s:string)=>void){
  return new Promise<Float32Array>((resolve,reject)=>{
    const worker=new Worker(new URL('./depth.worker.ts',import.meta.url),{type:'module'})
    const stop=()=>{
      clearTimeout(timer)
      signal.removeEventListener('abort',abort)
      worker.terminate()
    }
    function abort(){stop();reject(Error('Depth unavailable'))}
    const timer=setTimeout(abort,120000)
    signal.addEventListener('abort',abort,{once:true})
    worker.onerror=e=>{e.preventDefault();abort()}
    worker.onmessage=({data})=>{
      if(data.status){update(data.status);return}
      if(data.error){abort();return}
      stop()
      resolve(data.field)
    }
    worker.postMessage({pixels:image.data,w:image.width,h:image.height,base:document.baseURI})
  })
}

// Clip outliers, then denoise within depth edges to preserve fine silhouettes.
function normalize(depth:Float32Array,w:number,h:number){
  const sorted=depth.slice().sort()
  const lo=sorted[Math.floor(sorted.length*.01)],hi=sorted[Math.floor(sorted.length*.99)]
  const range=Math.max(.0001,hi-lo)
  for(let i=0;i<depth.length;i++)depth[i]=T.MathUtils.clamp((depth[i]-lo)/range,0,1)
  const filtered=depth.slice()
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    const i=y*w+x
    let total=0,weights=0
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
      const v=depth[i+dx+dy*w]
      const weight=1/(1+160*(depth[i]-v)**2+dx*dx+dy*dy)
      total+=v*weight
      weights+=weight
    }
    filtered[i]=total/weights
  }
  return filtered
}

export async function relief(file:File,signal:AbortSignal,update:(s:string)=>void,manual:boolean){
  if(file.size>24*1024*1024 || !/^image\/(png|jpeg|webp|avif)$/.test(file.type))
    throw Error('Choose a JPG, PNG, AVIF or WebP under 24 MB.')
  const bitmap=await createImageBitmap(file)
  const ratio=bitmap.width/bitmap.height
  const canvas=document.createElement('canvas')
  const scale=Math.min(1,2304/Math.max(bitmap.width,bitmap.height))
  canvas.width=Math.max(1,Math.round(bitmap.width*scale))
  canvas.height=Math.max(1,Math.round(bitmap.height*scale))
  try{
    signal.throwIfAborted()
    const ctx=canvas.getContext('2d')!
    ctx.fillStyle='#171621'
    ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height)
  }finally{bitmap.close()}
  const grid=document.createElement('canvas')
  const dim=(r:number)=>14*Math.max(10,Math.round(32*Math.min(1,r)))
  const w=grid.width=dim(ratio),h=grid.height=dim(1/ratio)
  const ctx=grid.getContext('2d')!
  ctx.drawImage(canvas,0,0,w,h)
  const image=ctx.getImageData(0,0,w,h)
  update('Loading the depth model on this device…')
  const field=manual ? Float32Array.from({length:w*h},(_,i)=>{
    const p=image.data
    return .2126*p[i*4]+.7152*p[i*4+1]+.0722*p[i*4+2]
  }) : await predict(image,signal,update)
  signal.throwIfAborted()
  const depths=normalize(field,w,h)
  // Sample a lighter display grid. Limit steep jumps at occlusion edges, where
  // a single image contains no information about the background behind a subject.
  const cols=w/2, rows=h/2
  const gridZ=new Float32Array(cols*rows)
  const geometry=new T.PlaneGeometry(4.8*Math.min(1,ratio),4.8*Math.min(1,1/ratio),cols-1,rows-1)
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const i=2*(y*w+x)
    gridZ[y*cols+x]=(depths[i]+depths[i+1]+depths[i+w]+depths[i+w+1])/4
  }
  for(let pass=0;pass<6;pass++){
    const next=gridZ.slice()
    for(let i=0;i<gridZ.length;i++){
      for(const j of [i+1,i+cols]){
        if(j>=gridZ.length || (j===i+1 && j%cols===0))continue
        const delta=gridZ[i]-gridZ[j]
        const shift=(delta-T.MathUtils.clamp(delta,-.055,.055))*.22
        next[i]-=shift
        next[j]+=shift
      }
    }
    gridZ.set(next)
  }
  for(let i=0;i<gridZ.length;i++)geometry.attributes.position.setZ(i,(gridZ[i]-.5)*1.45)
  geometry.computeVertexNormals()
  geometry.computeBoundingBox()
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=4
  geometry.userData.texture=texture
  return geometry
}
