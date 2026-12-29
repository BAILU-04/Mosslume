import 'fake-indexeddb/auto'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {checkpoint,saveCottage,loadCottage} from './checkpoint.mjs'
const site={version:1,cut:true,mined:true,opened:true,build:36,inside:false}
test('untrusted or incompatible fields never create a finished house', async()=>{
  for (const patch of [{version:2},{build:-1},{build:66},{build:1.5},{build:'65'},{mined:false},{opened:false},{inside:true}]) {
    assert.equal(checkpoint({...site,...patch}),null)
  }
  assert.equal(checkpoint(undefined),null)
  assert.deepEqual(checkpoint({...site,job:'work',actor:{}}),site)
})
test('either resource may be cleared first',()=>{
  for (const mined of [true,false])assert.ok(checkpoint({...site,cut:!mined,mined,build:0,opened:false}))
})
test('restore a paused job without live worker data, and keep the last completed action',async()=>{
  assert.equal(await loadCottage(),null)
  await saveCottage({...site,clock:123,held:true})
  await assert.rejects(saveCottage({...site,build:Infinity}))
  assert.deepEqual(await loadCottage(),site)
  const finished={...site,build:65,inside:true}
  await Promise.all([saveCottage({...site,build:42}),saveCottage(finished)])
  assert.deepEqual(await loadCottage(),finished)
})
