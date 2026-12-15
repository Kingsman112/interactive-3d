import test from 'node:test'
import assert from 'node:assert/strict'
import worker from '../counter/worker.mjs'

test('Counter accepts only Forma event categories and stores no request metadata',async()=>{
  const hits=[]
  const env={DB:{prepare:()=>({bind:(...values)=>({run:()=>hits.push(values)})})}}
  const send=(body,origin='https://kingsman112.github.io')=>worker.fetch(new Request('https://counter.test',{
    method:'POST',headers:{Origin:origin,'Content-Length':String(body.length)},body}),env)
  assert.equal((await send('studio')).status,204)
  assert.equal((await send('my name')).status,400)
  assert.equal((await send('gallery','https://invalid.test')).status,403)
  assert.deepEqual(hits,[['studio']])
})
