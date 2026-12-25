/* Totodile Pocket Pal v4.0 - Pokédex Research, non-destructive add-on */
(()=>{'use strict';
const $=id=>document.getElementById(id),dex=$('dexPanel');if(!dex)return;
const KEY='totodile-pocket-research-v40';let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{}
const state={found:{},...saved};state.found=state.found||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
const facts=[
 {id:'species',icon:'📘',title:'Big Jaw Pokémon',desc:'Totodile is National Pokédex No. 0158, a Water-type Pokémon from Johto.',hint:'Open the Pokédex tab.',category:'Species'},
 {id:'water',icon:'💦',title:'Riverside Resident',desc:'Totodile loves playing at the water’s edge and splashing in the river.',hint:'Use Bathe or Water Show.',category:'Habitat'},
 {id:'butterfly',icon:'🦋',title:'Curious Chaser',desc:'Your Totodile eagerly investigates fluttering butterflies.',hint:'Start Butterfly Chase.',category:'Behavior'},
 {id:'berries',icon:'🍓',title:'Berry Taste Test',desc:'Different berries affect fullness, happiness, and energy.',hint:'Feed a berry from the Bag.',category:'Care'},
 {id:'night',icon:'🌙',title:'Moonlit Routine',desc:'At night, Totodile can settle down beside the river for a cozy rest.',hint:'Use Tuck In.',category:'Habitat'},
 {id:'rain',icon:'🌧️',title:'Rainy Riverbank',desc:'Rainstorms bring dark clouds, showers, and puddles to the habitat.',hint:'Select Rainstorm weather.',category:'Habitat'},
 {id:'sun',icon:'☀️',title:'Sunny Explorer',desc:'Sunlight brings a golden glow to the riverbank.',hint:'Select Sunshine weather.',category:'Habitat'},
 {id:'fishing',icon:'🐟',title:'Underwater Hunter',desc:'Totodile swims after fish and catches them with a playful chomp.',hint:'Complete an underwater fishing adventure.',category:'Behavior'},
 {id:'treasure',icon:'🪨',title:'Riverbed Investigator',desc:'Totodile can investigate submerged rocks to discover hidden treasures.',hint:'Complete a treasure hunt.',category:'Behavior'},
 {id:'trick',icon:'⭐',title:'Trick Apprentice',desc:'With friendship and practice, Totodile learns increasingly impressive tricks.',hint:'Perform any unlocked trick.',category:'Behavior'}
];
const panel=document.createElement('section');panel.id='researchPanel';panel.innerHTML='<h2>🔎 Pokédex Research</h2><p>Observe your companion to fill out field notes. These discoveries describe your Pocket Pal adventures; they are not official Pokédex quotations.</p><div id="researchProgress"></div><div id="researchFilters"></div><div id="researchCards"></div><p id="researchStatus" role="status" aria-live="polite"></p>';
const trickSection=$('dexTricks'),training=$('trainingGrounds');if(trickSection)dex.prepend(trickSection);if(training&&trickSection)trickSection.after(training);if(training)training.after(panel);else if(trickSection)trickSection.after(panel);else dex.appendChild(panel);
const css=document.createElement('style');css.textContent=`#researchPanel{margin:14px 0;padding:14px;background:#f0f6e8;border:3px solid #6b9d9b;border-radius:12px;color:#25444b}#researchPanel h2{font-size:1.1rem;margin:0 0 8px}#researchPanel p{font-size:.86rem}#researchProgress{font-weight:bold;margin:10px 0}#researchFilters{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px}#researchFilters button{background:#d6e7e0;color:#25444b;border:1px solid #719c97;border-radius:8px;padding:6px 9px;cursor:pointer}#researchFilters button.active{background:#2b7f87;color:white}#researchCards{display:grid;gap:8px}.researchCard{border:2px solid #c0d4c6;border-radius:9px;padding:10px;background:#fff}.researchCard.locked{opacity:.75;background:#e9ece4}.researchCard strong{display:block}.researchCard small{color:#556c68}`;document.head.appendChild(css);
let filter='All';
function render(){const n=facts.filter(f=>state.found[f.id]).length;$('researchProgress').textContent=`Research completed: ${n} / ${facts.length}`;const filters=$('researchFilters');filters.replaceChildren();for(const name of ['All','Species','Habitat','Behavior','Care']){const b=document.createElement('button');b.textContent=name;b.className=filter===name?'active':'';b.onclick=()=>{filter=name;render()};filters.appendChild(b)}const cards=$('researchCards');cards.replaceChildren();for(const f of facts.filter(f=>filter==='All'||f.category===filter)){const known=Boolean(state.found[f.id]),c=document.createElement('div');c.className='researchCard'+(known?'':' locked');const title=document.createElement('strong');title.textContent=f.icon+' '+(known?f.title:'Undiscovered observation');const desc=document.createElement('p');desc.textContent=known?f.desc:'Clue: '+f.hint;const meta=document.createElement('small');meta.textContent=f.category+(known?' · Discovered '+new Date(state.found[f.id]).toLocaleDateString():' · Locked');c.append(title,desc,meta);cards.appendChild(c)}}
function discover(id){if(state.found[id])return;state.found[id]=Date.now();save();const f=facts.find(x=>x.id===id);$('researchStatus').textContent='🔎 New research discovered: '+f.title+'!';render()}
// Register discovery after the corresponding user interaction. No changes to existing rewards.
const listen=(selector,id)=>document.querySelectorAll(selector).forEach(el=>el.addEventListener('click',()=>{if(!el.disabled)discover(id)}));
listen('[data-tab="dexPanel"]','species');listen('#bathBtn,#trickSplash','water');listen('#butterGame','butterfly');listen('[data-berry]','berries');listen('#tuckIn','night');listen('#goFishing','fishing');listen('#huntTreasure','treasure');
listen('#trickHop,#trickSpin,#trickSplash,#trickTail,#trickBubbles,#trickDance','trick');
const weather=$('weatherSelect');if(weather)weather.addEventListener('change',()=>{if(weather.value==='rain')discover('rain');if(weather.value==='sun')discover('sun')});
render();
})();
