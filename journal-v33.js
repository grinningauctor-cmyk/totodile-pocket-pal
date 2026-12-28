/* Totodile Pocket Pal v3.3 - Adventure Journal add-on */
(()=>{'use strict';
const $=id=>document.getElementById(id),KEY='totodile-pocket-journal-v33';
const baseKey='totodile-pocket-v1',levelKey='totodile-pocket-progression-v31',nightKey='totodile-pocket-daynight-v32';
const read=(key)=>{try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}};
let data=read(KEY);if(!Array.isArray(data.events))data.events=[];if(!data.counts||typeof data.counts!=='object')data.counts={};if(!data.achievements||typeof data.achievements!=='object')data.achievements={};
const save=()=>{data.events=data.events.slice(0,100);try{localStorage.setItem(KEY,JSON.stringify(data))}catch{}};
const base=()=>read(baseKey),progress=()=>read(levelKey),night=()=>read(nightKey);
const name=()=>String(base().nickname||'Totodile').slice(0,20);
const dateString=t=>new Date(t).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
const achievements=[
 {id:'firstSplash',icon:'💦',title:'First Splash',description:'Splash in the river',target:1,metric:'splash'},
 {id:'berryLover',icon:'🍓',title:'Berry Lover',description:'Feed 10 berries',target:10,metric:'feed'},
 {id:'bestBuddies',icon:'💙',title:'Best Buddies',description:'Reach 100 friendship',target:100,metric:'friendship'},
 {id:'trickMaster',icon:'⭐',title:'Trick Master',description:'Unlock all 3 tricks',target:6,metric:'level'},
 {id:'nightOwl',icon:'🌙',title:'Night Owl',description:'Complete 7 nighttime routines',target:7,metric:'bedtimes'},
 {id:'butterflyHunter',icon:'🦋',title:'Butterfly Hunter',description:'Win 5 butterfly games',target:5,metric:'butterflyWin'}
];
function metric(a){if(a.metric==='friendship')return Number(progress().friendship)||0;if(a.metric==='level')return Number(progress().level)||1;if(a.metric==='bedtimes')return Number(night().bedtimes)||0;return Number(data.counts[a.metric])||0}
function add(icon,message,kind){const event={id:Date.now()+'-'+Math.random().toString(36).slice(2,7),time:Date.now(),icon,message,kind};data.events.unshift(event);if(kind)data.counts[kind]=(Number(data.counts[kind])||0)+1;checkAchievements();save();document.dispatchEvent(new Event('totodile:journalUpdated'));render()}
function checkAchievements(){let changed=false;for(const a of achievements){if(!data.achievements[a.id]&&metric(a)>=a.target){changed=true;data.achievements[a.id]=Date.now();data.events.unshift({id:'achievement-'+a.id,time:Date.now(),icon:'🏆',message:'Achievement unlocked: '+a.title,kind:'achievement'})}}if(changed)save()}
const css=document.createElement('style');css.textContent=`
.tabs{grid-template-columns:repeat(5,minmax(0,1fr))!important}.tabs button{font-size:.78rem!important;padding:10px 2px!important}@media(max-width:430px){.tabs{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
#journalPanel{background:#fff9e7;color:#42372e;border:3px solid #a88e64;border-radius:12px;padding:13px;margin:12px 0;box-shadow:inset 0 0 0 3px #f1ddb0}
#journalPanel h2{font-size:1.15rem;margin:0 0 5px}#journalPanel .journalTabs{display:flex;gap:6px;margin:12px 0;flex-wrap:wrap}
#journalPanel button{background:#9b4843;border:0;color:white;border-radius:8px;padding:9px 12px;font-weight:700;cursor:pointer}
#journalPanel button.active{background:#f4ce65;color:#553c2c}#journalPanel .journalCard{border:2px solid #dfc999;background:#fffdf3;border-radius:9px;padding:9px;margin:7px 0}
#journalPanel .journalScroll{max-height:150px;overflow:auto}#journalPanel .journalMeta{color:#786956;font-size:.79rem}
#journalPanel .journalBadge{display:flex;gap:10px;align-items:center}#journalPanel .journalBadge .big{font-size:1.8rem}
#journalPanel .journalBadge.locked{opacity:.55}#journalPanel .journalIntro{font-size:.86rem;color:#76624d;margin:4px 0}
`;document.head.appendChild(css);
const tabBar=document.querySelector('.tabs');if(!tabBar)return;
const journalTab=document.createElement('button');journalTab.textContent='📖 Journal';journalTab.dataset.tab='journalPanel';tabBar.appendChild(journalTab);
// Existing v3 tab handlers know only four panels; hide the journal when any original tab is selected.
tabBar.querySelectorAll('button:not([data-tab="journalPanel"])').forEach(b=>b.addEventListener('click',()=>{$('journalPanel').classList.add('hidden');journalTab.classList.remove('active')}));
const panel=document.createElement('section');panel.id='journalPanel';panel.className='hidden';panel.innerHTML=`<h2>📖 Adventure Journal</h2><p class="journalIntro" id="journalIntro">A record of your journey together.</p><div class="journalTabs"><button data-journal="log" class="active">Daily Log</button><button data-journal="milestones">Milestones</button><button data-journal="achievements">Achievements</button><button data-journal="garden">🌱 Garden Notes</button><button data-journal="forage">🍄 Forager's Book</button></div><div id="journalContent" class="journalScroll" aria-live="polite"></div>`;
const games=$('gamesPanel');if(games)games.after(panel);else tabBar.after(panel);
let view='log';journalTab.onclick=()=>{document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('active',b===journalTab));['habitatPanel','dexPanel','bagPanel','gamesPanel'].forEach(id=>{if($(id))$(id).classList.add('hidden')});panel.classList.remove('hidden');render()};
panel.querySelectorAll('[data-journal]').forEach(b=>b.onclick=()=>{view=b.dataset.journal;panel.querySelectorAll('[data-journal]').forEach(x=>x.classList.toggle('active',x===b));render()});
function card(container,icon,title,detail,locked=false){const item=document.createElement('div');item.className='journalCard journalBadge'+(locked?' locked':'');const big=document.createElement('span');big.className='big';big.textContent=icon;const body=document.createElement('div');const heading=document.createElement('strong');heading.textContent=title;const p=document.createElement('div');p.className='journalMeta';p.textContent=detail;body.append(heading,p);item.append(big,body);container.appendChild(item)}
function render(){if(!panel||panel.classList.contains('hidden'))return;checkAchievements();$('journalIntro').textContent=name()+' · Level '+(progress().level||1)+' · Friendship '+Math.round(progress().friendship||10)+'/100';const content=$('journalContent');content.replaceChildren();if(view==='log'){if(!data.events.length){const p=document.createElement('p');p.textContent='Your adventure begins here! Pet, feed, play, or tuck in your companion to create journal entries.';content.appendChild(p)}for(const e of data.events){card(content,e.icon,e.message,dateString(e.time))}}
else if(view==='garden'||view==='forage'){window.RiversideFieldGuides?.render(view,content)}
  else if(view==='milestones'){const milestones=[['🌱','First day together','Your journey began',base().born?new Date(Number(base().born)*86400000).toLocaleDateString():'Recorded since v3.3'],['⭐','Current level','Level '+(progress().level||1),'Friendship '+Math.round(progress().friendship||10)+'/100'],['🎩','Learned tricks',String((progress().level||1)>=6?3:(progress().level||1)>=4?2:(progress().level||1)>=2?1:0)+' of 3','Happy Hop · Spin · Water Show'],['🌙','Bedtime routines',String(night().bedtimes||0)+' completed','Tracked since v3.2']];for(const [icon,title,detail,extra] of milestones)card(content,icon,title,detail+' · '+extra)}
else{for(const a of achievements){const done=Boolean(data.achievements[a.id]);card(content,a.icon,a.title,(done?'Unlocked '+new Date(data.achievements[a.id]).toLocaleDateString():'Locked · '+Math.min(metric(a),a.target)+'/'+a.target)+' · '+a.description,!done)}}}
// Listen to existing actions after v3 handlers have processed the click.
const actions=[['napBtn','💤','Settled down for a nap!','nap'],['rewardBtn','🎁','Collected the daily berry reward!','reward'],['tuckIn','🌙','Was tucked in for bedtime!','bedtime']];
for(const [id,icon,msg,kind] of actions){const b=$(id);if(!b)continue;b.addEventListener('click',()=>{if(b.disabled)return;add(icon,name()+' '+msg,kind)},true)}
  const careMessages={pet:['💙','Got some gentle pets!'],brush:['🪮','Had a good brushing!'],bathe:['🫧','Enjoyed a bubbly bath!'],play:['🎾','Played together!']};
  document.addEventListener('totodile:careCompleted',e=>{const mode=e.detail&&e.detail.mode;const entry=careMessages[mode];if(entry)add(entry[0],name()+' '+entry[1],mode)});
document.querySelectorAll('[data-berry]').forEach(b=>b.addEventListener('click',()=>{if(b.disabled)return;add('🍓',name()+' ate a '+b.dataset.berry+' Berry!','feed')},true));
for(const [id,title] of [['trickHop','Happy Hop'],['trickSpin','Spin'],['trickSplash','Water Show']]){const b=$(id);if(b)b.addEventListener('click',()=>{if(!b.disabled)add('⭐',name()+' performed '+title+'!','trick')},true)}
const status=$('gameStatus');if(status){let last='';new MutationObserver(()=>{const t=status.textContent||'';if(t===last)return;last=t;if(t.includes('Reward earned!')){add('🏆',name()+' won a minigame!','gameWin');if(gameType==='butterfly'){data.counts.butterflyWin=(Number(data.counts.butterflyWin)||0)+1;checkAchievements();save()}}}).observe(status,{subtree:true,childList:true,characterData:true})}
let gameType='';for(const [id,type] of [['butterGame','butterfly'],['waterGame','water']]){const b=$(id);if(b)b.addEventListener('click',()=>{gameType=type},true)}
// Record ambient river splashes only when the existing v3 message actually changes to Splash splash!
const message=$('message');if(message){let last='';new MutationObserver(()=>{const t=message.textContent||'';if(t===last)return;last=t;if(t.includes('Splash splash!'))add('💦',name()+' splashed in the river!','splash')}).observe(message,{childList:true,subtree:true,characterData:true})}
  document.addEventListener('totodile:underwaterReward',event=>{const d=event.detail||{};const type=d.mode==='fish'?'fishing chase':'treasure hunt';add(d.mode==='fish'?'🎣':'🗝️',name()+' completed an underwater '+type+' ('+(Number(d.score)||0)+' finds) and discovered '+(d.item||'a reward')+'!','adventure');});
checkAchievements();save();
})();
