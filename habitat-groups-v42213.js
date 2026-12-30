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
#riversideHabitatGroups .habitatGroupContent>div:empty{display:none}
#riversideHabitatGroups .habitatGroupContent>div>details{max-width:100%}
#riversideHabitatGroups .habitatGroupContent img:not(.habitatScene img){max-width:100%}
#riversideHabitatGroups .habitatTreasurePanel img,
#riversideHabitatGroups .habitatSeasonalDecorPanel img{width:80px!important;height:80px!important;max-width:100%!important;object-fit:contain;image-rendering:pixelated}
#riversideHabitatGroups .habitatTreasurePanel{min-width:0}
#riversideHabitatGroups .habitatTreasurePanel *{max-width:100%;box-sizing:border-box}
`;document.head.appendChild(css);
const root=document.createElement('div');root.id='riversideHabitatGroups';root.setAttribute('aria-label','Riverside Habitat categories');
const slots=new Map();
for(const group of groups){const section=document.createElement('details');section.className='habitatGroup';section.id='habitatGroup-'+group.id;section.style.setProperty('--group-color',group.color);const summary=document.createElement('summary');summary.textContent=group.label;section.appendChild(summary);const content=document.createElement('div');content.className='habitatGroupContent';section.appendChild(content);root.appendChild(section);slots.set(group.id,content)}
panel.appendChild(root);
const normalize=s=>s.replace(/\s+/g,' ').trim().toLowerCase();
const match=(text,name)=>{const a=normalize(text),b=normalize(name);return a.includes(b)};
// Reconcile live DOM on every relevant change. Never mark a panel permanently "placed":
// legacy clock/weather layout scripts may move their panels again after initialization.
let busy=false;
function arrange(){
 if(busy)return;
 busy=true;
 try{
  const summaries=Array.from(document.querySelectorAll('details > summary'));
  for(const summary of summaries){
   const details=summary.parentElement;
   if(details.classList.contains('habitatGroup'))continue;
   const text=summary.textContent||'';
   const group=groups.find(g=>g.names.some(n=>match(text,n)));
   if(!group)continue;
   const destination=slots.get(group.id);
   if(!destination || destination.contains(details))continue;
   // Other categories must belong to Habitat. Clock and Weather can be added
   // by older modules as siblings of the Habitat panel.
   const isExternal=group.id==='world' &&
    (match(text,'Riverside Clock')||match(text,'Riverside Weather'));
   if(!panel.contains(details) && !isExternal)continue;
   // Move the original details node so listeners, state, and contents survive.
   // Do not move a parent wrapper that could contain unrelated panels.
   // Keep the original one-panel wrapper: it owns the colored border and sprite sizing.
   let moving=details;
   const wrapper=details.parentElement;
   if(wrapper && wrapper!==panel && wrapper!==document.body &&
      wrapper.tagName==='DIV' && wrapper.children.length===1 &&
      wrapper.firstElementChild===details && !wrapper.closest('#riversideHabitatGroups') &&
      !wrapper.classList.contains('screen') && !wrapper.classList.contains('panel')){
     moving=wrapper;
   }
   if(group.id==='treasures'){
     if(match(text,'Seasonal Treasures & Collections')) details.classList.add('habitatTreasurePanel');
     if(match(text,'Seasonal Decorations')) details.classList.add('habitatSeasonalDecorPanel');
   }
   // Remove only the empty wrapper left behind by earlier grouping moves.
   // Its colored border is what appears as a stray horizontal line.
   if(wrapper && wrapper!==panel && wrapper!==document.body && moving===details &&
      wrapper.tagName==='DIV' && wrapper.children.length===1 && wrapper.firstElementChild===details &&
      wrapper.parentElement===panel){
     destination.appendChild(details);
     wrapper.remove();
     continue;
   }
   destination.appendChild(moving);
  }
 }finally{busy=false;}
}
arrange();
// Empty old accordion shells can retain colored borders after migration.
function removeEmptyShells(){
 // Legacy accordions may leave several nested, border-styled containers behind.
 // Hide ONLY empty shells outside our new groups; retain nodes/IDs for late scripts.
 const nodes=Array.from(panel.querySelectorAll('div,section,details'));
 for(const node of nodes.reverse()){
  if(node===root || root.contains(node) || node.contains(root))continue;
  const hasContent=Boolean((node.textContent||'').trim()) ||
    Boolean(node.querySelector('summary,button,input,select,textarea,img,canvas,svg,video,a[href]'));
  if(!hasContent && !node.children.length){node.hidden=true;node.style.display='none';}
  else if(!hasContent && Array.from(node.children).every(c=>c.hidden || c.style.display==='none')){
    node.hidden=true;node.style.display='none';
  }else if(node.hidden && node.dataset.habitatEmptyShell==='1'){
    node.hidden=false;node.style.removeProperty('display');
  }
  if(node.hidden && !hasContent)node.dataset.habitatEmptyShell='1';
 }
}
removeEmptyShells();
const observer=new MutationObserver(()=>{arrange();removeEmptyShells();});
observer.observe(document.body,{childList:true,subtree:true});
window.addEventListener('load',arrange);
})();
