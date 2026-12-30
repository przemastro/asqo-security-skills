import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('device-baseline · example and contract',async()=>{
 const manifest=JSON.parse(read('runtime.json'))
 assert.equal(manifest.id,'device-baseline')
 assert.deepEqual(manifest.capabilities,[])
 const out=await execute(sample)
 assert.ok(out.includes("USB · off → on"),out)
 assert.equal(await execute(sample),out)
})
test('device-baseline · missing or inconsistent data',async()=>{
 for(const bad of [null,{},[],{"approved":false,"settings":[{"name":"USB","before":"off","after":"on"}]}])await assert.rejects(execute(bad))
})

test('custom device labels and values stay private',async()=>{
 const out=await execute({approved:true,settings:[{name:'aliasA',before:'aliasB',after:'aliasC'}]})
 assert.doesNotMatch(out,/aliasA|aliasB|aliasC/)
 assert.match(out,/changed · review/)
})
