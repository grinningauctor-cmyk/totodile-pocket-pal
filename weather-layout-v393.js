/* Totodile v3.9.3 - exact placement based on real v3.2/v3.5.1 element IDs */
(()=>{'use strict';
const habitat=document.getElementById('habitatPanel');
const clock=document.getElementById('timePanel');
const weather=document.getElementById('weatherPanel');
if(!habitat||!clock||!weather)return;
function align(){
 if(clock.parentElement!==habitat)habitat.appendChild(clock);
 if(weather.parentElement!==habitat||clock.nextElementSibling!==weather)clock.insertAdjacentElement('afterend',weather);
}
align();
// If a later script rearranges panels, restore the requested order.
const observer=new MutationObserver(()=>{if(clock.nextElementSibling!==weather||weather.parentElement!==habitat)align()});
observer.observe(habitat,{childList:true});
})();
