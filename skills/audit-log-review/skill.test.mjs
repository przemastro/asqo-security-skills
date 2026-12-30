import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('audit-log-review · example and contract',async()=>{
 const manifest=JSON.parse(read('runtime.json'))
 assert.equal(manifest.id,'audit-log-review')
 assert.deepEqual(manifest.capabilities,[])
 const out=await execute(sample)
 assert.ok(out.includes("vault · DENY 1"),out)
 assert.equal(await execute(sample),out)
})
test('audit-log-review · missing or inconsistent data',async()=>{
 for(const bad of [null,{},[],{"from":"2026-01-05","to":"2025-01-01","entries":[{"date":"2026-01-05","area":"vault","decision":"DENY"}]}])await assert.rejects(execute(bad))
})

test('unrecognized area labels are hidden',async()=>{
 const out=await execute({...sample,entries:[{...sample.entries[0],area:'aliasA'}]})
 assert.doesNotMatch(out,/aliasA/)
 assert.match(out,/Area #1/)
})
