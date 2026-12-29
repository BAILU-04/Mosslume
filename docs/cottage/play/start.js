const bridge = window.webkit?.messageHandlers?.mosslume
const launch = document.querySelector('#loadGame')
if (bridge) {
  launch.hidden=false
  launch.onclick=()=>bridge.postMessage('choose')
}
createIslandGame(document.querySelector('.island-game'),()=>{})
