/* Totodile Pocket Pal v3.1 - optional progression add-on for v3 */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const baseKey='totodile-pocket-v1',key='totodile-pocket-progression-v31';
let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
const state={level:1,xp:0,friendship:10,totalXP:0,trickUses:0,awards:{},...saved};
const limit=(n,min,max)=>Math.max(min,Math.min(max,n));
state.level=limit(Math.floor(Number(state.level)||1),1,99);state.xp=Math.max(0,Number(state.xp)||0);state.friendship=limit(Number(state.friendship)||10,0,100);
const threshold=level=>40+level*20;
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
function notify(message){const el=$('message');if(el)el.textContent=message}
function gain(xp,friend,reason){state.xp+=xp;state.totalXP+=xp;state.friendship=limit(state.friendship+friend,0,100);let leveled=false;while(state.level<99&&state.xp>=threshold(state.level)){state.xp-=threshold(state.level);state.level++;leveled=true}save();render();if(leveled)notify('🌟 Level '+state.level+'! '+reason+' New tricks may be available!');}
const css=document.createElement('style');css.textContent=`
#friendshipPanel{background:#f8f8ed;border:3px solid #7c8b86;border-radius:12px;padding:13px;margin:12px 0;color:#253348}
#friendshipPanel h2{font-size:1.1rem;margin:0 0 10px}#friendshipPanel .meter{display:grid;grid-template-columns:90px 1fr 60px;gap:8px;align-items:center;margin:9px 0}
#friendshipPanel progress{width:100%;accent-color:#d96886}#friendshipPanel .tricks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:12px}
#friendshipPanel button{background:#327e84;color:white;border:0;border-radius:9px;padding:10px 5px;font-weight:bold;cursor:pointer}
#friendshipPanel button:disabled{opacity:.45}#friendshipPanel .hint{font-size:.82rem;color:#526369;margin:8px 0 0}
@media(max-width:430px){#friendshipPanel .tricks{grid-template-columns:1fr 1fr}}
`;document.head.appendChild(css);
const panel=document.createElement('section');panel.id='friendshipPanel';panel.innerHTML=`<h2>⭐ Friendship & Leveling</h2>
<div class="meter"><strong>Level</strong><progress id="levelBar" max="100"></progress><span id="levelText"></span></div>
<div class="meter"><strong>Friendship</strong><progress id="friendBar" max="100"></progress><span id="friendText"></span></div>
<p class="hint" id="friendRank"></p>
<p class="hint">Earn XP by feeding, petting, brushing, bathing, playing and winning minigames. Tricks reward XP and friendship once per day.</p>`;
const screen=document.querySelector('.screen')||document.querySelector('main');const message=$('message');if(message)message.before(panel);else screen.appendChild(panel);
// Tricks belong to the Pokédex, leaving the Habitat friendship meters compact.
const dex=$('dexPanel')||document.querySelector('[data-panel="dex"]');
const trickSection=document.createElement('section');trickSection.id='dexTricks';
trickSection.innerHTML=`<h2>⭐ Learned Tricks</h2><p class="hint">Unlock more tricks by leveling up your friendship with Totodile.</p><div class="tricks"><button id="trickHop">Happy Hop · Lv 2</button><button id="trickSpin">Spin · Lv 4</button><button id="trickSplash">Water Show · Lv 6</button><button id="trickTail">Tail Twirl · Lv 8</button><button id="trickBubbles">Bubble Burst · Lv 10</button><button id="trickDance">Victory Dance · Lv 12</button></div>`;
(dex||screen).appendChild(trickSection);
const trickStyle=document.createElement('style');trickStyle.textContent=`#dexTricks{margin:14px 0;padding:14px;background:#eef8f3;border:3px solid #6b9d9b;border-radius:12px;color:#233c43}#dexTricks h2{margin:0 0 8px;font-size:1.1rem}#dexTricks .tricks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}#dexTricks button{background:#287c89;border:0;border-radius:9px;color:white;padding:12px 6px;font-weight:700;cursor:pointer}#dexTricks button:disabled{background:#a2b5b6;color:#42595c;opacity:.8}#dexTricks .hint{font-size:.85rem;margin:5px 0 12px}@media(min-width:700px){#dexTricks .tricks{grid-template-columns:repeat(3,minmax(0,1fr))}}`;document.head.appendChild(trickStyle);
const tricks=[{id:'trickHop',level:2,name:'Happy Hop',xp:8,friend:2},{id:'trickSpin',level:4,name:'Spin',xp:12,friend:3},{id:'trickSplash',level:6,name:'Water Show',xp:16,friend:4},{id:'trickTail',level:8,name:'Tail Twirl',xp:18,friend:4},{id:'trickBubbles',level:10,name:'Bubble Burst',xp:22,friend:5},{id:'trickDance',level:12,name:'Victory Dance',xp:26,friend:6}];
function render(){const required=threshold(state.level);$('levelBar').max=required;$('levelBar').value=state.xp;$('levelText').textContent='Lv '+state.level;$('friendBar').value=state.friendship;$('friendText').textContent=Math.round(state.friendship)+'/100';$('friendRank').textContent=state.friendship>=80?'Best buddies 💙':state.friendship>=50?'Close friends 🌟':state.friendship>=25?'Growing closer 🌱':'Getting acquainted';tricks.forEach(t=>{const b=$(t.id);b.disabled=state.level<t.level;b.textContent=t.name+(state.level<t.level?' 🔒 Lv '+t.level:' ✓')})}
function day(){const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
  // Stage 2B: play the six user-approved GIFs as a temporary habitat overlay.
  // The pet engine continues running, and its image is restored automatically.
  const trickVisuals={
   trickHop:['happy-hop.gif',900],trickSpin:['spin.gif',1100],
   trickSplash:['water-show.gif',1050],trickTail:['tail-twirl.gif',1220],
   trickBubbles:['bubble-burst.gif',1180],trickDance:['victory-dance.gif',1500]
  };
  let activeTrick=null;
  function playTrick(id){
   const pet=$('pet'),hab=$('habitat'),spec=trickVisuals[id];
   if(!pet||!hab||!spec||activeTrick)return;
   const r=pet.getBoundingClientRect(),h=hab.getBoundingClientRect();
   const img=document.createElement('img');
   const size=Math.max(96,r.width*1.4);
   img.src='training-sprites/'+spec[0]+'?play='+Date.now();
   img.alt='';img.setAttribute('aria-hidden','true');
   img.style.cssText='position:absolute;z-index:30;pointer-events:none;object-fit:contain;image-rendering:pixelated;';
   img.style.width=size+'px';img.style.height=size+'px';
   img.style.left=(r.left-h.left+r.width/2-size/2)+'px';
   img.style.top=(r.top-h.top+r.height/2-size/2)+'px';
   const previous=pet.style.visibility;activeTrick=img;
   pet.style.visibility='hidden';hab.appendChild(img);
   setTimeout(()=>{img.remove();pet.style.visibility=previous;activeTrick=null;},spec[1]);
  }
tricks.forEach(t=>$(t.id).addEventListener('click',()=>{if(state.level<t.level)return;const awardKey='trick-'+t.id+'-'+day();const first=!state.awards[awardKey];state.trickUses++;if(first){state.awards[awardKey]=true;gain(t.xp,t.friend,t.name)}else save();notify('✨ '+t.name+'! '+(first?'+'+t.xp+' XP, +'+t.friend+' friendship':'Already rewarded today.'));playTrick(t.id)}));
// Listen to existing v3 actions without changing their behavior or save key.
const actions=[['petBtn',5,2],['brushBtn',7,3],['bathBtn',9,3],['playBtn',10,3],['napBtn',4,1],['rewardBtn',6,2]];
for(const [id,xp,friend] of actions){const b=$(id);if(!b)continue;b.addEventListener('click',()=>{if(b.disabled)return;if(id==='playBtn'){let old={};try{old=JSON.parse(localStorage.getItem(baseKey)||'{}')}catch{};if(Number(old.energy)<10)return}gain(xp,friend,'Great care!')},true)}
// Berry feeding is delegated to the Bag buttons.
document.querySelectorAll('[data-berry]').forEach(b=>b.addEventListener('click',()=>{if(!b.disabled)gain(6,2,'Tasty berry!')}));
// Detect a completed minigame only once per win, even if status is updated repeatedly.
const status=$('gameStatus');let lastResult='';if(status){const observer=new MutationObserver(()=>{const text=status.textContent||'';if(text===lastResult)return;lastResult=text;if(text.includes('Reward earned!'))gain(25,5,'Minigame victory!')});observer.observe(status,{childList:true,characterData:true,subtree:true})}
  document.addEventListener('totodile:underwaterReward',event=>{const d=event.detail||{};gain(Number(d.xp)||15,Number(d.friendship)||3,'Underwater adventure!');notify('🌊 Adventure reward: +'+(Number(d.xp)||15)+' XP, +'+(Number(d.friendship)||3)+' friendship!');});
render();save();
})();
