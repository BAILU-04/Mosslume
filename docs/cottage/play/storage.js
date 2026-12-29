// Persist only the validated manual checkpoint, never the automatic animation.
function checkpoint(data){
  if(!data || data.version!==1 || !Number.isInteger(data.build) || data.build<0 || data.build>65) return null
  const {cut, mined, opened, build, inside}=data
  if(![cut,mined,opened,inside].every(v=>typeof v==='boolean'))return null
  if((!cut&&!mined) || (opened&&!(cut&&mined)) || (build&&!opened) || (inside&&build!==65))return null
  return Object.freeze({version:1,cut,mined,opened,build,inside})
}
const caseTools={
 async saveCottage(data){
   const value=checkpoint(data)
   if(!value)throw new RangeError('Invalid island checkpoint')
   const text=JSON.stringify(value)
   if(bridge)bridge.postMessage({save:text})
   else localStorage.setItem('first-cottage',text)
   return value
 },
 async loadCottage(){
   return checkpoint(bridge?window.previousCottage:JSON.parse(localStorage.getItem('first-cottage')))
 }
}
