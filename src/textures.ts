import * as T from 'three'

// GGX convolutions baked by scripts/prefilter.mjs. Mip 0 is a narrow
// reflection, mip 8 is the broadest. Reuse one buffer for the whole chain.
export function studioMap(bytes:Uint8Array){
  const mips=[]
  let offset=0
  for(let level=0;level<=8;level++){
    const width=384>>level,height=Math.max(1,192>>level)
    const next=offset+width*height
    mips.push({width,height,data:bytes.subarray(offset,next)})
    offset=next
  }
  if(offset!==bytes.length)throw Error('Invalid studio lighting data')
  const first=mips[0]
  const texture=new T.DataTexture(first.data,first.width,first.height,T.RedFormat)
  texture.mipmaps=mips
  texture.wrapS=T.RepeatWrapping
  texture.minFilter=T.LinearMipmapLinearFilter
  texture.magFilter=T.LinearFilter
  texture.needsUpdate=true
  return texture
}

// Seamless object-space grain. Hardware trilinear filtering keeps fine
// detail from sparkling as a sculpture moves or shrinks on screen.
export function grainMap(){
  const size=64
  const bytes=new Uint8Array(size**3)
  let seed=87437
  for(let i=0;i<bytes.length;i++){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    bytes[i]=seed>>>24
  }
  const texture=new T.Data3DTexture(bytes,size,size,size)
  texture.format=T.RedFormat
  texture.wrapS=texture.wrapT=texture.wrapR=T.RepeatWrapping
  texture.minFilter=T.LinearMipmapLinearFilter
  texture.magFilter=T.LinearFilter
  texture.generateMipmaps=true
  texture.needsUpdate=true
  return texture
}
