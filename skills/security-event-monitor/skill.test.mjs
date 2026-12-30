import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('security-event-monitor · output, authorization and date validation',async()=>{
  const result=await execute(sample)
  assert.equal(typeof result,'string')
  assert.ok(result.includes(sample.checkedAt))
  assert.equal(await execute(sample),result)
  for(const bad of [null,{},[],{...sample,own:false},{...sample,checkedAt:'2026-02-29'}])await assert.rejects(execute(bad))
})
test('Matching by trace without displaying it',async()=>{
  const trace='alias123'
  const item={...sample.alerts[0],trace}
  const out=await execute({...sample,alerts:[item,item],decisions:[{trace,decision:'DENY'},{trace,decision:'DENY'},{trace:'other',decision:'ALLOW'}]})
  assert.match(out,/Unique alerts 1/)
  assert.equal(out.match(/DENY/g).length,1)
  assert.doesNotMatch(out,/alias123|ALLOW/)
})
test('No matching trace and incomplete data',async()=>{
  assert.match(await execute({...sample,decisions:[]}),/no matching trace/)
  assert.match(await execute({...sample,status:'error'}),/No assessment/)
  assert.match(await execute({...sample,status:'partial'}),/Partial results/)
  assert.match(await execute({...sample,alerts:[]}),/No alerts/)
})
