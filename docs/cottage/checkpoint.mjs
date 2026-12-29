import {createStore,get,set} from 'idb-keyval'

// Persist completed actions only. Timers, worker jobs and player inputs are rebuilt by the scene.
const slot='first-cottage'
let store
function localStore(){
  return store ??= createStore('mosslume-portfolio','checkpoints')
}
export function checkpoint(data){
  if(!data || data.version!==1 || !Number.isInteger(data.build) || data.build<0 || data.build>65) return null
  const {cut, mined, opened, build, inside}=data
  if(![cut,mined,opened,inside].every(v=>typeof v==='boolean'))return null
  if((!cut&&!mined) || (opened&&!(cut&&mined)) || (build&&!opened) || (inside&&build!==65))return null
  return Object.freeze({version:1,cut,mined,opened,build,inside})
}
export async function saveCottage(data){
  const value=checkpoint(data)
  if(!value)throw new RangeError('Invalid island checkpoint')
  await set(slot,value,localStore())
  return value
}
export async function loadCottage(){
  return checkpoint(await get(slot,localStore()))
}
