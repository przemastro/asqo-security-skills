import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('threat-intelligence · output, authorization and date validation',async()=>{
  const result=await execute(sample)
  assert.equal(typeof result,'string')
  assert.ok(result.includes(sample.checkedAt))
  assert.equal(await execute(sample),result)
  for(const bad of [null,{},[],{...sample,own:false},{...sample,checkedAt:'2026-02-29'}])await assert.rejects(execute(bad))
})
test('Product scope, normalization and duplicate handling',async()=>{
  const [a]=sample.advisories
  const out=await execute({...sample,advisories:[...sample.advisories,{...a,source:'cert.pl',product:'demo  editor',severity:'critical'}]})
  assert.match(out,/severity critical/)
  assert.match(out,/https:\/\/cert.pl\//)
  assert.doesNotMatch(out,/Other Product|D-01/)
  assert.equal(out.match(/Demo Editor/g).length,1)
})
test('Missing data, unknown severity and malformed domain',async()=>{
  assert.match(await execute({...sample,status:'error'}),/unavailable/)
  assert.match(await execute({...sample,status:'partial'}),/Partial results/)
  const [a]=sample.advisories
  await assert.rejects(execute({...sample,advisories:[{...a,source:'example.org/secret'}]}))
  assert.match(await execute({...sample,advisories:[{...a,severity:'unknown'}]}),/unknown/)
})
