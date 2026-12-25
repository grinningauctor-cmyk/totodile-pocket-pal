/* Totodile Pocket Pal v3.5.1: Games and Habitat layout repair */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const habitat=$('habitatPanel'),games=$('gamesPanel'),friend=$('friendshipPanel'),clock=$('timePanel'),adventures=$('adventurePanel');
if(!habitat||!games)return;
// Keep friendship and the Riverside Clock together, in the Habitat tab.
if(friend)habitat.appendChild(friend);
if(clock){if(friend&&friend.parentElement===habitat)friend.after(clock);else habitat.appendChild(clock)}
// Riverside Adventures (including save tools) is visible only on Games.
if(adventures)games.appendChild(adventures);
const css=document.createElement('style');css.id='v351-target-fix';css.textContent=`
/* Target buttons are children of #habitat, NOT #adventurePanel. */
#habitat .adventureTarget{position:absolute!important;display:flex!important;align-items:center;justify-content:center;width:58px;height:58px;z-index:12;background:#ffdf7b;border:3px solid #fff;border-radius:50%;font-size:27px;box-shadow:0 3px 5px #0005;cursor:pointer;touch-action:manipulation;transition:left .24s ease-out,top .24s ease-out}
#habitat .adventureTarget:focus-visible{outline:4px solid #173d63;outline-offset:2px}
#habitatPanel #friendshipPanel,#habitatPanel #timePanel,#gamesPanel #adventurePanel{margin-top:14px;margin-bottom:0}
`;document.head.appendChild(css);
// When changing tabs, hide stray game targets from the other sections without
// interrupting a running game. Reopening Games makes them visible again.
function syncTargets(){const onGames=!games.classList.contains('hidden');document.querySelectorAll('#habitat .adventureTarget').forEach(el=>{el.style.visibility=onGames?'visible':'hidden';el.style.pointerEvents=onGames?'auto':'none'})}
const observer=new MutationObserver(syncTargets);observer.observe(games,{attributes:true,attributeFilter:['class']});
const targetObserver=new MutationObserver(syncTargets);targetObserver.observe($('habitat'),{childList:true});
syncTargets();
})();
