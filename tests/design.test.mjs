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
