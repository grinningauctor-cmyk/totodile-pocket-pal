/* Totodile Pocket Pal v3.6 - underwater chase and riverbed exploration */
(()=>{'use strict';
const $=id=>document.getElementById(id),hab=$('habitat'),panel=$('adventurePanel'),pet=$('pet');if(!hab||!panel||!pet)return;
const KEY='totodile-pocket-adventures-v35',JOURNAL='totodile-pocket-journal-v33',PROGRESS='totodile-pocket-progression-v31';
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const css=document.createElement('style');css.textContent=`
#underwaterScene{position:absolute;inset:0;background:#086d99 url('underwater.png') center/100% 100% no-repeat;z-index:9;overflow:hidden;touch-action:manipulation}
#underwaterScene .fish{position:absolute;width:50px;height:36px;border:0;background:transparent;font-size:28px;filter:drop-shadow(2px 3px 1px #003e5a77);cursor:pointer;touch-action:manipulation}
#underwaterScene .fish img{width:100%;height:100%;object-fit:contain;image-rendering:pixelated;pointer-events:none}#underwaterScene .fish.selected{filter:drop-shadow(0 0 8px #fff)}
#underwaterScene .swimmer{position:absolute;width:92px;height:92px;image-rendering:pixelated;pointer-events:none;filter:drop-shadow(0 4px 2px #003b4a77)}
#underwaterScene .bubbles{position:absolute;font-size:25px;pointer-events:none;animation:bubbleRise 1s ease-out forwards}
#underwaterScene .clue{position:absolute;width:66px;height:60px;border:2px solid #c9d6bc;border-radius:12px;background:#345e67dd;color:white;font-size:30px;cursor:pointer}
#underwaterScene .clue.revealed{background:#f4db91;color:#4a3d26}
#underwaterScene .hud{position:absolute;top:7px;left:7px;right:7px;display:flex;justify-content:space-between;align-items:center;gap:8px;color:white;font-weight:bold;text-shadow:1px 2px #123d5d;pointer-events:none}
#underwaterScene .hud button{pointer-events:auto;border:2px solid white;border-radius:8px;background:#a83142;color:white;padding:6px 9px;cursor:pointer}
#adventurePanel .difficultyRow{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}
#adventurePanel .difficultyRow select{padding:8px;border:2px solid #7c8b86;border-radius:8px;background:white}
@keyframes bubbleRise{to{opacity:0;transform:translateY(-65px) scale(1.6)}}
`;document.head.appendChild(css);
const row=document.createElement('div');row.className='difficultyRow';row.innerHTML='<label for="adventureDifficulty">Difficulty</label><select id="adventureDifficulty"><option value="normal" selected>Normal</option><option value="relaxed">Relaxed</option><option value="challenge">Challenge</option></select><span>🐊 Tap a fish and watch Totodile chase it!</span>';
const controls=panel.querySelector('.adventureRow');if(controls)controls.after(row);
const settings={relaxed:{duration:70,speed:.65,dodge:0,goal:3},normal:{duration:45,speed:1.1,dodge:.12,goal:3},challenge:{duration:30,speed:1.7,dodge:.3,goal:4}};
let session=null,raf=0,scene=null,swimmer=null,fish=[],clues=[],target=null,score=0,endAt=0,lastTime=0,mode='',sx=0,sy=0,attackUntil=0,visualUntil=0,visualMode='',visualStart=0,face='right',lastX=0,lastY=0,queuedCheer=false;
  const artRoot='fishing-sprites/';const fishArt=["Whiscash_Catfish_Sprite.webp", "Basculin_RED_Piranha_Sprite.webp", "Feebas_Fish_Sprite.webp", "Goldeen_Goldfish_Sprite.webp", "Baroach_Fish_Sprite.webp", "Magikarp_Fish_Sprite.webp", "Poliwag_Tadpool_Sprite.webp", "Lotad_LilypadFrog_Sprite.webp"];
  const cycles={right:[120,140,300,160],left:[120,140,300,160],up:[120,140,300,160],down:[120,140,260,140,160],turn_left:[260,200,170,170,220,320],turn_right:[260,200,170,170,220,320],chomp:[180,130,110,160,220],escape:[160,500,240],cheer:[220,300]};
  function pose(group,elapsed){const times=cycles[group];if(!times)return artRoot+'float.png';const total=times.reduce((a,b)=>a+b,0);let t=Math.max(0,elapsed)%total;for(let i=0;i<times.length;i++){if(t<times[i])return artRoot+group+'_'+String(i+1).padStart(2,'0')+'.png';t-=times[i]}return artRoot+group+'_01.png'}
  function visual(type,now){visualMode=type;visualStart=now;visualUntil=now+cycles[type].reduce((a,b)=>a+b,0)}
const random=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function dimensions(){return {w:hab.clientWidth,h:hab.clientHeight}}
function bubble(x,y){if(!scene)return;const e=document.createElement('span');e.className='bubbles';e.textContent='◌ ◦';e.style.left=x+'px';e.style.top=y+'px';scene.appendChild(e);setTimeout(()=>e.remove(),1100)}
function status(t){$('adventureStatus').textContent=t}
function renderInventory(){const s=read(KEY);const grid=$('adventureInventory');if(!grid)return;grid.replaceChildren();const names={fish:'🐟 Fish',shinyFish:'✨ Sparkling fish',pebbles:'🪨 Pebbles',shells:'🐚 Shells',treasure:'🧰 Treasure'};for(const [k,label] of Object.entries(names)){const span=document.createElement('span');span.textContent=label+': '+(s.inventory?.[k]||0);grid.appendChild(span)}}
function reward(){const s=read(KEY);if(!s.inventory)s.inventory={};if(!s.stats)s.stats={};let result='';if(mode==='fish'){s.stats.fishing=(s.stats.fishing||0)+1;if(Math.random()<.15){s.inventory.shinyFish=(s.inventory.shinyFish||0)+1;result='✨ Sparkling fish'}else{s.inventory.fish=(s.inventory.fish||0)+1;result='🐟 River fish'}}else{s.stats.treasures=(s.stats.treasures||0)+1;const r=Math.random();const k=r<.15?'treasure':r<.55?'shells':'pebbles';s.inventory[k]=(s.inventory[k]||0)+1;result={treasure:'🧰 Treasure chest',shells:'🐚 Shell',pebbles:'🪨 River stone'}[k]}save(KEY,s);
 document.dispatchEvent(new CustomEvent('totodile:underwaterReward',{detail:{mode,score,xp:15+Math.min(score,10)*3,friendship:3+Math.min(score,10),item:result}}));
 renderInventory();return result}
function cleanup(){cancelAnimationFrame(raf);raf=0;if(scene)scene.remove();scene=null;swimmer=null;fish=[];clues=[];target=null;pet.style.visibility='';$('goFishing').disabled=false;$('huntTreasure').disabled=false;session=null;visualUntil=0;visualMode='';queuedCheer=false}
function finish(won){if(!session)return;const caught=score;const item=caught>0?reward():'';cleanup();status(caught>0?'🏆 Adventure complete! '+caught+' discoveries. Found '+item+'.':'Adventure ended with no discoveries. Totodile returns to the riverbank.');}
function createScene(){scene=document.createElement('div');scene.id='underwaterScene';const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<span id="underwaterScore">0 caught</span><span id="underwaterTime">45s</span><button id="underwaterExit">Exit</button>';scene.appendChild(hud);hab.appendChild(scene);$('underwaterExit').onclick=()=>finish(false);swimmer=document.createElement('img');swimmer.className='swimmer';swimmer.src=artRoot+'float.png';swimmer.alt='Swimming Totodile';scene.appendChild(swimmer);pet.style.visibility='hidden';sx=12;sy=dimensions().h*.53}
function spawnFish(){const d=dimensions(),f={x:random(65,Math.max(66,d.w-75)),y:random(75,Math.max(76,d.h-65)),vx:random(.45,1.1)*(Math.random()<.5?-1:1),vy:random(-.35,.35),el:document.createElement('button'),active:true};f.el.className='fish';f.el.type='button';const species=fishArt[Math.floor(Math.random()*fishArt.length)];f.el.dataset.species=species;const img=document.createElement('img');img.src=artRoot+species;img.alt=species.split('_')[0];f.el.appendChild(img);f.el.setAttribute('aria-label','Select fish for Totodile to chase');f.el.onclick=()=>{if(!session||target)return;target=f;f.el.classList.add('selected');status('Totodile is swimming after the fish!')};scene.appendChild(f.el);fish.push(f)}
function spawnClues(){const d=dimensions();for(let i=0;i<12;i++){ const c={x:random(25,Math.max(26,d.w-90)),y:random(95,Math.max(96,d.h-75)),hits:0,el:document.createElement('button'),done:false};c.el.type='button';c.el.className='clue';c.el.textContent='🪨';c.el.setAttribute('aria-label','Investigate riverbed rock');c.el.onclick=()=>{if(!session||target||c.done)return;target=c;status('Totodile swims over to investigate...')};scene.appendChild(c.el);clues.push(c)}}
function begin(which){if(session)return;mode=which;session=settings[$('adventureDifficulty').value]||settings.normal;score=0;endAt=performance.now()+session.duration*1000;lastTime=performance.now();createScene();if(which==='fish')for(let i=0;i<4;i++)spawnFish();else spawnClues();$('goFishing').disabled=true;$('huntTreasure').disabled=true;status(which==='fish'?'Tap a moving fish, then watch Totodile swim and chomp!':'Tap rocks to send Totodile investigating. Some need two visits!');raf=requestAnimationFrame(tick)}
function tick(now){if(!session)return;const dt=Math.min(40,Math.max(0,now-lastTime))/16.67;lastTime=now;const d=dimensions(),remaining=Math.max(0,Math.ceil((endAt-now)/1000));$('underwaterTime').textContent=remaining+'s';$('underwaterScore').textContent=score+(mode==='fish'?' fish':' discoveries');if(now>=endAt){finish(true);return}
 if(mode==='fish')for(const f of fish){if(!f.active)continue;f.x+=f.vx*session.speed*dt;f.y+=f.vy*session.speed*dt;if(f.x<8||f.x>d.w-55)f.vx*=-1;if(f.y<65||f.y>d.h-35)f.vy*=-1;f.x=clamp(f.x,8,d.w-55);f.y=clamp(f.y,65,d.h-35);f.el.style.left=f.x+'px';f.el.style.top=f.y+'px'}
 else for(const c of clues){c.el.style.left=c.x+'px';c.el.style.top=c.y+'px'}
 if(target){const dx=target.x-sx,dy=target.y-sy,dist=Math.hypot(dx,dy),step=4.4*dt;if(dist>step+18){sx+=dx/dist*step;sy+=dy/dist*step}else{sx=target.x-15;sy=target.y-18;if(mode==='fish'){if(Math.random()<session.dodge){visual('escape',now);bubble(target.x,target.y);target.vx*=-1;status('The fish dodged! Try another!')}else{score++;visual('chomp',now);queuedCheer=true;bubble(target.x,target.y);target.active=false;target.el.remove();fish=fish.filter(f=>f!==target);spawnFish();status('CHOMP! Totodile caught a fish!')}}else{target.hits++;bubble(target.x,target.y);if(target.hits>=2){target.done=true;target.el.textContent='✨';target.el.classList.add('revealed');target.el.disabled=true;score++;status('A discovery under the rock!')}else{target.el.textContent='🔍';status('A clue! Investigate that rock again!')}}target=null;attackUntil=now+400;}}
 swimmer.style.left=sx+'px';swimmer.style.top=sy+'px';swimmer.style.transform='none';
   if(mode==='fish'){
     let group=face;
     if(target){const dx=target.x-sx,dy=target.y-sy;if(Math.abs(dy)>Math.abs(dx)*1.25)group=dy<0?'up':'down';else group=dx<0?'left':'right';
       if((face==='left'&&group==='right')||(face==='right'&&group==='left')){visual(group==='left'?'turn_left':'turn_right',now)}face=group;}
     if(now>=visualUntil&&queuedCheer){queuedCheer=false;visual('cheer',now)}
     if(now<visualUntil)swimmer.src=pose(visualMode,now-visualStart);
     else if(target)swimmer.src=pose(group,now);
     else{swimmer.src=artRoot+'float.png';swimmer.style.top=(sy+Math.round(Math.sin(now/310)*2))+'px'}
   }else swimmer.src=artRoot+'float.png';
   raf=requestAnimationFrame(tick)}
$('goFishing').onclick=()=>begin('fish');$('huntTreasure').onclick=()=>begin('treasure');
// Existing v3.5 save export/import buttons are retained unchanged.
renderInventory();
})();
