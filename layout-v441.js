/* Totodile Pocket Pal v4.4.1 - Toy panel placement and collapsible decorations */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const habitat=$('habitatPanel'),toy=$('toyPlayPanel'),friend=$('friendshipPanel'),decor=$('decorPanel');
if(!habitat)return;
// Keep Toy Playtime after the existing care and needs meters, directly before Friendship.
if(toy&&friend&&friend.parentElement===habitat){friend.before(toy)}
else if(toy){const stats=habitat.querySelector('.stats');if(stats)stats.after(toy)}
if(decor&&!decor.querySelector('details.decorAccordion')){
 const details=document.createElement('details');details.className='decorAccordion';details.open=false;
 const summary=document.createElement('summary');summary.textContent='🌿 Riverside Decorations · Open collection';
 const contents=document.createElement('div');contents.className='decorAccordionContent';
 // Move original controls without cloning so all unlock, place and drag handlers survive.
 while(decor.firstChild)contents.appendChild(decor.firstChild);
 details.append(summary,contents);decor.appendChild(details);
 const key='totodile-pocket-decor-menu-v441';try{details.open=localStorage.getItem(key)==='open'}catch{}
 function label(){summary.textContent=details.open?'🌿 Riverside Decorations · Close collection':'🌿 Riverside Decorations · Open collection'}
 details.addEventListener('toggle',()=>{label();try{localStorage.setItem(key,details.open?'open':'closed')}catch{}});label();
 const css=document.createElement('style');css.textContent=`#decorPanel{padding:0!important;overflow:hidden}#decorPanel .decorAccordion summary{cursor:pointer;list-style:revert;padding:14px 18px;font-size:1.04rem;font-weight:800;color:#25444b;user-select:none}#decorPanel .decorAccordion summary:focus-visible{outline:3px solid #258aa0;outline-offset:-3px}#decorPanel .decorAccordionContent{padding:0 13px 14px}#decorPanel .decorAccordionContent>h2{display:none}#decorPanel .decorAccordion:not([open]){min-height:0}`;document.head.appendChild(css);
}
})();
