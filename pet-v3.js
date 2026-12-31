(()=>{'use strict';
const $=id=>document.getElementById(id),hab=$('habitat'),pet=$('pet'),butterfly=$('butterfly'),fx=$('effects');
const frames={resting:1,personality:1,idle:3,blink:3,walk:4,run:6,dance:8,sleep:4,click:4,yawn:4,jump:4,water_gun:6};
  // Approved eight-direction walking art. All other actions retain the existing engine.
  const walkSpritePaths=['walk-sprites/totodile_001_walking_straight.png','walk-sprites/totodile_002_walking_straight.png','walk-sprites/totodile_003_walking_straight.png','walk-sprites/totodile_004_walking_away.png','walk-sprites/totodile_005_walking_away.png','walk-sprites/totodile_006_walking_away.png','walk-sprites/totodile_007_walking_away-to-the-left.png','walk-sprites/totodile_008_walking_away-to-the-left.png','walk-sprites/totodile_009_walking_away-to-the-left.png','walk-sprites/totodile_010_walking_away-to-the-right.png','walk-sprites/totodile_011_walking_away-to-the-right.png','walk-sprites/totodile_012_walking_away-to-the-right.png','walk-sprites/totodile_013_walking_left.png','walk-sprites/totodile_014_walking_left.png','walk-sprites/totodile_015_walking_left.png','walk-sprites/totodile_016_walking_right.png','walk-sprites/totodile_017_walking_right.png','walk-sprites/totodile_018_walking_right.png','walk-sprites/totodile_019_walking_straight-to-the-left.png','walk-sprites/totodile_020_walking_straight-to-the-left.png','walk-sprites/totodile_021_walking_straight-to-the-left.png','walk-sprites/totodile_022_walking_straight-to-the-right.png','walk-sprites/totodile_023_walking_straight-to-the-right.png','walk-sprites/totodile_024_walking_straight-to-the-right.png'];
  let walkStarted=Date.now(),walkHeading=0;
  function walkingDirection(){return walkHeading;}
function walkRunIndex(){return Math.floor((Date.now()-walkStarted)/90)%6;}
function walkRunHeight(){return mode==='walk'&&walkingDirection()===5?[0,2,1,0,2,1][walkRunIndex()]:0;}
  function captureWalkHeading(){const angle=Math.atan2(ty-y,tx-x);const sector=(Math.round(angle/(Math.PI/4))+8)%8;walkHeading=[5,7,0,6,4,2,1,3][sector];}


// Stage 2: approved personality pose playback, integrated into the existing pet engine.
const personalityClips={"climb":{"frames":["action-sprites/totodile_079_top-backview_climbing1.png","action-sprites/totodile_080_top-backview_climbing2.png","action-sprites/totodile_079_top-backview_climbing1.png","action-sprites/totodile_080_top-backview_climbing2.png"],"durations":[300,300,300,450]},"stumble":{"frames":["action-sprites/totodile_074_pushed-back_position1.png","action-sprites/totodile_075_pushed-back_position2.png","action-sprites/totodile_074_pushed-back_position1.png"],"durations":[220,340,650]},"scratch_side":{"frames":["action-sprites/totodile_052_side_1position_slash.png","action-sprites/totodile_054_side_2position_slash.png","action-sprites/totodile_052_side_1position_slash.png"],"durations":[180,260,650]},"scratch_back":{"frames":["action-sprites/totodile_063_idle_back.png","action-sprites/totodile_050_back_1position_slash.png","action-sprites/totodile_051_back_2position_slash.png","action-sprites/totodile_063_idle_back.png"],"durations":[320,140,220,650]},"scratch_full_left":{"frames":["action-sprites/totodile_048_left_1position_slash.png","action-sprites/totodile_049_left_2position_slash.png","action-sprites/totodile_048_left_1position_slash.png"],"durations":[180,260,650]},"scratch_left":{"frames":["action-sprites/totodile_061_idle_slight-left.png","action-sprites/totodile_045_slight-left_1position_slash.png","action-sprites/totodile_047_slight-left_2position_slash.png","action-sprites/totodile_061_idle_slight-left.png"],"durations":[320,140,220,650]},"scratch_front":{"frames":["action-sprites/totodile_060_idle_front.png","action-sprites/totodile_042_front_1position_slash.png","action-sprites/totodile_044_front_2position_slash.png","action-sprites/totodile_060_idle_front.png"],"durations":[320,140,220,650]},"jump_big":{"frames":["action-sprites/totodile_071_backview_arm-raised.png","action-sprites/totodile_072_backview_jumping_in-air.png","action-sprites/totodile_073_backview_falling_in-air.png","action-sprites/totodile_063_idle_back.png"],"durations":[260,280,240,700],"heights":[0,16,8,0]},"side_rest":{"frames":["sleep-sprites/totodile_095_side-view-left_falling1.png","sleep-sprites/totodile_096_side-view-left_sleeping.png","sleep-sprites/totodile_096_side-view-left_sleeping.png","sleep-sprites/totodile_095_side-view-left_falling1.png"],"durations":[250,600,800,450]},"sleepy_roll":{"frames":["sleep-sprites/totodile_097_backview_laying-flat.png","sleep-sprites/totodile_101_backview_laying-slight-right.png","sleep-sprites/totodile_097_backview_laying-flat.png"],"durations":[750,850,750]},"sit_stand":{"frames":["sleep-sprites/totodile_092_backview_looking-straight.png","sleep-sprites/totodile_093_backview_sitting-down.png","sleep-sprites/totodile_093_backview_sitting-down.png","sleep-sprites/totodile_092_backview_looking-straight.png"],"durations":[400,650,450,650]},"wake":{"frames":["sleep-sprites/totodile_057_sleeping-on-back_getting-up_position1.png","sleep-sprites/totodile_058_sleeping-on-back_getting-up_position2.png","sleep-sprites/totodile_059_sleeping-on-back_getting-up_position3.png"],"durations":[240,240,450]},"look_front":{"frames":["personality-sprites/totodile_060_idle_front.png","personality-sprites/totodile_032_looking-up_front.png","personality-sprites/totodile_060_idle_front.png","personality-sprites/totodile_033_loking-down_front.png","personality-sprites/totodile_060_idle_front.png"],"durations":[650,650,400,600,850]},"look_left":{"frames":["personality-sprites/totodile_060_idle_front.png","personality-sprites/totodile_067_looking left.png","personality-sprites/totodile_060_idle_front.png"],"durations":[750,700,850]},"look_slight_left":{"frames":["personality-sprites/totodile_061_idle_slight-left.png","personality-sprites/totodile_034_looking-up_slight-left.png","personality-sprites/totodile_061_idle_slight-left.png","personality-sprites/totodile_035_looking-down_slight-left.png","personality-sprites/totodile_061_idle_slight-left.png"],"durations":[650,650,400,600,850]},"look_back":{"frames":["personality-sprites/totodile_063_idle_back.png","personality-sprites/totodile_040_looking-up_back.png","personality-sprites/totodile_063_idle_back.png","personality-sprites/totodile_041_looking-down_back.png","personality-sprites/totodile_063_idle_back.png"],"durations":[700,650,450,650,900]},"look_back_right":{"frames":["personality-sprites/totodile_063_idle_back.png","personality-sprites/totodile_070_backview_looking-right.png","personality-sprites/totodile_063_idle_back.png"],"durations":[750,750,900]},"wave":{"frames":["personality-sprites/totodile_068_waving_position1.png","personality-sprites/totodile_069_waving_position2.png","personality-sprites/totodile_068_waving_position1.png","personality-sprites/totodile_069_waving_position2.png"],"durations":[260,260,260,450]},"cheer":{"frames":["personality-sprites/totodile_060_idle_front.png","personality-sprites/totodile_076_yelling_frontview_position1.png","personality-sprites/totodile_081_yelling_frontview_position2.png","personality-sprites/totodile_076_yelling_frontview_position1.png","personality-sprites/totodile_060_idle_front.png"],"durations":[250,180,340,180,650]},"crouch":{"frames":["personality-sprites/totodile_060_idle_front.png","personality-sprites/totodile_084_frontview_couching.png","personality-sprites/totodile_060_idle_front.png"],"durations":[600,550,800]},"sad":{"frames":["personality-sprites/totodile_061_idle_slight-left.png","personality-sprites/totodile_102_sideview-left_sad.png","personality-sprites/totodile_061_idle_slight-left.png"],"durations":[600,1100,750]}};
let personalityClip=null,personalityStarted=0;
function playPersonality(name){
 const clip=personalityClips[name];if(!clip||game||drag)return false;
 vx=vy=0;turnUntil=0;wiggle=0;
 personalityClip=clip;personalityStarted=Date.now();
 setMode('personality',clip.durations.reduce((a,b)=>a+b,0));render();return true;
}
function personalitySprite(){
 if(!personalityClip)return 'personality-sprites/totodile_060_idle_front.png';
 let elapsed=Date.now()-personalityStarted;
 for(let i=0;i<personalityClip.durations.length;i++){
  if(elapsed<personalityClip.durations[i])return personalityClip.frames[i];
  elapsed-=personalityClip.durations[i];
 }
 return personalityClip.frames[personalityClip.frames.length-1];
}


// Cache approved art in the background. Image decoding does not affect saved state.
function preloadApprovedSprites(){
 const paths=[...walkSpritePaths];
 for(const c of Object.values(legacyVisuals))for(const path of c.paths)paths.push(path);
 for(const clip of Object.values(personalityClips))for(const path of clip.frames)paths.push(path);
 for(const path of new Set(paths)){const image=new Image();image.src=path;}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',preloadApprovedSprites,{once:true});else preloadApprovedSprites();

// Stage 5.1: legacy mode replacements using existing approved transparent art.
// The sequence timing is presentation-only; game action durations and rewards stay unchanged.
  // Stage 2C approved presentation-only animation clips. Preserve pet state and rewards.
  const legacyVisuals={
   idle:{paths:['personality-sprites/totodile_060_idle_front.png'],ms:650},
   blink:{paths:['personality-sprites/totodile_060_idle_front.png','stage2c-sprites/Totodile_060_Closed_Eyes.png','personality-sprites/totodile_060_idle_front.png'],durations:[160,110,180],once:true},
   run:{paths:['Run_01.png','Run_02.png','Run_03.png','Run_04.png','Run_05.png','Run_06.png'].map(p=>'stage2c-sprites/'+p),durations:[90,90,90,90,90,90],heights:[0,2,1,0,2,1]},
   dance:{paths:['personality-sprites/totodile_060_idle_front.png','personality-sprites/totodile_076_yelling_frontview_position1.png','personality-sprites/totodile_081_yelling_frontview_position2.png','personality-sprites/totodile_076_yelling_frontview_position1.png'],ms:190},
   click:{paths:['personality-sprites/totodile_068_waving_position1.png','personality-sprites/totodile_069_waving_position2.png'],ms:260},
   yawn:{paths:Array.from({length:7},(_,i)=>'stage2c-sprites/Yawn_'+String(i+1).padStart(2,'0')+'.png'),durations:[250,180,180,380,250,180,350],once:true},
   jump:{paths:['action-sprites/totodile_071_backview_arm-raised.png','action-sprites/totodile_072_backview_jumping_in-air.png','action-sprites/totodile_073_backview_falling_in-air.png','action-sprites/totodile_063_idle_back.png'],ms:270,heights:[0,16,8,0]},
   water_gun:{paths:Array.from({length:5},(_,i)=>'stage2c-sprites/Totodile_Water_Show_Front_'+String(i+1).padStart(2,'0')+'.png'),durations:[100,110,180,120,170],once:true},
   sleep:{paths:['sleep-sprites/totodile_055_sleeping-on-back_breath-in.png','sleep-sprites/totodile_056_sleeping-on-back_breath-out.png'],ms:650}
  };
let legacyStarted=Date.now();
function legacyIndex(){const c=legacyVisuals[mode];if(!c)return 0;const elapsed=Date.now()-legacyStarted;if(!c.durations)return Math.floor(elapsed/c.ms)%c.paths.length;const total=c.durations.reduce((a,b)=>a+b,0);let t=c.once?Math.min(elapsed,total-1):elapsed%total;for(let i=0;i<c.durations.length;i++){if(t<c.durations[i])return i;t-=c.durations[i]}return c.paths.length-1;}
function legacySprite(){const c=legacyVisuals[mode];return c.paths[legacyIndex()];}
function legacyHeight(){const c=legacyVisuals[mode];return c&&c.heights?c.heights[legacyIndex()]:0;}

// Stage 3: approved sleeping cycles. Breath timing is independent of the 110ms game tick.
const restSprites={"25": "sleep-sprites/totodile_025_siting-up_Sleeping_breath-in.png", "26": "sleep-sprites/totodile_026_siting-up_Sleeping_breath-out.png", "55": "sleep-sprites/totodile_055_sleeping-on-back_breath-in.png", "56": "sleep-sprites/totodile_056_sleeping-on-back_breath-out.png"};
let restStarted=0,restKind='back';
function beginRest(duration=4800){
 restKind=Math.random()<.5?'back':'sitting';restStarted=Date.now();
 vx=vy=0;turnUntil=0;setMode('resting',duration);render();
}
function restSprite(){
 const phase=Math.floor((Date.now()-restStarted)/650)%2;
 return restKind==='back'?restSprites[phase?56:55]:restSprites[phase?26:25];
}


function personalityHeight(){
 if(!personalityClip||!personalityClip.heights)return 0;
 let elapsed=Date.now()-personalityStarted;
 for(let i=0;i<personalityClip.durations.length;i++){
  if(elapsed<personalityClip.durations[i])return personalityClip.heights[i];
  elapsed-=personalityClip.durations[i];
 }
 return 0;
}

const BERRY_TYPES=['oran','pecha','sitrus','cheri','chesto','rawst','lum'];const berryTotal=bag=>BERRY_TYPES.reduce((n,k)=>n+(Number(bag[k])||0),0);
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const key='totodile-pocket-v1';let old={};try{old=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
const s={happy:80,energy:80,full:70,berries:5,lastReward:'',born:Math.floor(Date.now()/86400000),lastSeen:Date.now(),nickname:'Totodile',bag:null,...old};
for(const k of ['happy','energy','full'])s[k]=Math.max(0,Math.min(100,Number(s[k])||0));s.berries=Math.max(0,Math.floor(Number(s.berries)||0));
// Migration: preserve old berry count by converting to Oran berries exactly once.
if(!s.bag||typeof s.bag!=='object')s.bag={oran:s.berries,pecha:0,sitrus:0};
for(const k of BERRY_TYPES)s.bag[k]=Math.max(0,Math.floor(Number(s.bag[k])||0));
const absence=Math.max(0,Math.min(24,(Date.now()-Number(s.lastSeen||Date.now()))/3600000));s.full=Math.max(0,s.full-absence*2);s.energy=Math.min(100,s.energy+absence*3);
let x=45,y=180,vx=0,vy=0,tx=45,ty=180,mode='idle',activity='',until=0,frame=0,face=1,nextFace=1,turnUntil=0,drag=false,ox=0,oy=0,butterTime=0,lastDecay=Date.now(),wiggle=0;
let game=null,targets=[],gameEnd=0,gameScore=0,lastSpawn=0;
const save=()=>{s.lastSeen=Date.now();s.berries=berryTotal(s.bag);try{localStorage.setItem(key,JSON.stringify(s))}catch{}};
const say=text=>{$('message').textContent=text};const bound=()=>({w:Math.max(0,hab.clientWidth-96),h:Math.max(0,hab.clientHeight-96)});
function setMode(m,duration,act=''){mode=frames[m]?m:'idle';frame=0;if(mode==='walk')walkStarted=Date.now();legacyStarted=Date.now();if(mode!=='personality')personalityClip=null;until=Date.now()+duration;activity=act}
function render(){const b=bound();x=Math.max(0,Math.min(b.w,x));y=Math.max(0,Math.min(b.h,y));pet.style.left=(mode==='water_gun'?x+12:x)+'px';pet.style.top=y+'px';pet.style.width=mode==='water_gun'?'148px':'96px';pet.style.height='96px';pet.style.transform=`scaleX(${(mode==='walk'||mode==='personality'||mode==='resting'||legacyVisuals[mode])?1:face}) rotate(${wiggle}deg) translateY(${-personalityHeight()-legacyHeight()-walkRunHeight()}px)`;const src=mode==='resting'?restSprite():mode==='personality'?personalitySprite():mode==='walk'?(walkingDirection()===5?legacyVisuals.run.paths[walkRunIndex()]:walkSpritePaths[walkingDirection()*3+(Math.floor((Date.now()-walkStarted)/170)%3)]):legacyVisuals[mode]?legacySprite():'frames/'+mode+'/'+String(frame%frames[mode]).padStart(2,'0')+'.png';if(pet.getAttribute('src')!==src)pet.setAttribute('src',src);
 const setText=(el,value)=>{const text=String(value);if(el.textContent!==text)el.textContent=text};
 const setDisabled=(el,value)=>{if(el.disabled!==value)el.disabled=value};
 for(const k of ['happy','energy','full']){const input=$(k);if(Number(input.value)!==s[k])input.value=s[k];setText($(k+'Val'),Math.round(s[k]))}
 setText($('petName'),(s.nickname||'Totodile').toUpperCase());setText($('berries'),'🍓 '+berryTotal(s.bag));
 for(const k of BERRY_TYPES){setText($(k+'Count'),s.bag[k]);setDisabled(document.querySelector('[data-berry="'+k+'"]'),s.bag[k]===0)}
 const claimed=s.lastReward===today();setDisabled($('rewardBtn'),claimed);setText($('rewardBtn'),claimed?'✓ Claimed':'🎁 Daily');
 setText($('mood'),mode==='sleep'?'Napping 💤':activity==='pond'?'Splashing in the river':activity==='butterfly'?'Chasing butterflies':s.full<25?'Hungry':s.happy<30?'Needs attention':'Exploring the riverbank');}

function action(m,d,text){vx=vy=0;turnUntil=0;setMode(m,d);say(text);save();render()}
function moveTo(nx,ny,act){const b=bound();tx=Math.max(0,Math.min(b.w,nx));ty=Math.max(0,Math.min(b.h,ny));captureWalkHeading();nextFace=tx>x?-1:1;if(nextFace!==face){turnUntil=Date.now()+250;setMode('idle',250,act)}else{turnUntil=0;setMode('walk',6500,act)}}
function splash(){for(let i=0;i<24;i++){const e=document.createElement('span');e.className=i<17?'drop':'ripple';e.style.left=(x+48+(Math.random()-.5)*65)+'px';e.style.top=(y+70+(Math.random()-.5)*20)+'px';e.style.setProperty('--dx',((Math.random()-.5)*170)+'px');e.style.setProperty('--dy',(-20-Math.random()*110)+'px');fx.appendChild(e);setTimeout(()=>e.remove(),1500)}}
function arrive(){vx=vy=0;turnUntil=0;if(activity==='pond'){splash();s.happy=Math.min(100,s.happy+3);say('Splash splash!');setMode('water_gun',1300,'pond')}else if(activity==='butterfly'){s.happy=Math.min(100,s.happy+2);say('Almost caught it!');playPersonality('jump_big')}else setMode('idle',900)}
function choose(){if(game)return;const r=Math.random(),b=bound();if(mode==='resting'){playPersonality('wake');return}if(s.energy<18){s.energy=Math.min(100,s.energy+12);beginRest(4800);return}if(r<.22)moveTo(b.w*.75,b.h*.66,'pond');else if(r<.45)moveTo(b.w*.48+Math.sin(butterTime)*b.w*.2,b.h*.15,'butterfly');else if(r<.74)moveTo(Math.random()*b.w,40+Math.random()*Math.max(1,b.h-55),'wander');else if(Math.random()<.12)playPersonality(['scratch_front','scratch_left','scratch_back','stumble','jump_big'][Math.floor(Math.random()*5)]);else if(Math.random()<.72)playPersonality(['look_front','look_left','look_slight_left','look_back','look_back_right','crouch','sad','sit_stand','sleepy_roll','side_rest'][Math.floor(Math.random()*10)]);else {const next=['idle','blink','jump','dance','yawn'][Math.floor(Math.random()*5)];setMode(next,next==='blink'?450:next==='yawn'?1770:1300)}}
// Controls and original save data.
$('petBtn').onclick=()=>{s.happy=Math.min(100,s.happy+4);action('click',850,(s.nickname||'Totodile')+' loves the pets! 💙')};
$('brushBtn').onclick=()=>{s.happy=Math.min(100,s.happy+6);action('dance',1300,'All brushed and shiny! ✨')};
$('bathBtn').onclick=()=>{s.happy=Math.min(100,s.happy+8);s.energy=Math.max(0,s.energy-2);splash();action('water_gun',1600,'Bubble bath time! 🫧')};
$('playBtn').onclick=()=>{if(s.energy<10)return say('Too tired. Try a nap!');s.energy=Math.max(0,s.energy-12);s.full=Math.max(0,s.full-5);s.happy=Math.min(100,s.happy+16);action('dance',1800,'Happy dance! 🎉');playPersonality('cheer')};
$('napBtn').onclick=()=>{s.energy=Math.min(100,s.energy+25);action('sleep',3600,'Sweet dreams!');beginRest(4800)};
$('rewardBtn').onclick=()=>{if(s.lastReward===today())return;s.lastReward=today();s.bag.oran+=1;s.bag.pecha+=1;s.bag.sitrus+=1;s.happy=Math.min(100,s.happy+5);action('dance',1700,'Daily reward: one of each berry! 🍓')};
const effects={oran:[20,3,0],pecha:[5,16,0],sitrus:[15,4,12],cheri:[6,8,0],chesto:[3,0,15],rawst:[10,6,0],lum:[12,10,5]};document.querySelectorAll('[data-berry]').forEach(btn=>btn.onclick=()=>{const k=btn.dataset.berry;if(s.bag[k]<1)return;s.bag[k]--;const [f,h,e]=effects[k];s.full=Math.min(100,s.full+f);s.happy=Math.min(100,s.happy+h);s.energy=Math.min(100,s.energy+e);action('click',1100,'Yum! '+k.charAt(0).toUpperCase()+k.slice(1)+' Berry!')});
$('nickname').value=s.nickname||'Totodile';$('saveName').onclick=()=>{const name=$('nickname').value.trim().slice(0,20);if(!name)return say('Enter a nickname first.');s.nickname=name;save();render();say('Hello, '+name+'! 💙')};
const panels=['habitatPanel','dexPanel','bagPanel','gamesPanel'];document.querySelectorAll('[data-tab]').forEach(btn=>btn.onclick=()=>{panels.forEach(id=>$(id).classList.toggle('hidden',id!==btn.dataset.tab));document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b===btn))});
pet.addEventListener('pointerdown',e=>{if(game)return;drag=true;pet.setPointerCapture(e.pointerId);const r=hab.getBoundingClientRect();ox=e.clientX-r.left-x;oy=e.clientY-r.top-y;e.preventDefault()});pet.addEventListener('pointermove',e=>{if(!drag)return;const r=hab.getBoundingClientRect();x=e.clientX-r.left-ox;y=e.clientY-r.top-oy;render()});pet.addEventListener('pointerup',()=>{if(!drag)return;drag=false;s.happy=Math.min(100,s.happy+2);action('click',850,'A friendly wave!')});pet.addEventListener('pointercancel',()=>drag=false);
// Pixel butterfly, drawn on the canvas with symmetric wings.
const ctx=butterfly.getContext('2d');function drawButterfly(t){ctx.clearRect(0,0,20,20);const flap=Math.floor(t*8)%2;const color=['#35265e','#a75cdb','#f2b6ff','#ffe795'];const cells=flap?[[4,5,2,4,1],[2,7,4,4,2],[3,11,4,3,1]]:[[3,3,4,5,1],[1,7,6,4,2],[3,11,4,4,1]];for(const [xx,yy,w,h,c] of cells){ctx.fillStyle=color[0];ctx.fillRect(xx-1,yy-1,w+2,h+2);ctx.fillRect(20-xx-w-1,yy-1,w+2,h+2);ctx.fillStyle=color[c];ctx.fillRect(xx,yy,w,h);ctx.fillRect(20-xx-w,yy,w,h)}ctx.fillStyle='#2a2445';ctx.fillRect(9,5,2,12);ctx.fillRect(7,3,1,3);ctx.fillRect(12,3,1,3);ctx.fillStyle=color[3];ctx.fillRect(4,7,2,2);ctx.fillRect(14,7,2,2)}
// Mini games: 15 seconds, one target at a time, reward for 5+ hits.
function clearTargets(){targets.forEach(t=>t.remove());targets=[]}
function finishGame(){if(!game)return;const name=game,won=gameScore>=5;clearTargets();game=null;if(won){if(name==='berry'){const kinds=BERRY_TYPES,picked=[];for(let i=0;i<3;i++){const berry=kinds[Math.floor(Math.random()*kinds.length)];s.bag[berry]++;picked.push(berry)}s.happy=Math.min(100,s.happy+6);say('Berry Picker victory! +3 berries: '+picked.join(', ')+'!')}else{const berry=name==='butterfly'?'pecha':'sitrus';s.bag[berry]+=2;s.happy=Math.min(100,s.happy+6);say('Victory! +2 '+berry+' berries!')}}else say('Nice try! Score '+gameScore+'. Try again!');$('gameStatus').textContent='Final score: '+gameScore+(won?' · Reward earned!':' · Reach 5 to win');save();render()}
function spawnTarget(){clearTargets();const b=bound(),t=document.createElement('button');t.type='button';t.className='target';const berryType=BERRY_TYPES[Math.floor(Math.random()*BERRY_TYPES.length)];if(game==='berry'){const img=document.createElement('img');img.src='berry-sprites/Bag_'+berryType.charAt(0).toUpperCase()+berryType.slice(1)+'_Berry_Sprite.webp';img.alt='';img.style.cssText='width:34px;height:34px;object-fit:contain;image-rendering:pixelated;pointer-events:none';t.appendChild(img)}else t.textContent=game==='butterfly'?'🦋':'💧';t.setAttribute('aria-label',game==='berry'?'Pick '+berryType+' berry':game==='butterfly'?'Catch butterfly':'Pop bubble');t.style.left=(8+Math.random()*Math.max(1,b.w-15))+'px';t.style.top=(10+Math.random()*Math.max(1,b.h-20))+'px';t.onclick=()=>{if(!game)return;gameScore++;s.happy=Math.min(100,s.happy+1);if(game==='water')splash();clearTargets();lastSpawn=0;render()};hab.appendChild(t);targets.push(t)}
function startGame(which){if(game)finishGame();game=which;gameScore=0;gameEnd=Date.now()+15000;lastSpawn=0;setMode('idle',16000);say(which==='berry'?'Pick 5 berries to win 3 random berries!':which==='butterfly'?'Catch the butterflies!':'Pop the bubbles!');$('gameStatus').textContent='15 seconds · 0/5 hits';spawnTarget();lastSpawn=Date.now()}
$('butterGame').onclick=()=>startGame('butterfly');$('waterGame').onclick=()=>startGame('water');$('berryGame').onclick=()=>startGame('berry');
function greet(){if(!game){action('dance',2000,(s.nickname||'Totodile')+' is happy to see you! 💙');playPersonality('wave')}}
if(absence>.025)greet();else setMode('idle',1400);$('day').textContent='Day '+Math.max(1,Math.floor(Date.now()/86400000)-s.born+1);
setInterval(()=>{if(document.hidden)return;const now=Date.now();butterTime+=.035;butterfly.style.left=(40+Math.sin(butterTime)*23)+'%';butterfly.style.top=(35+Math.sin(butterTime*1.6)*30)+'px';drawButterfly(butterTime);if(game){const remaining=Math.max(0,Math.ceil((gameEnd-now)/1000));$('gameStatus').textContent=remaining+' seconds · '+gameScore+'/5 hits';if(now>=gameEnd)finishGame();else if(!targets.length||now-lastSpawn>1600){spawnTarget();lastSpawn=now}}if(now-lastDecay>60000){const mins=Math.min(60,Math.floor((now-lastDecay)/60000));s.full=Math.max(0,s.full-mins);s.energy=Math.max(0,s.energy-mins*.4);lastDecay=now;save()}if(!game&&!drag){if(turnUntil&&now>=turnUntil){turnUntil=0;face=nextFace;setMode('walk',6500,activity)}else if(now>until&&!turnUntil)choose();if(mode==='walk'){const dx=tx-x,dy=ty-y,dist=Math.hypot(dx,dy);if(dist<7)arrive();else{vx=vx*.78+dx/dist*.85;vy=vy*.78+dy/dist*.85;const speed=Math.hypot(vx,vy);if(speed>3.2){vx*=3.2/speed;vy*=3.2/speed}x+=vx;y+=vy}}else{vx*=.7;vy*=.7}wiggle=mode==='jump'?Math.sin(now/160)*7:mode==='dance'?Math.sin(now/220)*6:0;frame=(frame+1)%frames[mode]}render()},110);
document.addEventListener('totodile:action',event=>{const name=event.detail&&event.detail.name;if(typeof name==='string'&&Object.prototype.hasOwnProperty.call(personalityClips,name))playPersonality(name)});
document.addEventListener('totodile:personality',event=>{const name=event.detail&&event.detail.name;if(typeof name==='string')playPersonality(name)});
// Apply weather-play rewards through the live pet state, not a competing storage write.
document.addEventListener('totodile:weatherPlayComplete',event=>{
 const detail=event.detail||{},happy=Number(detail.happiness),energy=Number(detail.energy);
 if(!Number.isFinite(happy)||!Number.isFinite(energy))return;
 s.happy=Math.max(0,Math.min(100,s.happy+happy));
 s.energy=Math.max(0,Math.min(100,s.energy+energy));
 save();render();
});
document.addEventListener('totodile:feedCurry',event=>{const d=event.detail||{};for(const [k,v] of [['full',d.full],['happy',d.happy],['energy',d.energy]]){const n=Number(v);if(!Number.isFinite(n))return;s[k]=Math.max(0,Math.min(100,s[k]+n))}save();render();say((s.nickname||'Totodile')+' enjoyed the curry! 🍛')});
document.addEventListener('totodile:feedPuff',event=>{const d=event.detail||{};const full=Number(d.full),happy=Number(d.happy),energy=Number(d.energy);if(![full,happy,energy].every(Number.isFinite))return;s.full=Math.max(0,Math.min(100,s.full+full));s.happy=Math.max(0,Math.min(100,s.happy+happy));s.energy=Math.max(0,Math.min(100,s.energy+energy));save();render();say((s.nickname||'Totodile')+' enjoyed a Poké Puff! 💙')});
document.addEventListener('totodile:feedPoffin',event=>{const d=event.detail||{};const full=Number(d.full),happy=Number(d.happy),energy=Number(d.energy);if(![full,happy,energy].every(Number.isFinite))return;s.full=Math.max(0,Math.min(100,s.full+full));s.happy=Math.max(0,Math.min(100,s.happy+happy));s.energy=Math.max(0,Math.min(100,s.energy+energy));save();render();say((s.nickname||'Totodile')+' enjoyed the Poffin! 💙')});
document.addEventListener('visibilitychange',()=>{if(document.hidden){save()}else greet()});window.addEventListener('pagehide',save);window.addEventListener('resize',render);render();save();if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
