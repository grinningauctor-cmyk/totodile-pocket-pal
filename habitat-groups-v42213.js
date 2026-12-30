(()=>{'use strict';
const panel=document.getElementById('habitatPanel');if(!panel)return;
const groups=[
 {id:'world',label:'🌦️ Riverside World & Weather',names:['Riverside Clock','Riverside Weather','Riverside Seasons','Weather Personality'],color:'#659c9d'},
 {id:'treasures',label:'🌿 Riverside Decorations & Treasures',names:['Seasonal Treasures & Collections','Seasonal Decorations','Seasonal Decoration Interactions','Riverside Decorations'],color:'#88a68a'},
 {id:'nature',label:'🦋 Riverside Nature & Discoveries',names:['Habitat Discoveries','Riverside Wildlife'],color:'#75a39a'},
 {id:'celebrate',label:'🎂 Riverside Celebrations',names:['Birthday & Gotcha Day'],color:'#dcb16b'}
];
const css=document.createElement('style');css.textContent=`
#riversideHabitatGroups{display:grid;gap:12px;margin-top:15px}
#riversideHabitatGroups>.habitatGroup{border:3px solid var(--group-color);border-radius:15px;background:#f0f5eb;overflow:hidden}
#riversideHabitatGroups>.habitatGroup>summary{cursor:pointer;padding:15px 13px;font-weight:900;color:#173c45;background:#edf5e9;list-style:revert;font-size:clamp(14px,3.4vw,18px)}
#riversideHabitatGroups>.habitatGroup[open]>summary{border-bottom:2px solid var(--group-color)}
#riversideHabitatGroups .habitatGroupContent{display:grid;gap:10px;padding:10px}
#riversideHabitatGroups .habitatGroupContent>details{margin:0!important;max-width:100%;min-width:0}
#riversideHabitatGroups .habitatGroupContent>details>summary{font-size:clamp(13px,3.2vw,16px)}
#riversideHabitatGroups .habitatGroupContent>div{min-width:0}
`;document.head.appendChild(css);
const root=document.createElement('div');root.id='riversideHabitatGroups';root.setAttribute('aria-label','Riverside Habitat categories');
const slots=new Map();
for(const group of groups){const section=document.createElement('details');section.className='habitatGroup';section.id='habitatGroup-'+group.id;section.style.setProperty('--group-color',group.color);const summary=document.createElement('summary');summary.textContent=group.label;section.appendChild(summary);const content=document.createElement('div');content.className='habitatGroupContent';section.appendChild(content);root.appendChild(section);slots.set(group.id,content)}
panel.appendChild(root);
const normalize=s=>s.replace(/\s+/g,' ').trim().toLowerCase();
const match=(text,name)=>{const a=normalize(text),b=normalize(name);return a.includes(b)};
const placed=new Set();
function arrange(){
 let count=0;
 const summaries=[...document.querySelectorAll('summary')].filter(s=>!s.closest('#riversideHabitatGroups'));
 for(const summary of summaries){const text=summary.textContent||'';const group=groups.find(g=>g.names.some(n=>match(text,n)));if(!group)continue;
  // Only move an entire self-contained details block. Preserve the original node, IDs and listeners.
  const details=summary.closest('details');if(!details||placed.has(details))continue;
  // World panels may be appended to the screen AFTER Habitat; include these specific panels.
  if(!panel.contains(details)&&!group.names.some(n=>n==='Riverside Clock'||n==='Riverside Weather'))continue;
  // Some features wrap their details in a named div; preserve that wrapper and its layout/handlers.
  let node=details;
  while(node.parentElement&&node.parentElement!==panel&&node.parentElement!==root){
   const parent=node.parentElement;
   if(parent.closest('#riversideHabitatGroups'))break;
   if(parent===document.body||parent.classList.contains('screen')||parent.classList.contains('dex')||parent.tagName==='MAIN'||parent.querySelectorAll('details').length!==1||parent.querySelector('summary')!==summary)break;
   node=parent;
  }
  if(node===panel||node===root||node.contains(root))continue;
  const destination=slots.get(group.id);if(!destination||destination.contains(node))continue;
  destination.appendChild(node);placed.add(details);count++;
 }
 return count;
}
arrange();
// Modules append their sections at different times; group them as they appear.
const observer=new MutationObserver(()=>{observer.disconnect();arrange();observer.observe(document.body,{childList:true,subtree:true})});
observer.observe(document.body,{childList:true,subtree:true});
window.addEventListener('load',arrange,{once:true});
})();
