import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {orderDesigns} from '../src/gallery.ts'

const page=readFileSync('gallery.html','utf8')
const grid=page.split('id="designs">')[1].split('</div>')[0]
const cards=[...grid.matchAll(/<a href="\.\/#(\w+)" data-release="(\d+)">[\s\S]*?<h2>([^<]+)[\s\S]*?<p><span>([^<]+)<\/span>/g)]
  .map(([,slug,release,name,material])=>({slug,release:Number(release),name:name.trim(),material}))

test('All gallery cards have sort keys and every ordering retains the original links',()=>{
  assert.equal(cards.length,grid.match(/<a /g).length)
  assert.equal(new Set(cards.map(c=>c.slug)).size,22)
  const original=structuredClone(cards)
  for(const sort of ['newest','az','za','material','featured']){
    const ordered=orderDesigns(cards,sort)
    assert.deepEqual(new Set(ordered),new Set(cards))
    assert.deepEqual(cards,original)
  }
  assert.deepEqual(orderDesigns(cards,'featured'),original)
  assert.deepEqual(orderDesigns(cards,'unknown'),original)
})

test('Newest uses release groups, while name and material follow visible labels',()=>{
  const newest=orderDesigns(cards,'newest')
  assert.deepEqual(newest.slice(0,6).map(c=>c.name),['Glacier','Jelly','Crystal','Coin','Hourglass','Ink'])
  assert.equal(newest.at(-1).name,'Afterglow')
  const names=cards.map(c=>c.name).sort()
  assert.deepEqual(orderDesigns(cards,'az').map(c=>c.name),names)
  assert.deepEqual(orderDesigns(cards,'za').map(c=>c.name),names.reverse())
  const materials=orderDesigns(cards,'material')
  assert.deepEqual(materials.map(c=>c.material),cards.map(c=>c.material).sort())
  assert.deepEqual(materials.filter(c=>c.material==='Liquid chrome').map(c=>c.name),
    ['Drift','Ferro','Halo','Knot','Lotus','Mercury'])
})
