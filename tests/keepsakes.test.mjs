import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {decode,encode,forms,shareHash,readShare,rigidSurface,settings,gemstones,inscribed,facingFront} from '../src/design.ts'
import {pack,unpack} from '../src/signature.ts'

test('A sketch preserves separate strokes and both edges of the drawing pad',()=>{
  const strokes=[[[0,0],[511,255],[230,120]],[[478,0]],[[319,205],[92,127]]]
  const path=pack(strokes)
  assert.ok(/^[A-Za-z0-9._-]+$/.test(path))
  assert.deepEqual(unpack(path),strokes)
  assert.deepEqual(unpack(pack([])),[])
})
test('Personalized stone, signature and hidden engraving survive sharing and presets',()=>{
  const s=decode('#fold')
  const signature=pack([Array.from({length:365},(_,i)=>[i,i%245])])
  for(const gem of gemstones.keys())for(const setting of settings.keys()){
    Object.assign(s.fold,{gem,setting,pattern:9999,gold:100,signature,back:'東京 / Forever',repeat:1,
      inscription:'語'.repeat(24),caption:'語'.repeat(24)})
    const hash=encode(s)
    assert.ok(hash.startsWith('#v5/'))
    assert.deepEqual(decode(hash),s)
    const gift=shareHash(s,'gift','Zoë / 春','A + B')
    assert.deepEqual(readShare(gift),{state:s,mode:'gift',to:'Zoë / 春',from:'A + B'})
    assert.deepEqual(readShare(shareHash(s,'live')).state,s)
  }
  assert.equal(encode({...s,form:5}),encode({...decode('#fold'),form:5}))
  assert.ok(!encode({...s,name:'Mike'}).includes(signature))
  assert.ok(!encode({...s,form:forms.indexOf('Coin'),label:'R'}).includes(signature))
})
test('Face-only details face the viewer, and default Fold and previous links use the old formats',()=>{
  for(const change of [{back:'Surprise'},{signature:'AAA'},{gem:2}]){
    const s=decode('#fold')
    Object.assign(s.fold,change)
    assert.ok(inscribed(s) && facingFront(s))
    assert.deepEqual(decode(encode(s)),s)
  }
  const s=decode('#fold')
  assert.ok(encode(s).startsWith('#v3/'))
  s.fold.inscription='Older design'
  assert.ok(encode(s).startsWith('#v4/'))
})
test('Malformed gift and design fields cannot create nested wrappers or invalid paths',()=>{
  const s=decode('#fold')
  s.fold.pattern=34
  const hash=encode(s)
  for(const [i,v] of [[1,'10000'],[2,'101'],[3,'5'],[4,'3'],[5,'#'],[5,'xx'],[5,'.'],[5,'AA.AAA'],[5,'AAA'.repeat(367)],[6,'%F0'],[6,'%0A'],[7,'wrong'],[8,'wrong'],[9,'v5']]){
    const a=hash.split('/');a[i]=v
    assert.equal(decode(a.join('/')),null)
  }
  for(const h of ['#gift/','#gift/%FF//fold','#gift/%0D/Hi/fold','#live/live/fold','#gift/a/b/gift/a/b/fold']){
    assert.equal(readShare(h).state,null)
  }
})
test('New pieces have independent text and physical constraints',()=>{
  for(const name of ['Crystal','Coin','Ink','Hourglass']){
    const s=decode('#'+name.toLowerCase())
    assert.equal(forms[s.form],name)
    s.label='Anne & Zoë'
    if(name==='Coin')s.date='18 / 09 / 26'
    assert.deepEqual(decode(encode(s)),s)
    assert.equal(rigidSurface(s),name!=='Ink')
    assert.equal(readFileSync('public/art/'+name.toLowerCase()+'.webp').toString('ascii',8,12),'WEBP')
  }
})

import {placeXR} from '../src/room.ts'
import {Scene,Group,Matrix4,Vector3} from 'three'

test('AR accepts horizontal hits, places, rescales, moves and releases the session',async()=>{
  const session=new EventTarget()
  let cancelled=false,ended=false,ticks=0,draw
  session.requestReferenceSpace=async()=>({})
  session.requestHitTestSource=async()=>({cancel(){cancelled=true}})
  const xr={enabled:false,setReferenceSpaceType(){},setSession:async()=>{},
    getReferenceSpace:()=>({}),getCamera:()=>({position:new Vector3(0,1,0)})}
  const renderer={xr,setAnimationLoop:cb=>{draw=cb}}
  const scene=new Scene(),objects=new Group()
  scene.add(objects)
  const inputs={'output':{},'#room-size':{valueAsNumber:100},'#room-turn':{valueAsNumber:0},'#reposition':{}}
  const panel={querySelector:key=>inputs[key]}
  await placeXR(renderer,scene,objects,session,panel,()=>ticks++,()=>{ended=true})
  const root=objects.parent
  assert.equal(root.visible,false)
  const hit=new Matrix4().makeRotationX(Math.PI/2)
  const frame={getHitTestResults:()=>[{getPose:()=>({transform:{matrix:hit.elements}})}]}
  draw(0,frame)
  session.dispatchEvent(new Event('select'))
  assert.equal(root.visible,false)
  hit.makeTranslation(.4,.15,-.82)
  draw(32,frame)
  session.dispatchEvent(new Event('select'))
  assert.equal(root.visible,true)
  assert.deepEqual(root.position.toArray(),[.4,.15,-.82])
  inputs['#room-size'].valueAsNumber=125
  draw(48,frame)
  assert.ok(Math.abs(root.scale.x-.055)<1e-6)
  inputs['#reposition'].onclick()
  assert.equal(root.visible,false)
  session.dispatchEvent(new Event('end'))
  assert.ok(ended && cancelled && !xr.enabled)
  assert.equal(ticks,3)
  assert.equal(draw,null)
  assert.deepEqual(scene.children,[objects])
  assert.deepEqual(objects.position.toArray(),[0,0,0])
})
