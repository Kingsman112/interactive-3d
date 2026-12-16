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
    for(const [index,value] of [[18,'9'],[19,'7'],[20,'101'],[21,'-1'],[22,'NaN'],[23,'300'],[14,'99']]){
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

import {forms,liquidFor,rocks,remix,collection as picker,adjacent,opening} from '../src/design.ts'

test('The liquid collection preserves Mercury and all six designs round-trip with user edits',()=>{
  const collection=['Mercury','Halo','Lotus','Drift','Knot','Ferro']
  assert.deepEqual(forms.slice(5,11),collection)
  assert.equal(liquidFor(4),undefined)
  assert.equal(liquidFor(forms.length),undefined)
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
    const shuffled=remix(()=>(picker.indexOf(s.form)+.5)/picker.length)
    assert.equal(shuffled.form,s.form)
    assert.equal(shuffled.material,6)
  }
  assert.equal(decode('#v3/'+forms.length+'/6/32/210/12/10/1/1/100/0/0/0/1/6/0///0/1/65/100/100/100'),null)
})

test('Liquid loops have periodic motion and preserve front-facing subjects',()=>{
  for(let form=5;form<forms.length;form++){
    const s={...defaults(),form,speed:2.3}
    const end=loopPose(s,1)
    assert.equal(end.phase-s.phase,4*Math.PI)
    const front=['Halo','Lotus','Drift','Knot','Rose','Crystal','Coin','Ink','Hourglass'].includes(forms[form])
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

import {foldDefaults,foldRanges,inscribed} from '../src/design.ts'

test('Fold keeps a separate two-line inscription, finishes, placement and stone in shared designs',()=>{
  const s=decode('#fold')
  assert.equal(encode(s).startsWith('#v3/'),true)
  Object.assign(s.fold,{inscription:'Zoë & Яна / 東京',caption:'03 · 2026 #1 💛',font:2,metal:5,relief:2,
    ornament:2,size:71,elevation:-13,tracking:8,depth:93,repeat:1,veins:39,curl:117,edge:7,
    stone:'#172a32',vein:'#fbce89',enamel:'#156e54'})
  const hash=encode(s)
  assert.ok(hash.startsWith('#v4/'))
  assert.deepEqual(decode(hash),s)
  assert.equal(s.name,'')
  assert.equal(inscribed(s),true)
  assert.deepEqual(decode('#fold').fold,foldDefaults())
  assert.equal(encode({...s,form:5}),encode({...s,form:5,fold:foldDefaults()}))
  assert.deepEqual(decode(encode({...s,name:'ABC'})).fold,foldDefaults())
})

test('Fold validates both lines, colors, form, control ranges and URL structure',()=>{
  const s=decode('#fold')
  s.fold.inscription='Fold'
  const hash=encode(s)
  const edit=(index,value)=>{
    const a=hash.split('/')
    a[index]=value
    return decode(a.join('/'))
  }
  for(const [i,v] of [[1,'5'],[17,'Nova'],[24,'%FF'],[24,'a'.repeat(25)],[25,'%00'],[24,'%0A'],
    [25,'%E2%80%AE'],[26,'orange'],[27,'fff'],[28,'ffffff1'],[29,'1.5'],[30,'']]){
    assert.equal(edit(i,v),null)
  }
  assert.equal(decode(hash+'/0'),null)
  assert.equal(decode(hash.slice(0,hash.lastIndexOf('/'))),null)
  for(const [i,[min,max]] of Object.values(foldRanges).entries()){
    assert.equal(edit(i+29,min-1),null)
    assert.equal(edit(i+29,max+1),null)
    assert.ok(edit(i+29,min) && edit(i+29,max))
  }
})

test('Fold engraving stays front-facing in loops unless four sides are selected',()=>{
  const s=decode('#fold')
  s.fold.inscription='Ana'
  assert.equal(loopPose(s,.5).yaw,s.yaw)
  assert.equal(loopPose(s,1).phase,s.phase+2*Math.PI)
  s.fold.repeat=1
  assert.equal(loopPose(s,.5).yaw,s.yaw+Math.PI)
  s.auto=false
  assert.equal(loopPose(s,.5).yaw,s.yaw)
  s.fold.inscription=''
  assert.equal(inscribed(s),false)
  s.fold.caption='2026'
  assert.equal(inscribed(s),true)
})

test('Stone-only settings round-trip, including maximum length Unicode lines',()=>{
  const s=decode('#fold')
  Object.assign(s.fold,{stone:'#011152',curl:0,veins:15})
  assert.deepEqual(decode(encode(s)),s)
  s.fold.inscription=s.fold.caption='語'.repeat(24)
  assert.deepEqual(decode(encode(s)),s)
})

test('The picker opens on Jelly, wraps in both directions and only offers one stack',()=>{
  assert.deepEqual(opening(),decode('#jelly'))
  assert.deepEqual(picker.map(id=>forms[id]),['Jelly','Glacier','Fold','Crown','Mercury','Dew','Crystal','Rose','Coin','Hourglass',
    'Ember','Shell','Drift','Ferro','Lotus','Halo','Knot','Ink','Helix'])
  assert.deepEqual(picker.filter(id=>!liquidFor(id)),[0])
  let id=opening().form
  for(const [i,form] of picker.entries()){
    assert.equal(id,form)
    assert.equal(adjacent(adjacent(id,-1),1),id)
    assert.equal(remix(()=>(i+.5)/picker.length).form,id)
    id=adjacent(id,1)
  }
  assert.equal(id,opening().form)
  for(let day=0;day<365;day++)assert.ok(picker.includes(daily(day*86400000).form))
})

test('Archived tile URLs and old engraving IDs are stable',()=>{
  for(const [i,slug] of ['afterglow','riptide','parade','equinox','canopy'].entries()){
    const state=decode('#'+slug)
    assert.equal(state.form,i)
    assert.deepEqual(decode(encode(state)),state)
    if(i){
      assert.ok(!picker.includes(i))
      assert.equal(adjacent(i,1),opening().form)
      assert.equal(adjacent(i,-1),0)
    }
  }
  const old=decode('#v4/13/4/32/210/12/10/1/1/118/-0.16/0.18/1.6032/1/13/0///0/1/65/100/100/100/Aurora/MMXXVI/171822/d6a655/225cad/0/0/0/1/92/0/3/60/0/100/100/5')
  assert.equal(old.form,decode('#fold').form)
  assert.equal(old.fold.inscription,'Aurora')
  assert.equal(materials[old.material],'Marble')
})

test('Gallery mirrors the picker and includes one example for each new finish',()=>{
  const html=readFileSync('gallery.html','utf8')
  const links=Array.from(html.matchAll(/href="\.\/#(\w+)"/g),m=>m[1])
  const designs=links.filter(slug=>slug!=='daily').map(slug=>decode('#'+slug))
  assert.equal(links[1],'jelly')
  assert.deepEqual(designs.filter(s=>!s.name).map(s=>s.form),picker)
  for(const [slug,finish] of [['crown','Sapphire'],['rose','Velvet'],['ember','Magma'],['jelly','Jelly'],['glacier','Melting ice']]){
    const s=decode('#'+slug)
    assert.equal(materials[s.material],finish)
    assert.equal(forms[s.form].toLowerCase(),slug)
    assert.deepEqual(decode(encode(s)),s)
    const custom={...opening(),material:s.material}
    assert.deepEqual(decode(encode(custom)),custom)
    assert.equal(readFileSync('public/art/'+slug+'.webp').toString('ascii',8,12),'WEBP')
  }
})

import {rigidSurface} from '../src/design.ts'

test('Crown stays rigid under every coating, including high-elasticity saved links',()=>{
  const crown=decode('#crown')
  for(let material=0;material<materials.length;material++){
    const restored=decode(encode({...crown,material,elastic:100}))
    assert.equal(rigidSurface(restored),true,materials[material])
    assert.equal(restored.elastic,100)
  }
  assert.equal(rigidSurface({...crown,name:'Mia',material:6}),false)
})

test('Hard surfaces resist pressure while marble Fold, liquid chrome and velvet stay soft',()=>{
  const fold=decode('#fold')
  fold.fold.inscription='Ava'
  for(const name of ['Melting ice','Diamond','Sapphire','Glass','Porcelain','Titanium','Gold','Rose gold','Chrome']){
    const material=materials.indexOf(name)
    assert.equal(rigidSurface({...fold,material}),true,name)
    assert.equal(rigidSurface({...decode('#mercury'),material}),true,name)
  }
  assert.equal(rigidSurface(decode('#diamond')),true)
  for(const state of [fold,decode(encode(fold)),decode('#mercury'),decode('#rose'),decode('#ember')]){
    assert.equal(rigidSurface(state),false)
    assert.equal(state.elastic,100)
  }
})
