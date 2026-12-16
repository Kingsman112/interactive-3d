import {test} from 'node:test'
import assert from 'node:assert/strict'
import {iceShape} from '../src/ice.ts'
import {decode,encode,forms,iceDefaults,materials,palette,readShare,rigidSurface,shareHash,swatches} from '../src/design.ts'

test('Glacier has its own form, colors and material while existing links stay stable',()=>{
  const block=decode('#glacier')
  assert.deepEqual(decode('#ice'),block)
  assert.deepEqual(decode('#melting-ice'),block)
  assert.equal(block.form,22)
  assert.equal(forms[block.form],'Glacier')
  assert.equal(materials[block.material],'Melting ice')
  assert.deepEqual(block.ice,iceDefaults())
  assert.equal(swatches(block).length,10)
  assert.deepEqual(palette(block),['#f0faff','#94cfef'])
  assert.equal(decode('#diamond').name,'ICE')
  assert.equal(decode('#jelly').form,21)
  assert.match(encode(decode('#jelly')),/^#v6\//)
})

test('Saved designs, gifts and live links preserve the chosen melt stage and colors',()=>{
  const s={...decode('#glacier'),colors:'fefefebbddee',playing:false}
  for(const melt of [0,31.75,100]){
    s.ice={melt,frost:74,fractures:0}
    for(const mode of ['design','gift','live']){
      const shared=readShare(shareHash(s,mode,'B','A'))
      assert.equal(shared.mode,mode)
      assert.deepEqual(shared.state,{...s,ice:{...s.ice,melt:Math.round(melt)}})
    }
  }
  assert.deepEqual(decode('#glacier').ice,iceDefaults())
})

test('Malformed ice settings and ice settings on another form are rejected',()=>{
  const hash=encode(decode('#glacier'))
  const core=hash.slice(hash.indexOf('v3/'))
  for(const params of ['1/2','99/-1/0','0/50/101','/0/1','1.7/3/8','1/2/3/4','1000/0/10','25/NaN/50']){
    assert.equal(decode('#v7/'+params+'/'+core),null)
  }
  assert.equal(decode('#v7/1/2/3/'+encode(decode('#mercury')).slice(1)),null)
  assert.equal(decode('#v7/1/2/3/'+hash.slice(1)),null)
})

test('Melting erodes all three dimensions and leaves only water at 100%',()=>{
  let prior=iceShape(0)
  assert.deepEqual(iceShape(-5),prior)
  for(let i=1;i<=100;i++){
    const next=iceShape(i)
    for(const axis of ['x','y','z']){
      assert.ok(next[axis]<prior[axis])
      assert.equal(next[axis]===0,i===100)
    }
    assert.ok(next.rounding>prior.rounding)
    prior=next
  }
  assert.deepEqual(iceShape(101),prior)
})

test('The block and the ice coating on other shapes both resist pressure',()=>{
  const block=decode('#glacier')
  for(let material=0;material<materials.length;material++){
    assert.ok(rigidSurface({...block,material,elastic:100}))
  }
  for(const hash of ['#fold','#jelly','#mercury','#gold']){
    const s={...decode(hash),material:block.material}
    const saved=decode(encode(s))
    assert.equal(saved.material,block.material)
    assert.ok(rigidSurface(saved))
  }
})
