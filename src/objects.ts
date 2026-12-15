import * as T from 'three'
import { FontLoader, type FontData } from 'three/addons/loaders/FontLoader.js'
import outline from './outline.json'

const font = new FontLoader().parse(outline as unknown as FontData)
export function supportsName(text:string){
  return Array.from(text).every(c=>Object.hasOwn(outline.glyphs,c))
}

export function lettering(text:string){
  const paths=font.generateShapes(text,1)
  const g=new T.ExtrudeGeometry(paths,{depth:.22, bevelSize:.013, bevelThickness:.019, bevelSegments:4,curveSegments:9})
  g.center()
  const size=g.boundingBox!.getSize(new T.Vector3())
  const scale=Math.min(2.5/size.y,4.6/size.x)
  g.scale(scale,scale,scale)
  g.computeBoundingBox()
  return g
}

// Convert luminance to real mesh depth. Discard the original image after sampling.
export async function relief(file:File){
  if(file.size>24*1024*1024 || !/^image\/(png|jpeg|webp|avif)$/.test(file.type))
    throw Error('Choose a JPG, PNG, AVIF or WebP under 24 MB.')
  const bitmap=await createImageBitmap(file)
  const canvas=document.createElement('canvas')
  const ratio=bitmap.width/bitmap.height
  const w=canvas.width=Math.max(2,Math.round(240*Math.min(1,ratio)))
  const h=canvas.height=Math.max(2,Math.round(240*Math.min(1,1/ratio)))
  const ctx=canvas.getContext('2d')!
  try{
    ctx.fillStyle='#171621'
    ctx.fillRect(0,0,w,h)
    ctx.drawImage(bitmap,0,0,w,h)
  }finally{bitmap.close()}
  const pixels=ctx.getImageData(0,0,w,h).data
  const scale=4/Math.max(w,h)
  const geometry=new T.PlaneGeometry(w*scale,h*scale,w-1,h-1)
  const colors=new Float32Array(w*h*3)
  const color=new T.Color()
  for(let i=0;i<w*h;i++){
    const j=i*4
    const r=pixels[j]/255,g=pixels[j+1]/255,b=pixels[j+2]/255
    geometry.attributes.position.setZ(i,(.2126*r+.7152*g+.0722*b-.5)*.64)
    color.setRGB(r,g,b,T.SRGBColorSpace).toArray(colors,i*3)
  }
  geometry.setAttribute('tint',new T.BufferAttribute(colors,3))
  geometry.computeVertexNormals()
  geometry.computeBoundingBox()
  return geometry
}

export function particles(){
  // Fixed seed keeps shared designs and repeated exports visually consistent.
  let seed=984
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
  const points=[]
  for(let i=0;i<4900;i++){
    const r=Math.sqrt(random())*7.5+.15
    const a=(i%4)*Math.PI/2+r*.89+Math.pow(random(),3)*2
    points.push(r*Math.cos(a),r*Math.sin(a),(random()-.5)*.83)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
  const material=new T.ShaderMaterial({
    uniforms:{beat:{value:0},scale:{value:1},color:{value:new T.Color()},phase:{value:0},sky:{value:0}},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float beat,phase,scale,sky;
      varying float strength;
      void main(){
        float seed=fract(sin(float(gl_VertexID)*63.5)*43758.55);
        vec3 p=position;
        if(sky==1.) p=vec3(fract(position.xy*31.7)*15.-7.5,position.z);
        p.z+=.21*sin(phase+position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        strength=(.35+.65*seed)*(.69+.3*sin(phase*2.+seed*50.));
        gl_PointSize=scale*(1.5+pow(seed,8.)*5.+beat*2.);
      }`,
    fragmentShader:`
      varying float strength;
      uniform vec3 color;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(mix(color,vec3(1.),.44),max(0.,1.-d)*strength);
      }`
  })
  const stars=new T.Points(geometry,material)
  stars.position.z=-21
  stars.frustumCulled=false
  return stars
}
