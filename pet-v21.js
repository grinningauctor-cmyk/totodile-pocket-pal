(()=>{'use strict';
const $=id=>document.getElementById(id),hab=$('habitat'),pet=$('pet'),butterfly=$('butterfly'),fx=$('effects');
const counts={idle:3,blink:3,look:4,walk:4,run:6,turn:4,sit:3,jump:4,trip:4,dance:8,tail_chase:6,yawn:4,sleep:4,water_gun:6,bite:4,click:4,wake:4};
const date=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const key='totodile-pocket-v1';let old={};try{old=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
const s={happy:80,energy:80,full:70,berries:5,lastReward:'',born:Math.floor(Date.now()/86400000),lastSeen:Date.now(),...old};
for(const k of ['happy','energy','full'])s[k]=Math.max(0,Math.min(100,Number(s[k])||0));s.berries=Math.max(0,Math.floor(Number(s.berries)||0));
const absent=Math.max(0,Math.min(24,(Date.now()-Number(s.lastSeen||Date.now()))/3600000));s.full=Math.max(0,s.full-absent*2);s.energy=Math.min(100,s.energy+absent*3);
let x=35,y=205,vx=0,vy=0,tx=35,ty=205,mode='idle',activity='',until=0,frame=0,dir=1,displayDir=1,drag=false,ox=0,oy=0,lastDecay=Date.now(),butterTime=0,turnUntil=0,wiggle=0;
function save(){s.lastSeen=Date.now();try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
function say(t){$('message').textContent=t}
function bounds(){return {w:Math.max(0,hab.clientWidth-96),h:Math.max(0,hab.clientHeight-96)}}
function setMode(m,ms,act=''){
  // Only request sprite folders shipped with the original web app.
  const fallback={look:'idle',turn:'idle',sit:'idle',trip:'jump',tail_chase:'dance',bite:'click',wake:'click'};
  mode=fallback[m]||m;activity=act;frame=0;until=Date.now()+ms;
}
function sprite(){return 'frames/'+mode+'/'+String(frame%counts[mode]).padStart(2,'0')+'.png'}
function render(){const b=bounds();x=Math.max(0,Math.min(b.w,x));y=Math.max(0,Math.min(b.h,y));pet.style.left=x+'px';pet.style.top=y+'px';pet.style.transform=`scaleX(${displayDir}) rotate(${wiggle}deg)`;pet.src=sprite();for(const k of ['happy','energy','full']){$(k).value=s[k];$(k+'Val').textContent=Math.round(s[k])} $('berries').textContent='🍓 Berries: '+s.berries;$('reward').disabled=s.lastReward===date();$('reward').textContent=s.lastReward===date()?'Reward claimed ✓':'Claim daily +3 🍓';$('feed').disabled=s.berries<1;let mood=activity==='pond'?'Splashing in the river 💦':activity==='butterfly'?'Chasing a butterfly 🦋':mode==='sleep'?'Napping 💤':mode==='tail_chase'?'Chasing his tail!':mode==='look'?'Looking around curiously':s.full<25?'Hungry 🍓':s.happy<30?'Needs playtime 🎾':'Exploring the riverbank 💙';$('mood').textContent=mood;$('summary').textContent=`Happy ${Math.round(s.happy)} · Energy ${Math.round(s.energy)} · Fullness ${Math.round(s.full)} · ${s.berries} berries`}
function moveTo(nx,ny,act){const b=bounds();tx=Math.max(0,Math.min(b.w,nx));ty=Math.max(0,Math.min(b.h,ny));dir=tx>x?-1:1;if(dir!==displayDir){turnUntil=Date.now()+300;setMode('idle',300,act)}else{turnUntil=0;setMode('walk',7000,act)}}
function burst(){const cx=Math.max(10,Math.min(hab.clientWidth-10,x+48)),cy=Math.max(10,Math.min(hab.clientHeight-10,y+68));for(let i=0;i<22;i++){const e=document.createElement('span');e.className=i<16?'drop':'ripple';e.style.left=(cx+(Math.random()-.5)*65)+'px';e.style.top=(cy+(Math.random()-.5)*10)+'px';e.style.setProperty('--dx',((Math.random()-.5)*170)+'px');e.style.setProperty('--dy',(-25-Math.random()*115)+'px');fx.appendChild(e);setTimeout(()=>e.remove(),1500)}}
function arrive(){vx=vy=0;turnUntil=0;if(activity==='pond'){burst();s.happy=Math.min(100,s.happy+3);say('Splash splash! 💦');setMode('water_gun',1400,'pond')}else if(activity==='butterfly'){s.happy=Math.min(100,s.happy+2);say('Almost caught it!');setMode('bite',600,'butterfly')}else setMode('idle',850)}
function choose(){const r=Math.random(),b=bounds();if(s.energy<18){s.energy=Math.min(100,s.energy+12);setMode('sleep',4000);return}if(r<.19)moveTo(b.w*.74,b.h*.66,'pond');else if(r<.42)moveTo(Math.max(0,b.w*.48+Math.sin(butterTime)*b.w*.22),Math.max(40,b.h*.2),'butterfly');else if(r<.65)moveTo(Math.random()*b.w,70+Math.random()*Math.max(1,b.h-95),'wander');else {const names=['idle','blink','look','jump','dance','tail_chase','sit','yawn'];setMode(names[Math.floor(Math.random()*names.length)],1100+Math.random()*1700)}}
function action(m,ms,text){vx=vy=0;turnUntil=0;setMode(m,ms);say(text);save();render()}
$('reward').onclick=()=>{if(s.lastReward===date())return;s.lastReward=date();s.berries+=3;s.happy=Math.min(100,s.happy+5);action('dance',1800,'Three fresh berries! 🍓')};
$('feed').onclick=()=>{if(s.berries<1)return;s.berries--;s.full=Math.min(100,s.full+20);s.happy=Math.min(100,s.happy+4);action('click',1300,'Nom nom! Delicious berry!')};
$('play').onclick=()=>{if(s.energy<10)return say('Too tired to play. Time for a nap!');s.energy=Math.max(0,s.energy-12);s.full=Math.max(0,s.full-5);s.happy=Math.min(100,s.happy+16);action('dance',2000,'Totodile does a happy dance!')};
$('nap').onclick=()=>{s.energy=Math.min(100,s.energy+25);action('sleep',4000,'Sweet dreams! 💤')};
pet.addEventListener('pointerdown',e=>{drag=true;pet.setPointerCapture(e.pointerId);const r=hab.getBoundingClientRect();ox=e.clientX-r.left-x;oy=e.clientY-r.top-y;e.preventDefault()});pet.addEventListener('pointermove',e=>{if(!drag)return;const r=hab.getBoundingClientRect();x=e.clientX-r.left-ox;y=e.clientY-r.top-oy;render()});pet.addEventListener('pointerup',()=>{if(!drag)return;drag=false;s.happy=Math.min(100,s.happy+2);action('click',900,'Totodile waves hello!')});pet.addEventListener('pointercancel',()=>drag=false);
// Draw the butterfly with a tiny fixed pixel grid, not an emoji.
const ctx=butterfly.getContext('2d');
butterfly.style.width='48px';butterfly.style.height='48px';
const wings=[
 ['..AA......AA..','.ABBA....ABBA.','ABBBBA..ABBBBA','ABBBBCDDCBBBBA','.ABBBCEECBBBA.','..ABCCEECCBA..','...ACCEECC A...'.replace(' ','')],
 ['...AA....AA...','..ABBA..ABBA..','..ABBCDDCBBA..','...ABCEECBA...','....ACEECA....','.....CEEC.....']
];
function drawButterfly(t){
 ctx.clearRect(0,0,16,16);
 const a=wings[Math.floor(t*10)%2];
 const colors={A:'#34265b',B:'#bd69e7',C:'#f0b9fa',D:'#fff4a6',E:'#66368b'};
 for(let yy=0;yy<a.length;yy++)for(let xx=0;xx<a[yy].length;xx++){
  const c=a[yy][xx];if(colors[c]){ctx.fillStyle=colors[c];ctx.fillRect(xx,yy+4,1,1)}
 }
 ctx.fillStyle='#2a2445';ctx.fillRect(7,5,2,10);
 ctx.fillRect(6,3,1,3);ctx.fillRect(9,3,1,3);
}
// Larger, clearer water droplets and expanding ripples.
const splashStyle=document.createElement('style');
splashStyle.textContent='.drop{width:12px;height:16px;border:3px solid #168cb8;background:#b9f5ff;animation-duration:1.2s}.ripple{width:26px;height:12px;border:4px solid #d7ffff;animation-duration:1.35s}';
document.head.appendChild(splashStyle);

function greet(){action('dance',2100,'Totodile is happy to see you again! 💙')}
if(absent>.025)greet();else setMode('idle',1400);$('day').textContent='Day '+Math.max(1,Math.floor(Date.now()/86400000)-s.born+1);
setInterval(()=>{if(drag||document.hidden)return;const now=Date.now();butterTime+=.035;butterfly.style.left=(40+Math.sin(butterTime)*23)+'%';butterfly.style.top=(45+Math.sin(butterTime*1.7)*26)+'px';drawButterfly(butterTime);if(now-lastDecay>=60000){const mins=Math.min(60,Math.floor((now-lastDecay)/60000));s.full=Math.max(0,s.full-mins);s.energy=Math.max(0,s.energy-mins*.4);lastDecay=now;save()}if(turnUntil && now>=turnUntil){turnUntil=0;displayDir=dir;setMode('walk',6500,activity)}else if(now>until && !turnUntil)choose();if(mode==='walk'){const dx=tx-x,dy=ty-y,dist=Math.hypot(dx,dy);if(dist<7)arrive();else{vx=vx*.78+dx/dist*.85;vy=vy*.78+dy/dist*.85;const speed=Math.hypot(vx,vy);if(speed>3.2){vx*=3.2/speed;vy*=3.2/speed}x+=vx;y+=vy}}else{vx*=.7;vy*=.7}wiggle=mode==='look'?Math.sin(now/260)*7:mode==='jump'?Math.sin(now/150)*8:mode==='tail_chase'?Math.sin(now/120)*11:0;frame=(frame+1)%counts[mode];render()},100);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save();else{greet();render()}});window.addEventListener('pagehide',save);window.addEventListener('resize',render);render();save();if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
