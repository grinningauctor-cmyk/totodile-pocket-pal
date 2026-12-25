/* Totodile Pocket Pal v3.2: non-destructive day/night enhancement */
(()=>{'use strict';
const $=id=>document.getElementById(id),hab=$('habitat');if(!hab)return;
const key='totodile-pocket-daynight-v32';let stored={};try{stored=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
const state={lastBedtime:'',bedtimes:0,...stored};const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}};
const style=document.createElement('style');style.textContent=`
#skyTint{position:absolute;inset:0;z-index:1;pointer-events:none;transition:background 2s ease,opacity 2s ease}
#skyTint.day{background:transparent}#skyTint.dawn{background:linear-gradient(180deg,#f6b46a77,#ffd99922 60%,transparent)}
#skyTint.sunset{background:linear-gradient(180deg,#d54a7477,#ffaf6470 48%,#453b6633)}
#skyTint.night{background:linear-gradient(180deg,#07132cc9,#101d45a8 65%,#102f4d8c)}
#nightDecor{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden;transition:opacity 1.5s}
#nightDecor .star{position:absolute;width:3px;height:3px;background:#fff7c5;box-shadow:0 0 7px 2px #fff7a7;animation:twinkle 2.5s ease-in-out infinite alternate}
#nightDecor .firefly{position:absolute;width:5px;height:5px;background:#f8ff9c;border-radius:50%;box-shadow:0 0 10px 4px #d6f85c88;animation:floatfly 5s ease-in-out infinite alternate}
#nightDecor .moon{position:absolute;top:7%;right:12%;font-size:34px;filter:drop-shadow(0 0 8px #f8edc6)}
#pet{z-index:3}#butterfly{z-index:3}#effects{z-index:4}#habitat .target{z-index:6}
#timePanel{margin:12px 0;padding:12px;border-radius:11px;background:#f8f8ed;border:3px solid #7c8b86;color:#253348}
#timePanel h2{font-size:1.04rem;margin:0 0 8px}#timePanel .timeRow{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
#timePanel select{padding:8px;border-radius:8px;border:2px solid #7c8b86;background:white;color:#253348}
#timePanel button{background:#327e84;border:0;border-radius:8px;color:white;padding:9px 12px;font-weight:700;cursor:pointer}
#timePanel p{margin:8px 0 0;font-size:.85rem;color:#526369}
@keyframes twinkle{from{opacity:.25;transform:scale(.7)}to{opacity:1;transform:scale(1.5)}}
@keyframes floatfly{from{transform:translate(-12px,9px);opacity:.3}to{transform:translate(18px,-18px);opacity:1}}
@media(prefers-reduced-motion:reduce){#nightDecor .star,#nightDecor .firefly{animation:none}}
`;document.head.appendChild(style);
const tint=document.createElement('div');tint.id='skyTint';tint.className='day';const decor=document.createElement('div');decor.id='nightDecor';hab.prepend(decor);hab.prepend(tint);
const moon=document.createElement('span');moon.className='moon';moon.textContent='🌙';decor.appendChild(moon);
// Fixed, decorative stars and fireflies. They never intercept gameplay taps.
for(let i=0;i<30;i++){const star=document.createElement('span');star.className='star';star.style.left=(7+(i*37%87))+'%';star.style.top=(5+(i*23%49))+'%';star.style.animationDelay=(i%9*.33)+'s';decor.appendChild(star)}
for(let i=0;i<9;i++){const fly=document.createElement('span');fly.className='firefly';fly.style.left=(8+(i*31%84))+'%';fly.style.top=(48+(i*17%36))+'%';fly.style.animationDelay=(i*.6)+'s';decor.appendChild(fly)}
const panel=document.createElement('section');panel.id='timePanel';panel.innerHTML=`<h2>🌅 Riverside clock</h2><div class="timeRow"><strong id="timeLabel">Daytime</strong><label for="timePreview">View <select id="timePreview"><option value="auto">Auto (local time)</option><option value="day">Day</option><option value="sunset">Sunset</option><option value="night">Night</option><option value="dawn">Dawn</option></select></label><button id="tuckIn">💤 Tuck in</button></div><p id="bedtimeMessage">The riverbank changes with the time of day.</p><p id="bedtimeCount"></p>`;
const screen=document.querySelector('.screen')||document.querySelector('main');const friend=document.getElementById('friendshipPanel');if(friend)friend.before(panel);else{const message=$('message');if(message)message.before(panel);else screen.appendChild(panel)}
const preview=$('timePreview');const localDay=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const actualMode=()=>{const h=new Date().getHours();return h>=20||h<6?'night':h>=17?'sunset':h<8?'dawn':'day'};
let current='';function update(){const mode=preview.value==='auto'?actualMode():preview.value;if(mode!==current){current=mode;tint.className=mode;decor.style.opacity=mode==='night'?'1':mode==='sunset'?'.45':'0';moon.style.display=mode==='night'?'block':'none'}
const labels={day:'☀️ Sunny riverside',dawn:'🌄 Morning light',sunset:'🌇 Golden sunset',night:'🌙 Starry night'};$('timeLabel').textContent=labels[mode];const night=mode==='night';$('bedtimeMessage').textContent=night?'The fireflies are out! Totodile can curl up for bedtime.':mode==='sunset'?'The sun is setting. Time for one last splash before bed.':mode==='dawn'?'A fresh morning at the riverbank!':'Totodile has a whole day of exploring ahead.';$('tuckIn').textContent=night?'💤 Tuck in':'💤 Take a nap';$('bedtimeCount').textContent='Bedtime routines completed: '+state.bedtimes}
preview.onchange=update;
$('tuckIn').onclick=()=>{const nap=$('napBtn');if(nap)nap.click();const night=current==='night';const d=localDay();if(night&&actualMode()==='night'&&state.lastBedtime!==d){state.lastBedtime=d;state.bedtimes++;save()}const msg=$('message');if(msg)msg.textContent=night?'🌙 Sweet dreams! The riverbank is quiet.':'💤 A cozy little rest!';update()};
update();setInterval(update,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()});
})();
