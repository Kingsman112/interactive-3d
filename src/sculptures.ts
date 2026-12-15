import * as T from 'three'
import {ConvexGeometry} from 'three/addons/geometries/ConvexGeometry.js'

// Build the table, star facets, narrow girdle and pavilion in stone coordinates.
// Feed the exact same face planes to the internal reflection pass.
export const maxPlanes=96
export function brilliant(planes:T.Vector4[]){
  const points=[new T.Vector3(0,-1.55,0)]
  function ring(n:number,r:number,h:number,rotation=0){
    for(let i=0;i<n;i++){
      const a=(i+rotation)*2*Math.PI/n
      points.push(new T.Vector3(r*Math.cos(a),h,r*Math.sin(a)))
    }
  }
  ring(8,1.04,.98)
  ring(8,1.61,.755,.5)
  ring(16,2.04,.29)
  ring(16,2.04,.18)
  ring(8,1.25,-.57,.5)
  const geo=new ConvexGeometry(points)
  const {position,normal}=geo.attributes
  const n=new T.Vector3(),p=new T.Vector3()
  let count=0
  for(let i=0;i<position.count;i+=3){
    n.fromBufferAttribute(normal,i)
    const distance=n.dot(p.fromBufferAttribute(position,i))
    const plane=new T.Vector4(n.x,n.y,n.z,distance)
    if(!planes.some(v=>Math.abs(v.x-n.x)+Math.abs(v.y-n.y)+Math.abs(v.z-n.z)<.0001)){
      if(count>=planes.length)throw Error('Too many planes in the brilliant cut')
      planes[count++].copy(plane)
    }
  }
  return {geo,count}
}

// Each whorl grows out of the same receptacle. Sweep the petal around the
// axis as it rises, tuck one edge under its neighbor and roll the tip back.
export function rose(){
  const vertices:number[]=[],uv:number[]=[],indices:number[]=[]
  const rows=22,cols=30
  const rings=[3,4,5,5,6,7,8]
  for(const [k,count] of rings.entries()){
    const age=k/(rings.length-1)
    for(let j=0;j<count;j++){
      const start=vertices.length/3
      const angle=j*2*Math.PI/count+k*2.39996
      const seed=angle*7.3+k
      const end=.17+age*1.84+.065*age*Math.sin(seed)
      for(let y=0;y<=rows;y++){
        for(let x=0;x<=cols;x++){
          const theta=Math.PI*(x/cols-.5)
          const u=Math.sin(theta)
          const wing=1-Math.cos(theta)
          const t=y/rows*(1-.32*wing)
          const lip=Math.pow(t,7)
          const width=(1.98-.44*age)*Math.PI/count
          const a=angle+u*width*(.58+.42*Math.sin(t*1.76))+(.33+.64*(1-age))*(1.-t)
          const rim=.09*Math.sin(3*u+seed)+.032*Math.sin(7*u+2*seed)
          const radius=end*(.03+.63*t+.34*t*t*t)
            + (.095+.14*age)*t*u+(.025+.157*age)*lip*(.6+.4*Math.cos(4*u+seed))
            +.026*t*t*Math.sin(5*u+seed)
          const tip=1.12-.86*age*age-.23*u*u+rim-.12*u
          const z=-1.09+.16*age+Math.sin(t*(1.33+.42*age))*(tip+1.09-.16*age)
            -lip*(.03+.14*age)*(1+.32*Math.sin(5*u+seed))+.08*t*Math.cos(seed)
          vertices.push(radius*Math.cos(a),radius*Math.sin(a),z)
          uv.push(x/cols,t)
          if(y>0 && x>0){
            const i=start+y*(cols+1)+x
            indices.push(i-cols-2,i-1,i,i-cols-2,i,i-cols-1)
          }
        }
      }
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}
