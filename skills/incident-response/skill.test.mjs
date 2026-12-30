import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('incident-response · output, authorization and date validation',async()=>{
  const result=await execute(sample)
  assert.equal(typeof result,'string')
  assert.ok(result.includes(sample.checkedAt))
  assert.equal(await execute(sample),result)
  for(const bad of [null,{},[],{...sample,own:false},{...sample,checkedAt:'2026-02-29'}])await assert.rejects(execute(bad))
})
test('Prioritization, grouping and proposals without execution',async()=>{
  const device={id:'alias123',kind:'device',severity:'critical'}
  const out=await execute({...sample,alerts:[...sample.alerts,device,device]})
  assert.match(out,/Plan for approval/)
  assert.match(out,/Unique alerts 2/)
  assert.ok(out.indexOf('device')<out.indexOf('account'))
  assert.doesNotMatch(out,/alias123/)
})
test('No plan without data and no processing for unknown event kinds',async()=>{
  assert.doesNotMatch(await execute({...sample,status:'error'}),/Plan for approval/)
  assert.doesNotMatch(await execute({...sample,alerts:[]}),/Plan for approval/)
  await assert.rejects(execute({...sample,alerts:[{id:'a',kind:'bad',severity:'medium'}]}))
})
