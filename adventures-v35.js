/* Totodile Pocket Pal v3.5 - Fishing, treasure and save backups */
(()=>{'use strict';
const $=id=>document.getElementById(id),hab=$('habitat');if(!hab)return;
const KEY='totodile-pocket-adventures-v35';
const SAVE_KEYS=['totodile-pocket-v1','totodile-pocket-progression-v31','totodile-pocket-daynight-v32','totodile-pocket-journal-v33','totodile-pocket-scrapbook-v34',KEY];
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}};
let state=read(KEY);if(!state.inventory||typeof state.inventory!=='object')state.inventory={fish:0,shinyFish:0,pebbles:0,shells:0,treasure:0};if(!state.stats||typeof state.stats!=='object')state.stats={fishing:0,treasures:0};
for(const k of ['fish','shinyFish','pebbles','shells','treasure'])state.inventory[k]=Math.max(0,Math.floor(Number(state.inventory[k])||0));
for(const k of ['fishing','treasures'])state.stats[k]=Math.max(0,Math.floor(Number(state.stats[k])||0));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
const css=document.createElement('style');css.textContent=`
#adventurePanel{background:#f8f8ed;border:3px solid #7c8b86;border-radius:12px;padding:13px;margin:12px 0;color:#253348}
#adventurePanel h2{font-size:1.1rem;margin:0 0 8px}#adventurePanel .adventureRow{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
#adventurePanel button{background:#327e84;border:0;border-radius:8px;color:white;padding:10px 12px;font-weight:700;cursor:pointer}
#adventurePanel button:disabled{opacity:.5}#adventurePanel .adventureStatus{padding:10px;border-radius:8px;background:#e4f4eb;margin:8px 0}
#adventurePanel .inventoryGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:8px 0}
#adventurePanel .inventoryGrid span{background:#fff;border:2px solid #c9d6cb;padding:8px 5px;border-radius:8px;text-align:center;font-size:.85rem}
#adventurePanel .adventureHint{font-size:.82rem;color:#57636a}
#adventurePanel .adventureTarget{position:absolute;width:58px;height:58px;z-index:8;background:#ffdf7b;border:3px solid white;border-radius:50%;font-size:27px;box-shadow:0 3px 5px #0005;cursor:pointer}
@media(max-width:430px){#adventurePanel .inventoryGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;document.head.appendChild(css);
const panel=document.createElement('section');panel.id='adventurePanel';panel.innerHTML=`<h2>🎣 Riverside Adventures</h2><div class="adventureRow"><button id="goFishing">🎣 Go Fishing</button><button id="huntTreasure">🗝️ Treasure Hunt</button></div><div class="adventureStatus" id="adventureStatus" aria-live="polite">Choose an adventure to begin!</div><strong>Collection</strong><div class="inventoryGrid" id="adventureInventory"></div><p class="adventureHint">Catch fish or find hidden treasures. Adventures give collectible items and a small friendship XP reward.</p><h2>💾 Save Backup</h2><div class="adventureRow"><button id="exportSave">Export save</button><button id="importSave">Import save</button><input id="saveFile" type="file" accept=".json,application/json" hidden></div><p class="adventureHint">Keep your save file private. Importing replaces local progress after confirmation. Export includes notes and journal history.</p>`;
const friend=$('friendshipPanel');if(friend)friend.after(panel);else{const message=$('message');if(message)message.before(panel);else document.querySelector('.screen')?.appendChild(panel)}
let current=null,target=null,round=0,score=0,endAt=0,lastPosition=0;
const icons={fish:'🐟',shinyFish:'✨🐟',pebbles:'🪨',shells:'🐚',treasure:'🧰'};
function render(){const grid=$('adventureInventory');grid.replaceChildren();for(const k of Object.keys(icons)){const e=document.createElement('span');e.textContent=icons[k]+' '+k.replace(/([A-Z])/g,' $1')+': '+state.inventory[k];grid.appendChild(e)}$('goFishing').disabled=!!current;$('huntTreasure').disabled=!!current}
function status(text){$('adventureStatus').textContent=text}
function removeTarget(){if(target){target.remove();target=null}}
function award(kind){const inv=state.inventory;if(kind==='fish'){state.stats.fishing++;if(Math.random()<.15){inv.shinyFish++;status('✨ A rare sparkling fish!')}else{inv.fish++;status('🐟 You caught a river fish!')}}else{state.stats.treasures++;const r=Math.random();if(r<.15){inv.treasure++;status('🧰 You discovered a treasure chest!')}else if(r<.55){inv.shells++;status('🐚 You found a pretty shell!')}else{inv.pebbles++;status('🪨 You discovered a smooth river stone!')}}
 // Store a journal entry without changing the original journal code.
 const journalKey='totodile-pocket-journal-v33',journal=read(journalKey);if(!Array.isArray(journal.events))journal.events=[];
 const pet=read('totodile-pocket-v1');const nick=String(pet.nickname||'Totodile').slice(0,20);
 journal.events.unshift({id:'adventure-'+Date.now()+'-'+Math.random().toString(36).slice(2,6),time:Date.now(),icon:kind==='fish'?'🎣':'🗝️',message:nick+(kind==='fish'?' went fishing at the river!':' discovered something on a treasure hunt!'),kind:'adventure'});journal.events=journal.events.slice(0,100);try{localStorage.setItem(journalKey,JSON.stringify(journal))}catch{}
 // Small XP bonus stored in the existing progression save.
 const xpKey='totodile-pocket-progression-v31',p=read(xpKey);if(p&&Number.isFinite(Number(p.level))){p.xp=(Number(p.xp)||0)+12;p.totalXP=(Number(p.totalXP)||0)+12;p.friendship=Math.min(100,(Number(p.friendship)||0)+2);while(p.level<99&&p.xp>=40+p.level*20){p.xp-=40+p.level*20;p.level++}try{localStorage.setItem(xpKey,JSON.stringify(p))}catch{}}
 save();render()}
function finish(success){const kind=current;current=null;removeTarget();if(success)award(kind);else status('The adventure ended. Try again!');render()}
function placeTarget(){removeTarget();const t=document.createElement('button');t.type='button';t.className='adventureTarget';t.textContent=current==='fish'?'🐟':'🧰';t.setAttribute('aria-label',current==='fish'?'Catch the fish':'Find the treasure');const w=Math.max(0,hab.clientWidth-65),h=Math.max(0,hab.clientHeight-65);t.style.left=(10+Math.random()*Math.max(0,w-20))+'px';t.style.top=(10+Math.random()*Math.max(0,h-20))+'px';t.onclick=()=>{if(!current)return;score++;if(score>=3)finish(true);else{status('Nice! '+score+'/3 catches. Keep going!');placeTarget()}};hab.appendChild(t);target=t}
function start(kind){if(current)return;current=kind;score=0;endAt=Date.now()+18000;status(kind==='fish'?'Tap three fish before time runs out!':'Find three hidden treasure markers!');placeTarget();render()}
$('goFishing').onclick=()=>start('fish');$('huntTreasure').onclick=()=>start('treasure');
setInterval(()=>{if(!current)return;if(Date.now()>endAt){finish(false);return}if(Date.now()-lastPosition>2600){lastPosition=Date.now();placeTarget()}},250);
// Portable JSON save with validation and explicit confirmation before replacing any data.
$('exportSave').onclick=()=>{const payload={app:'Totodile Pocket Pal',version:'3.5',exportedAt:new Date().toISOString(),data:{}};for(const k of SAVE_KEYS){const raw=localStorage.getItem(k);if(raw!==null){try{payload.data[k]=JSON.parse(raw)}catch{}}}const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='totodile-pocket-pal-save.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);status('Save backup prepared! Keep the JSON file somewhere safe.')};
$('importSave').onclick=()=>$('saveFile').click();$('saveFile').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;if(file.size>2_000_000){status('Save file too large.');return}try{const payload=JSON.parse(await file.text());if(payload.app!=='Totodile Pocket Pal'||!payload.data||typeof payload.data!=='object'||Array.isArray(payload.data))throw Error('Not a Totodile save');const keys=Object.keys(payload.data);if(!keys.length||keys.some(k=>!SAVE_KEYS.includes(k)))throw Error('Unexpected save fields');for(const k of keys){const v=payload.data[k];if(!v||typeof v!=='object'||Array.isArray(v))throw Error('Invalid save data')}if(!confirm('Replace your current Totodile progress with this backup? This cannot be undone.'))return;for(const k of keys)localStorage.setItem(k,JSON.stringify(payload.data[k]));status('Save imported! Reloading...');location.reload()}catch(err){status('Import failed: '+err.message)}finally{e.target.value=''}};
render();
})();
