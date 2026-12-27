/* Totodile Pocket Pal v4.14 - Habitat-only decorations during Riverside Adventures */
(()=>{'use strict';const habitat=document.getElementById('habitat');if(!habitat)return;
const style=document.createElement('style');style.id='habitatOnly414';style.textContent=`#habitat:has(#underwaterScene) #decorLayer,#habitat:has(#underwaterScene) #seasonal49Placed,#habitat:has(#underwaterScene) #season48Scenery,#habitat:has(#underwaterScene) #season48Particles,#habitat:has(#underwaterScene) #wildlife413Visitor{display:none!important}`;document.head.appendChild(style);
// Also handle browsers without :has support. Never alter saved positions or ownership.
const ids=['decorLayer','seasonal49Placed','season48Scenery','season48Particles','wildlife413Visitor'];
let last=null;
function sync(){const inGame=!!habitat.querySelector('#underwaterScene');if(last===inGame)return;last=inGame;for(const id of ids){const el=document.getElementById(id);if(!el||!habitat.contains(el))continue;if(inGame){el.dataset.habitatOnlyPreviousDisplay=el.style.display;el.style.setProperty('display','none','important')}else{if(Object.prototype.hasOwnProperty.call(el.dataset,'habitatOnlyPreviousDisplay')){el.style.display=el.dataset.habitatOnlyPreviousDisplay;delete el.dataset.habitatOnlyPreviousDisplay}else el.style.removeProperty('display')}}}
const observer=new MutationObserver(sync);observer.observe(habitat,{childList:true,subtree:true});sync();
})();
