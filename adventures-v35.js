/* Totodile Pocket Pal v4.21.2: Riverside Adventures collection shell.
   Underwater gameplay and rewards belong to underwater-v36.js.
   Keep the original storage key and DOM IDs for compatibility. */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const hab=$('habitat');if(!hab)return;
const KEY='totodile-pocket-adventures-v35';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{return {}}};
const initial=read();
if(!initial.inventory||typeof initial.inventory!=='object'||Array.isArray(initial.inventory))initial.inventory={};
if(!initial.stats||typeof initial.stats!=='object'||Array.isArray(initial.stats))initial.stats={};
for(const key of ['fish','shinyFish','pebbles','shells','treasure']){
 if(!Number.isFinite(Number(initial.inventory[key])))initial.inventory[key]=0;
}
for(const key of ['fishing','treasures']){
 if(!Number.isFinite(Number(initial.stats[key])))initial.stats[key]=0;
}
// Only initialize missing records. Never overwrite inventory after another module changes it.
if(!localStorage.getItem(KEY)){try{localStorage.setItem(KEY,JSON.stringify(initial))}catch{}}
const style=document.createElement('style');style.textContent=`
#adventurePanel{background:#f8f8ed;border:3px solid #7c8b86;border-radius:12px;padding:13px;margin:12px 0;color:#253348}
#adventurePanel h2{font-size:1.1rem;margin:0 0 8px}
#adventurePanel .adventureRow{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
#adventurePanel button{background:#327e84;border:0;border-radius:8px;color:white;padding:10px 12px;font-weight:700;cursor:pointer}
#adventurePanel button:disabled{opacity:.5}
#adventurePanel .adventureStatus{padding:10px;border-radius:8px;background:#e4f4eb;margin:8px 0}
#adventurePanel .inventoryGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:8px 0}
#adventurePanel .inventoryGrid span{background:#fff;border:2px solid #c9d6cb;padding:8px 5px;border-radius:8px;text-align:center;font-size:.85rem}
#adventurePanel .adventureHint{font-size:.82rem;color:#57636a}
@media(max-width:430px){#adventurePanel .inventoryGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;document.head.appendChild(style);
const panel=document.createElement('section');panel.id='adventurePanel';
panel.innerHTML=`<h2>🎣 Riverside Adventures</h2><div class="adventureRow"><button id="goFishing">🎣 Go Fishing</button><button id="huntTreasure">🗝️ Treasure Hunt</button></div><div class="adventureStatus" id="adventureStatus" aria-live="polite">Choose an adventure to begin!</div><strong>Collection</strong><div class="inventoryGrid" id="adventureInventory"></div><p class="adventureHint">Catch fish or find hidden treasures. Adventures give collectibles and friendship XP. Use Complete Save & Restore in the Journal for backups.</p>`;
const friend=$('friendshipPanel');if(friend)friend.after(panel);else{const message=$('message');if(message)message.before(panel);else document.querySelector('.screen')?.appendChild(panel)}
const icons={fish:'🐟',shinyFish:'✨🐟',pebbles:'🪨',shells:'🐚',treasure:'🧰'};
function renderInventory(){const inventory=read().inventory||{};const grid=$('adventureInventory');if(!grid)return;grid.replaceChildren();for(const [key,icon] of Object.entries(icons)){const span=document.createElement('span');span.textContent=icon+' '+key.replace(/([A-Z])/g,' $1')+': '+(Number(inventory[key])||0);grid.appendChild(span)}}
renderInventory();
// Underwater-v36 owns its own reward and inventory refresh. Refresh on return for other gifts.
document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderInventory()});
})();
