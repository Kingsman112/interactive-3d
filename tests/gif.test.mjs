import {test} from 'node:test'
import assert from 'node:assert/strict'
import {encodeLoop} from '../src/encode.ts'

// Feed two pixels to the real encoder without a browser or WebGL context.
function scene(t){
  const poses=[],levels=[],progress=[]
  const ctx={
    drawImage(){},
    getImageData(_x,_y,w,h){
      const data=new Uint8ClampedArray(w*h*4)
      for(let i=0;i<data.length;i+=8)data.set([0,0,0,255,255,255,255,255],i)
      return {data}
    }
  }
  globalThis.document={createElement:()=>({getContext:()=>ctx})}
  t.after(()=>{delete globalThis.document})
  t.mock.method(globalThis,'setTimeout',fn=>queueMicrotask(fn))
  const controller=new AbortController()
  const settings={
    kind:'gif',width:2,height:1,seconds:5,signal:controller.signal,
    volume(t){levels.push(t);return t},
    frame(t,volume){assert.equal(volume,t);poses.push(t)},
    update(value){progress.push(value)}
  }
  return {poses,levels,progress,settings,controller}
}

for(const fps of [50,25]){
  test('GIF exports at '+fps+' fps have uniform delays and no duplicate endpoint',async t=>{
    const {settings,poses,levels,progress}=scene(t)
    if(fps===25)settings.gifFps=25 // Leave the default unset for the 50 fps case.
    for(const seconds of [5,10,15]){
      poses.length=levels.length=progress.length=0
      const blob=await encodeLoop({...settings,seconds})
      const bytes=Buffer.from(await blob.arrayBuffer())
      assert.equal(blob.type,'image/gif')
      assert.equal(bytes.toString('ascii',0,6),'GIF89a')
      assert.equal(bytes.at(-1),0x3b)
      assert.ok(bytes.includes(Buffer.from('NETSCAPE2.0\x03\x01\x00\x00')))
      const count=seconds*fps
      const expected=Array.from({length:count},(_,i)=>i/count)
      assert.deepEqual(levels,expected)
      assert.deepEqual(poses.slice(-count),expected)
      assert.equal(progress.at(-1),100)
      // Read actual Graphic Control Extensions (delay is in centiseconds).
      const marker=Buffer.from([0x21,0xf9,0x04])
      let frames=0
      for(let pos=bytes.indexOf(marker);pos>=0;pos=bytes.indexOf(marker,pos+8)){
        assert.equal(bytes.readUInt16LE(pos+4),100/fps)
        assert.equal((bytes[pos+3]>>2)&7,1) // Retain the previous frame.
        assert.equal(bytes[pos+3]&1,frames===0?0:1)
        frames++
      }
      assert.equal(frames,count)
    }
  })
}

test('Cancelling a GIF render stops before the next frame',async t=>{
  const {settings,controller}=scene(t)
  let frames=0
  await assert.rejects(encodeLoop({...settings,update(){frames++;controller.abort()}}),{name:'AbortError'})
  assert.equal(frames,1)
})
