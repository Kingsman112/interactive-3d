import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { daily, defaults, encode, decode } from '../src/design.ts'

test('A shared design restores controls and camera, even after many rotations', () => {
  const s = {...defaults(), form: 3, layers: 60, twist: 0, spacing: 24, speed: 1.7,
    auto: false, playing: false, yaw: -Math.PI * 40 - .125, phase: Math.PI * 20 + .25,
    zoom: 200, pitch: -1.5}
  assert.deepEqual(decode(encode(s)), {...s, yaw: -.125, phase: .25})
})

test('Daily design is fixed until midnight UTC and share links are date-independent', () => {
  const day = Date.UTC(2026, 2, 1)
  assert.deepEqual(daily(day), daily(day + 86399999))
  assert.notDeepEqual(daily(day), daily(day + 86400000))
  for (let d = 0; d < 365; d++) {
    const link = encode(daily(day + d * 86400000))
    assert.equal(encode(decode(link)), link)
  }
})

test('Every artwork in the gallery opens and can be shared', () => {
  const html = readFileSync('gallery.html','utf8')
  const links = [...html.matchAll(/href="\.\/(#[^"]+)"/g)]
  assert.ok(links.length >= 7)
  for (const [,hash] of links) {
    const state = decode(hash)
    assert.ok(state, hash)
    assert.ok(decode(encode(state)))
  }
})

test('Malformed or out-of-range settings cannot reach the renderer', () => {
  for (const hash of ['', '#v2', '#v1/0/1', '#constructor', '#bad',
    '#v1/0/2/61/45/11/10/0/1/100/0/0/0',
    '#v1/0/2/20/45/11/10/0/1/100/0/NaN/0',
    '#v1/0/2/20/45/11/10/0/1/0/0/0/0',
    '#v1/0/2/20/45/11/10/0/1/100/0/0/0/0']) {
    assert.equal(decode(hash), null)
  }
})

import { identity, loopPose } from '../src/design.ts'

test('3D identity links keep the material, name, color and effects',()=>{
  for(const name of ['Mia','Άννα','Zoë','Яна','X & Y / 2']){
    const s={...identity(name),colors:'abcdefaf3490'}
    const hash=encode(s)
    assert.equal(decode(hash).name,name)
    assert.equal(encode(decode(hash)),hash)
    assert.equal(decode(hash.replace('abcdefaf3490','bad')),null)
    assert.equal(decode(hash.slice(0,hash.lastIndexOf('/')+1)+'%FF'),null)
  }
  assert.equal(encode(defaults()).startsWith('#v1/'),true)
})

test('Loop starts and ends at equivalent angles with spin on and off',()=>{
  for(const auto of [true,false])for(const name of ['', 'Sky'])for(const speed of [.1,1,1.5,3]){
    const s={...defaults(),name,auto,speed}
    for(const key of ['phase','yaw']){
      const a=loopPose(s,0)[key],b=loopPose(s,1)[key]
      assert.ok(Math.abs(Math.cos(a)-Math.cos(b))<1e-10)
      assert.ok(Math.abs(Math.sin(a)-Math.sin(b))<1e-10)
    }
  }
})

import { SoftBody, cameraPath, chooseQuality } from '../src/motion.ts'
import { materials, cameras } from '../src/design.ts'

test('All studio looks and cinematic controls survive sharing and reject unsafe ranges',()=>{
  for(let material=0;material<materials.length;material++){
    const s={...defaults(),material,form:5,rig:2,camera:3,elastic:42,travel:75,gloss:123,exposure:87}
    const url=encode(s)
    assert.ok(url.startsWith('#v3/'))
    assert.deepEqual(decode(url),s)
    for(const [index,value] of [[18,'9'],[19,'5'],[20,'101'],[21,'-1'],[22,'NaN'],[23,'300'],[14,'99']]){
      const parts=url.split('/')
      parts[index]=value
      assert.equal(decode(parts.join('/')),null)
    }
  }
  assert.equal(decode('#v2/0/2/25/45/11/10/0/1/100/0/0/0/1/2/1//Forma').name,'Forma')
})

test('Camera paths move, close on the exact pose and honor the travel slider',()=>{
  for(let mode=1;mode<cameras.length;mode++){
    const a=cameraPath(mode,.2,75),b=cameraPath(mode,.2+2*Math.PI,75)
    assert.ok(a.every((v,i)=>Math.abs(v-b[i])<1e-12))
    assert.notDeepEqual(a,cameraPath(mode,2.2,75))
    assert.deepEqual(cameraPath(mode,.2,0),[0,0,1])
  }
})

test('Short taps, pressure, rapid input and tab jumps produce bounded motion that settles',()=>{
  const body=new SoftBody()
  body.push(0,0,1)
  body.release()
  body.advance(.05,false)
  assert.ok(body.positions[16]>.01)
  for(let i=0;i<480;i++){
    body.push(i%2,Math.sin(i*.1),1.3)
    body.advance(i%30?1/60:60,true)
    assert.ok(body.positions.every(n=>Number.isFinite(n) && Math.abs(n)<4))
  }
  body.release()
  for(let i=0;i<420;i++)body.advance(1/60,false)
  assert.equal(body.active,false)
  assert.ok(body.positions.every(v=>v===0))
})

test('Quality starts conservatively on mobile and honors explicit device choices',()=>{
  assert.equal(chooseQuality(0,true,16,8),1)
  assert.equal(chooseQuality(0,false,16,2),1)
  assert.equal(chooseQuality(0,false,8,8),2)
  assert.equal(chooseQuality(0,false,16,8),3)
  for(let i=1;i<=4;i++)assert.equal(chooseQuality(i,true,2,2),i)
})

import {forms,liquidFor,rocks,remix} from '../src/design.ts'

test('The liquid collection preserves Mercury and all six designs round-trip with user edits',()=>{
  const collection=['Mercury','Halo','Lotus','Drift','Knot','Ferro']
  assert.deepEqual(forms.slice(5,11),collection)
  assert.equal(liquidFor(4),undefined)
  assert.equal(liquidFor(14),undefined)
  const gallery=readFileSync('gallery.html','utf8')
  for(const [i,name] of collection.entries()){
    const slug=name.toLowerCase()
    const s=decode('#'+slug)
    assert.equal(s.form,i+5)
    assert.equal(liquidFor(s.form).name,name)
    assert.equal(s.material,6)
    assert.ok(gallery.includes('href="./#'+slug+'"'))
    assert.equal(readFileSync('public/art/'+slug+'.webp').toString('ascii',8,12),'WEBP')
    for(const material of [0,4,6,10]){
      const custom={...s,material,colors:'aabbcc778899',speed:1.2,elastic:89}
      assert.deepEqual(decode(encode(custom)),custom)
    }
    const shuffled=remix(()=>(s.form+.5)/forms.length)
    assert.equal(shuffled.form,s.form)
    assert.equal(shuffled.material,6)
  }
  assert.equal(decode('#v3/14/6/32/210/12/10/1/1/100/0/0/0/1/6/0///0/1/65/100/100/100'),null)
})

test('Liquid loops have periodic motion and preserve front-facing subjects',()=>{
  for(let form=5;form<forms.length;form++){
    const s={...defaults(),form,speed:2.3}
    const end=loopPose(s,1)
    assert.equal(end.phase-s.phase,4*Math.PI)
    const front=['Halo','Lotus','Drift','Knot'].includes(forms[form])
    assert.equal(rocks(form),front)
    assert.equal(end.yaw,front?s.yaw:s.yaw+2*Math.PI)
    assert.equal(loopPose({...s,auto:false},1).yaw,s.yaw)
  }
})

test('Showcase finishes survive sharing and work on Mercury',()=>{
  for(const [slug,material] of [['dew','Amber'],['shell','Pearl'],['fold','Marble']]){
    const state=decode('#'+slug)
    assert.equal(materials[state.material],material)
    assert.deepEqual(decode(encode(state)),state)
    const custom={...decode('#mercury'),material:state.material}
    assert.deepEqual(decode(encode(custom)),custom)
  }
})
