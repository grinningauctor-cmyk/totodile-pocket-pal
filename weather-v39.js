/* Totodile Pocket Pal v3.9 - simulated riverside weather */
(()=>{'use strict';
const $=id=>document.getElementById(id),hab=$('habitat'),habPanel=$('habitatPanel');if(!hab||!habPanel)return;
const KEY='totodile-pocket-weather-v39';let preference='auto';try{preference=JSON.parse(localStorage.getItem(KEY)||'{}').preference||'auto'}catch{}
const valid=['auto','sun','rain','breeze'];if(!valid.includes(preference))preference='auto';
const panel=document.createElement('section');panel.id='weatherPanel';panel.innerHTML='<h2>☀️ Riverside Weather</h2><label for="weatherSelect">Weather:</label> <select id="weatherSelect"><option value="auto">Auto (changing weather)</option><option value="sun">Sunshine</option><option value="rain">Rainstorm</option><option value="breeze">Breezy leaves</option></select><p id="weatherMessage" aria-live="polite"></p>';
// Find the actual Riverside Clock section by its heading, not only an assumed ID.
function placeWeatherPanel(){
 const heading=Array.from(document.querySelectorAll('h1,h2,h3,h4,strong')).find(el=>/Riverside\s+Clock/i.test(el.textContent||''));
 const clock=heading?.closest('section')||$('riversideClock')||$('daynightPanel')||habPanel.querySelector('[id*="clock" i]');
 if(clock&&clock!==panel){clock.insertAdjacentElement('afterend',panel)}else{habPanel.appendChild(panel)}
}
placeWeatherPanel();
// Place a compact live-weather label beside the Day counter, when available.
const weatherBadge=document.createElement('span');weatherBadge.id='weatherBadge';weatherBadge.setAttribute('aria-live','polite');
function placeWeatherBadge(){
 const candidates=['dayCount','dayCounter','dayLabel','dayText','days','dayNumber'];
 let day=candidates.map(id=>$(id)).find(Boolean);
 if(!day){day=Array.from(document.querySelectorAll('header span,header strong,.topbar span,.status span,.screen span,.screen strong')).find(el=>/^Day\s*[:#-]?\s*\d+/i.test((el.textContent||'').trim())&&(el.textContent||'').length<32)}
 if(day){day.insertAdjacentElement('afterend',weatherBadge);weatherBadge.classList.remove('floatingWeather')}
 else{hab.appendChild(weatherBadge);weatherBadge.classList.add('floatingWeather')}
}
placeWeatherBadge();
const layer=document.createElement('div');layer.id='weatherOverlay';layer.setAttribute('aria-hidden','true');hab.appendChild(layer);
const css=document.createElement('style');css.textContent=`
#weatherBadge{display:inline-block;margin-left:8px;padding:3px 7px;border-radius:8px;background:#d9f2ef;color:#174952;border:1px solid #6b9d9b;font-size:.78rem;font-weight:700;white-space:nowrap}#weatherBadge.floatingWeather{position:absolute;top:9px;right:9px;z-index:8;margin:0} #weatherPanel{margin:12px 0;padding:12px;background:#eaf7ee;border:3px solid #6b9d9b;border-radius:12px;color:#25444b}#weatherPanel h2{font-size:1.05rem;margin:0 0 8px}#weatherPanel select{max-width:100%;padding:7px;border:2px solid #709f9c;border-radius:7px}#weatherPanel p{font-size:.85rem;margin:8px 0 0}
#weatherOverlay{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:7;border-radius:inherit}
#weatherOverlay .sunlight{position:absolute;right:7%;top:6%;width:70px;height:70px;border-radius:50%;background:radial-gradient(circle,#fff7ba 0 19%,#ffed8e99 35%,transparent 72%);animation:weatherGlow 3s ease-in-out infinite alternate}
#weatherOverlay .sunbeam{position:absolute;inset:0;background:linear-gradient(125deg,transparent 8%,#fff5b320 30%,transparent 55%)}
#weatherOverlay .stormShade{position:absolute;inset:0;background:#193d5870}
#weatherOverlay .rainDrop{position:absolute;top:-15%;height:24px;width:2px;background:linear-gradient(transparent,#b9f4ff);transform:rotate(13deg);animation:weatherRain linear infinite}
#weatherOverlay .stormCloud{position:absolute;top:3%;left:12%;width:70%;height:20%;border-radius:45%;background:#294e6c88;filter:blur(13px);animation:weatherCloud 7s ease-in-out infinite alternate}
#weatherOverlay .puddle{position:absolute;bottom:13%;left:17%;width:20%;height:5%;border-radius:50%;background:#8ee8fa88;border:2px solid #c9f9ff99;box-shadow:0 0 5px #5bc9e0;animation:weatherPuddle 2s ease-in-out infinite alternate}
#weatherOverlay .puddle.second{left:59%;bottom:21%;width:12%;height:3%}
#weatherOverlay .leaf{position:absolute;top:-12%;font-size:17px;animation:weatherLeaf linear infinite;filter:drop-shadow(1px 2px 1px #244b2866)}
@keyframes weatherRain{to{transform:translate(-80px,740px) rotate(13deg)}}
@keyframes weatherLeaf{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translate(150px,660px) rotate(680deg);opacity:0}}
@keyframes weatherGlow{to{opacity:.55;transform:scale(1.2)}}
@keyframes weatherPuddle{to{transform:scale(1.08);opacity:.6}}
@keyframes weatherCloud{to{transform:translateX(10%);opacity:.65}}
`;document.head.appendChild(css);
const add=(cls,text='',style='')=>{const el=document.createElement('span');el.className=cls;el.textContent=text;el.style.cssText=style;layer.appendChild(el);return el};
const autoMode=()=>['sun','breeze','rain'][Math.floor(Date.now()/360000)%3]; // rotates every six minutes
let current='';
function render(){const mode=preference==='auto'?autoMode():preference;if(mode===current)return;current=mode;weatherBadge.textContent=mode==='sun'?'☀️ Sunny':mode==='rain'?'🌧️ Rainstorm':'🍃 Breezy';layer.replaceChildren();const msg=$('weatherMessage');msg.textContent=mode==='sun'?'Warm sunshine brightens the riverbank.':mode==='rain'?'A passing rainstorm! Puddles form near the river.':'A gentle breeze carries leaves across the habitat.';
if(mode==='sun'){add('sunbeam');add('sunlight');return}
if(mode==='rain'){add('stormShade');add('stormCloud');for(let i=0;i<55;i++)add('rainDrop','',`left:${(i*37)%105}%;animation-delay:-${(i*13)%30/10}s;animation-duration:${.7+(i%6)*.1}s`);add('puddle');add('puddle second');return}
for(let i=0;i<15;i++)add('leaf',['🍃','🍂','🍁'][i%3],`left:${(i*31)%100}%;animation-delay:-${i*.7}s;animation-duration:${5+i%5}s`);
}
$('weatherSelect').value=preference;$('weatherSelect').onchange=e=>{preference=e.target.value;try{localStorage.setItem(KEY,JSON.stringify({preference}))}catch{}current='';render()};
render();setInterval(()=>{if(preference==='auto')render()},15000);
})();
