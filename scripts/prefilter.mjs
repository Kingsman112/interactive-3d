// Run with the 1K Radiance HDR from https://polyhaven.com/a/studio_small_08
// Bake once, offline. The web client only needs a 96 KiB scalar radiance map.
import {readFileSync,writeFileSync} from 'node:fs'
import {FloatType} from 'three'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'

const bytes=readFileSync(process.argv[2])
const {width,height,data}=new HDRLoader().setDataType(FloatType)
  .parse(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength))
const source=new Float32Array(width*height)
for(let i=0;i<source.length;i++){
  const j=i*4
  // Neutralize the camera white balance. Each lighting rig supplies its own tint.
  source[i]=Math.min(20,.2126*data[j]+.7152*data[j+1]+.0722*data[j+2])
}
const pi=Math.PI
function sample(x,y,z){
  const u=(.5+Math.atan2(x,z)/(2*pi))*width-.5
  const v=Math.max(0,Math.min(height-1,Math.acos(Math.min(1,Math.max(-1,y)))*height/pi-.5))
  const ix=Math.floor(u),iy=Math.floor(v),qx=u-ix,qy=v-iy
  const a=(ix+width)%width,b=(a+1)%width
  const top=iy*width,bottom=Math.min(iy+1,height-1)*width
  return (1-qy)*((1-qx)*source[top+a]+qx*source[top+b])
    +qy*((1-qx)*source[bottom+a]+qx*source[bottom+b])
}
// Importance sample the GGX distribution with V = N. Store a normalized
// convolution per mip, using more samples for the broader lobes.
const output=[]
for(let level=0;level<=8;level++){
  const w=384>>level,h=Math.max(1,192>>level)
  const alpha=Math.min(1,.0025*2**(level*1.1))
  const taps=Math.min(4096,16*4**level)
  const kernel=[]
  let weight=0
  for(let i=0;i<taps;i++){
    const u=(i+.5)/taps,phi=i*2.399963229728653
    const z=2*(1-u)/(1-u+alpha*alpha*u)-1
    if(z<=0)break
    const r=Math.sqrt(1-z*z)
    kernel.push([Math.cos(phi)*r,Math.sin(phi)*r,z])
    weight+=z
  }
  for(let j=0;j<h;j++){
    const polar=pi*(j+.5)/h
    const sy=Math.sin(polar),cy=Math.cos(polar)
    for(let i=0;i<w;i++){
      const angle=pi*(2*(i+.5)/w-1)
      const sx=Math.sin(angle),cx=Math.cos(angle)
      let sum=0
      for(const [x,y,z] of kernel){
        const t=z*sy-y*cy
        sum+=z*sample(sx*t+cx*x,z*cy+y*sy,cx*t-sx*x)
      }
      output.push(Math.round(255*Math.log2(1+sum/weight*64)/11))
    }
  }
}
writeFileSync(new URL('../src/studio.bin',import.meta.url),Buffer.from(output))
