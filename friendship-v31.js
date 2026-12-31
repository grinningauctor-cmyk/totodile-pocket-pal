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
// Water Show uses the existing sprite where available, with a separate water jet effect.
let waterBusy=false;
function waterShow(){
 const pet=$('pet'),hab=$('habitat');if(!pet||!hab||waterBusy)return;waterBusy=true;
 const originalSrc=pet.getAttribute('src');
 const r=pet.getBoundingClientRect(),h=hab.getBoundingClientRect();
 const x=r.left-h.left+r.width*.19,y=r.top-h.top+r.height*.53;
 const layer=document.createElement('div');layer.className='waterGunEffect';layer.style.left=x+'px';layer.style.top=y+'px';layer.setAttribute('aria-label','Totodile fires Water Gun');
 layer.innerHTML='<span class="waterJet"></span><span class="waterFoam"></span><span class="waterBurst"></span><span class="waterDrop d1"></span><span class="waterDrop d2"></span><span class="waterDrop d3"></span><span class="waterDrop d4"></span><span class="waterDrop d5"></span>';
 hab.appendChild(layer);
 const tilt=pet.animate([{transform:'rotate(0deg)'},{transform:'rotate(17deg) translateY(-4px)',offset:.28},{transform:'rotate(17deg) translateY(-4px)',offset:.78},{transform:'rotate(0deg)'}],{duration:1750,easing:'ease-in-out'});
 // Hold the open-mouth attack pose throughout the entire water stream.
 const openMouthFrame='personality-sprites/totodile_081_yelling_frontview_position2.png';
 pet.src=openMouthFrame;
 const interval=setInterval(()=>{if(pet.getAttribute('src')!==openMouthFrame)pet.src=openMouthFrame},60);
 const restore=()=>{clearInterval(interval);pet.setAttribute('src',originalSrc||'personality-sprites/totodile_060_idle_front.png');layer.remove();tilt.cancel();waterBusy=false};
 setTimeout(restore,1850);
}
const waterCSS=document.createElement('style');waterCSS.textContent=`
#habitat .waterGunEffect{position:absolute;z-index:15;pointer-events:none;width:1px;height:1px;overflow:visible;transform:rotate(160deg);transform-origin:0 0}
#habitat .waterJet{display:block;position:absolute;left:0;top:-10px;width:170px;height:20px;background:linear-gradient(180deg,#e8ffff 0%,#b4f6ff 20%,#3ad0f3 54%,#168bc9 78%,#b4f7ff 100%);clip-path:polygon(0 39%,8% 20%,19% 33%,30% 10%,42% 29%,55% 5%,66% 25%,77% 12%,88% 30%,100% 48%,90% 76%,78% 66%,65% 91%,53% 70%,42% 100%,29% 73%,18% 85%,8% 63%,0 61%);filter:drop-shadow(0 0 6px #71efff);transform-origin:left center;animation:waterFire 1.7s ease-in-out both}
#habitat .waterFoam{position:absolute;left:7px;top:-5px;width:165px;height:10px;background:repeating-radial-gradient(circle at 5px 4px,#e8ffff 0 2px,transparent 3px 13px);opacity:.8;transform-origin:left center;animation:waterFire 1.7s ease-in-out both}
#habitat .waterBurst{position:absolute;left:158px;top:-21px;width:42px;height:42px;border-radius:50%;background:radial-gradient(circle,#eaffff 0 17%,#8deaff 18% 36%,#2bb7e9 37% 53%,transparent 54%);animation:waterSpark 1.7s ease-out both}
#habitat .waterDrop{position:absolute;width:11px;height:15px;border-radius:60% 60% 70% 70%;background:linear-gradient(135deg,#f1ffff,#3bc6ed 65%,#0c85c1);box-shadow:0 0 4px #a9f8ff;opacity:0;animation:waterDroplet 1.7s ease-out both}
#habitat .waterDrop.d1{left:110px;top:-16px;--dx:16px;--dy:-30px;animation-delay:.2s}
#habitat .waterDrop.d2{left:140px;top:10px;--dx:28px;--dy:22px;animation-delay:.35s}
#habitat .waterDrop.d3{left:170px;top:-12px;--dx:38px;--dy:-42px;animation-delay:.5s}
#habitat .waterDrop.d4{left:175px;top:8px;--dx:42px;--dy:35px;animation-delay:.65s}
#habitat .waterDrop.d5{left:125px;top:-9px;--dx:20px;--dy:-25px;animation-delay:.8s}
@keyframes waterFire{0%,10%{transform:scaleX(0);opacity:0}24%,78%{transform:scaleX(1);opacity:1}100%{transform:scaleX(.08);opacity:0}}
@keyframes waterSpark{0%,20%{opacity:0;transform:scale(.2)}40%,80%{opacity:1;transform:scale(1.15)}100%{opacity:0;transform:scale(1.6)}}
@keyframes waterDroplet{0%,18%{opacity:0;transform:translate(0,0) scale(.4)}35%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.8)}}
`;document.head.appendChild(waterCSS);
function newTrickAnimation(id){
 const pet=$('pet'),hab=$('habitat');if(!pet||!hab)return;
 if(id==='trickTail'){pet.animate([{transform:'rotate(0)'},{transform:'rotate(-30deg) translateX(-7px)'},{transform:'rotate(25deg) translateX(7px)'},{transform:'rotate(-25deg)'},{transform:'rotate(0)'}],{duration:1400,easing:'ease-in-out'});return}
 if(id==='trickDance'){pet.animate([{transform:'translateY(0) rotate(0)'},{transform:'translateY(-25px) rotate(-18deg)'},{transform:'translateY(0) rotate(18deg)'},{transform:'translateY(-22px) rotate(-18deg)'},{transform:'translateY(0) rotate(0)'}],{duration:1700,easing:'ease-in-out'});return}
 if(id==='trickBubbles'){
 const pr=pet.getBoundingClientRect(),hr=hab.getBoundingClientRect();
 for(let i=0;i<12;i++){const b=document.createElement('span');b.textContent='◯';b.setAttribute('aria-hidden','true');b.style.cssText='position:absolute;pointer-events:none;z-index:15;color:#c3faff;text-shadow:0 0 4px #0caed8;font-weight:bold;font-size:'+(12+i%4*5)+'px;left:'+(pr.left-hr.left+pr.width*.5+(i%5-2)*14)+'px;top:'+(pr.top-hr.top+pr.height*.35)+'px;';hab.appendChild(b);const a=b.animate([{opacity:0,transform:'translate(0,0) scale(.4)'},{opacity:1,offset:.25},{opacity:0,transform:'translate('+((i%5-2)*14)+'px,'+(-60-i*6)+'px) scale(1.4)'}],{duration:1100+i*70,delay:i*55,easing:'ease-out'});a.onfinish=()=>b.remove()}
 pet.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:900});
 }
}
tricks.forEach(t=>$(t.id).addEventListener('click',()=>{if(state.level<t.level)return;const awardKey='trick-'+t.id+'-'+day();const first=!state.awards[awardKey];state.trickUses++;if(first){state.awards[awardKey]=true;gain(t.xp,t.friend,t.name)}else save();notify('✨ '+t.name+'! '+(first?'+'+t.xp+' XP, +'+t.friend+' friendship':'Already rewarded today.'));const pet=$('pet');if(t.level===6){waterShow();notify('💦 Water Gun! A spectacular Water Show!')}else if(t.level>=8){newTrickAnimation(t.id)}else if(pet){pet.animate([{transform:'translateY(0) rotate(0)'},{transform:t.level===4?'rotate(360deg)':'translateY(-22px) rotate(8deg)'},{transform:'translateY(0) rotate(0)'}],{duration:950,easing:'ease-in-out'})}}));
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
