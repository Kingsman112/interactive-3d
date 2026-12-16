import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {LinearMipmapLinearFilter,RepeatWrapping,RedFormat} from 'three'
import {studioMap,grainMap} from '../src/textures.ts'

const studio=readFileSync(new URL('../src/studio.bin',import.meta.url))

test('Studio radiance covers a full seam-wrapped mip chain without GPU regeneration',()=>{
  const map=studioMap(studio)
  assert.equal(map.format,RedFormat)
  assert.equal(map.wrapS,RepeatWrapping)
  assert.equal(map.minFilter,LinearMipmapLinearFilter)
  assert.equal(map.generateMipmaps,false)
  let offset=0,width=map.image.width,height=map.image.height
  for(const mip of map.mipmaps){
    assert.equal(mip.width,width)
    assert.equal(mip.height,height)
    assert.equal(mip.data.byteOffset,studio.byteOffset+offset)
    assert.equal(mip.data.length,width*height)
    offset+=mip.data.length
    width=Math.max(width>>1,1)
    height=Math.max(height>>1,1)
  }
  assert.equal(offset,studio.length)
  assert.equal(map.mipmaps.at(-1).data.length,1)
  const peak=map.mipmaps.map(m=>Math.max(...m.data))
  assert.ok(peak[0]>peak.at(-1)+80)
  assert.throws(()=>studioMap(studio.subarray(1)),/Invalid studio/)
  map.dispose()
})

test('Grain stays fixed across sessions, repeats on all axes and minifies smoothly',()=>{
  const a=grainMap(),b=grainMap()
  assert.equal(a.format,RedFormat)
  assert.deepEqual(a.image.data,b.image.data)
  assert.equal(a.image.data.length,a.image.width*a.image.height*a.image.depth)
  assert.equal(a.generateMipmaps,true)
  assert.equal(a.minFilter,LinearMipmapLinearFilter)
  for(const axis of [a.wrapS,a.wrapT,a.wrapR])assert.equal(axis,RepeatWrapping)
  assert.ok(a.image.data.some(n=>n<32) && a.image.data.some(n=>n>224))
  a.dispose()
  b.dispose()
})
