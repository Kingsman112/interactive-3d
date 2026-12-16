import {test} from 'node:test'
import assert from 'node:assert/strict'
import {decode,encode,forms,finishes,jellyFinishes,materials,readShare,shareHash,palette,loopPose,rigidSurface} from '../src/design.ts'
import {jellyPose} from '../src/jelly.ts'
import {SoftBody} from '../src/motion.ts'

test('Jelly links preserve the selected mould, tint and texture without changing older IDs',()=>{
  const s=decode('#jelly')
  assert.equal(forms[s.form],'Jelly')
  assert.equal(s.form,21)
  assert.equal(materials[s.material],'Jelly')
  assert.equal(s.jelly.shape,1)
  assert.deepEqual(decode('#jelly-drop'),{...s,jelly:{...s.jelly,shape:0}})
  assert.equal(decode('#jelly').jelly.shape,1)
  assert.equal(jellyFinishes.length,finishes.length)
  assert.deepEqual(palette(s),jellyFinishes[0].slice(1))
  assert.equal(rigidSurface(s),false)
  for(const shape of [0,1]){
    s.jelly={shape,height:shape?65:130,density:shape?0:100,bubbles:shape?100:0}
    s.colors='15e5ee050a51'
    assert.deepEqual(palette(s),['#15e5ee','#050a51'])
    for(const mode of ['design','gift','live'])assert.deepEqual(readShare(shareHash(s,mode,'A','B')).state,s)
  }
  const fold=decode('#fold')
  const coating={...fold,material:s.material}
  assert.ok(encode(coating).startsWith('#v3/'))
  assert.deepEqual(decode(encode(coating)),coating)
  assert.equal(rigidSurface({...s,material:materials.indexOf('Diamond')}),true)
})

test('Only a Jelly model can carry the bounded shape controls',()=>{
  const link=encode(decode('#jelly'))
  assert.ok(link.startsWith('#v6/'))
  for(const [pos,item] of [[1,'2'],[2,'64'],[2,'131'],[3,'101'],[3,'-1'],[4,'NaN'],[4,'101'],[5,'v6'],[6,'13']]){
    const parts=link.split('/')
    parts[pos]=item
    assert.equal(decode(parts.join('/')),null)
  }
  assert.equal(decode(link+'/extra'),null)
  assert.equal(decode(link.slice(0,18)),null)
})

test('Pressing flattens and spreads the gel, with damped rebound at constant volume scale',()=>{
  const body=new SoftBody()
  const {jelly}=decode('#jelly')
  for(const shape of [0,1]){
    jelly.shape=shape
    const pose=()=>jellyPose(jelly,.1,1,body.positions[16],0,.3,.5)
    const rest=pose()
    body.push(.5,0,1)
    for(let i=0;i<36;i++)body.advance(1/60,true)
    const held=pose()
    assert.ok(held.height<rest.height*.9 && held.radius>rest.radius)
    assert.ok(Math.abs(rest.height*rest.radius**2-held.height*held.radius**2)<1e-8)
    body.release()
    let high=held.height
    for(let i=0;i<360;i++){
      body.advance(1/60,false)
      high=Math.max(high,pose().height)
    }
    assert.ok(high>rest.height)
    assert.deepEqual(pose(),rest)
  }
})

test('Jelly motion repeats at the loop seam. Zero elasticity holds its shape.',()=>{
  const s=decode('#jelly')
  for(const shape of [0,1]){
    s.jelly.shape=shape
    const pose=(t,elastic)=>{
      const {phase,yaw}=loopPose(s,t)
      return jellyPose(s.jelly,phase,elastic,.3,.2,yaw,-.71)
    }
    for(const [key,x] of Object.entries(pose(0,1)))assert.ok(Math.abs(x-pose(1,1)[key])<1e-8)
    for(const [key,x] of Object.entries(pose(0,0)))assert.equal(x,pose(.413,0)[key])
    assert.notDeepEqual(pose(0,1),pose(.413,1))
  }
})
