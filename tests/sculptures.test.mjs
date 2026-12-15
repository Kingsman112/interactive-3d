import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Vector3,Vector4} from 'three'
import {brilliant,maxPlanes,rose} from '../src/sculptures.ts'

test('The ray tracer encloses every vertex in the real gem and uses unit normals',()=>{
  const planes=Array.from({length:maxPlanes},()=>new Vector4(0,0,0,0))
  const {geo,count}=brilliant(planes)
  const n=new Vector3(),p=new Vector3()
  const {position}=geo.attributes
  assert.ok(count>32 && count<=maxPlanes)
  for(const plane of planes.slice(0,count)){
    n.set(plane.x,plane.y,plane.z)
    assert.ok(Math.abs(n.length()-1)<1e-6)
    assert.ok(plane.w>0)
    let hits=0
    for(let i=0;i<position.count;i++){
      const distance=n.dot(p.fromBufferAttribute(position,i))-plane.w
      assert.ok(distance<.00001)
      if(Math.abs(distance)<.00001)hits++
    }
    assert.ok(hits>=3)
  }
})

test('Rose petals have finite surface frames and bounded texture coordinates',()=>{
  const geo=rose()
  const {position,normal,uv}=geo.attributes
  assert.ok(position.count>10000)
  assert.equal(normal.count,position.count)
  assert.equal(uv.count,position.count)
  assert.ok(position.array.every(Number.isFinite))
  assert.ok(normal.array.every(Number.isFinite))
  assert.ok(uv.array.every(v=>v>=0 && v<=1))
  assert.ok(geo.index.array.every(i=>i<position.count))
})
