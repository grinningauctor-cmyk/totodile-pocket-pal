/* Totodile Pocket Pal v4.5 - Weather Personality */
(()=>{'use strict';
const $=id=>document.getElementById(id),hab=$('habitat'),pet=$('pet'),habPanel=$('habitatPanel'),weather=$('weatherPanel');if(!hab||!pet||!habPanel||!weather)return;
const KEY='totodile-pocket-weather-personality-v45',WEATHER='totodile-pocket-weather-v39';
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}};
const state={counts:{rain:0,sun:0,breeze:0},auto:true,open:false,...read(KEY)};state.counts=state.counts||{rain:0,sun:0,breeze:0};
// One randomly assigned favorite, stored permanently for this pet.
if(!['sun','rain','breeze'].includes(state.favorite)){
 state.favorite=['sun','rain','breeze'][Math.floor(Math.random()*3)];
}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
save();
const panel=document.createElement('section');panel.id='weatherPersonalityPanel';panel.className='weatherPersonalityPanel';
panel.innerHTML='<details id="weatherPersonalityDetails"><summary>🐊 Weather Personality</summary><div class="weatherPersonalityContent"><p>Watch Totodile react to the riverside weather. Try an interaction now, or let him surprise you!</p><p id="weatherPersonalityMode"></p><p id="weatherFavorite"></p><button id="weatherPersonalityPlay">Play in the Weather</button><label class="weatherPersonalityAuto"><input type="checkbox" id="weatherPersonalityAuto"> Automatic weather reactions</label><p id="weatherPersonalityCounts"></p><p id="weatherPersonalityStatus" role="status" aria-live="polite">Ready to explore!</p></div></details>';
weather.after(panel);
const css=document.createElement('style');css.textContent=`#weatherPersonalityPanel{margin:12px 0;background:#eef5e8;border:3px solid #6b9d9b;border-radius:12px;color:#25444b;overflow:hidden}#weatherPersonalityPanel summary{padding:14px 18px;cursor:pointer;font-size:1.04rem;font-weight:800}#weatherPersonalityPanel summary:focus-visible{outline:3px solid #258aa0;outline-offset:-3px}#weatherPersonalityPanel .weatherPersonalityContent{padding:0 13px 14px}#weatherPersonalityPanel p{font-size:.86rem}#weatherPersonalityPanel button{background:#2f7f89;border:0;color:#fff;border-radius:8px;padding:10px 12px;font-weight:700;cursor:pointer}#weatherPersonalityPanel button:disabled{opacity:.5}#weatherPersonalityPanel .weatherPersonalityAuto{display:block;margin-top:12px;font-size:.86rem}#habitat .weatherPersonalityActor{position:absolute;z-index:13;pointer-events:none;image-rendering:pixelated}#habitat .weatherPersonalityFX{position:absolute;z-index:15;pointer-events:none;font-size:26px;text-shadow:0 2px 3px #1a474a;animation:weatherPersonalityFloat 1.5s ease-out forwards}@keyframes weatherPersonalityFloat{to{opacity:0;transform:translateY(-35px) scale(1.2)}}`;document.head.appendChild(css);
const details=$('weatherPersonalityDetails');details.open=Boolean(state.open);details.addEventListener('toggle',()=>{state.open=details.open;save()});
$('weatherPersonalityAuto').checked=state.auto;$('weatherPersonalityAuto').onchange=e=>{state.auto=e.target.checked;save()};
function mode(){const pref=read(WEATHER).preference||'auto';if(pref==='sun'||pref==='rain'||pref==='breeze')return pref;return ['sun','breeze','rain'][Math.floor(Date.now()/360000)%3]}
const labels={rain:'🌧️ Rainstorm',sun:'☀️ Sunshine',breeze:'🍃 Breezy Leaves'};
function update(){const m=mode();const values=[['weatherFavorite','💙 Favorite weather: '+labels[state.favorite]],['weatherPersonalityMode','Current weather: '+labels[m]],['weatherPersonalityCounts','Puddle splashes: '+(state.counts.rain||0)+' · Sunny rests: '+(state.counts.sun||0)+' · Leaf chases: '+(state.counts.breeze||0)]];for(const [id,text] of values){const el=$(id);if(el&&el.textContent!==text)el.textContent=text}}
let busy=false;
function play(){if(busy||document.hidden||$('underwaterScene')||$('bedtimeSprite')||hab.querySelector('.toyActor'))return;const m=mode();busy=true;$('weatherPersonalityPlay').disabled=true;
 const pr=pet.getBoundingClientRect(),hr=hab.getBoundingClientRect(),w=pr.width||96,h=pr.height||96,x=pr.left-hr.left,y=pr.top-hr.top;
 const actor=document.createElement('img');actor.className='weatherPersonalityActor';actor.src=pet.getAttribute('src')||'frames/idle/00.png';actor.alt='Totodile playing in the weather';actor.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px;`;hab.appendChild(actor);
 const old=pet.style.visibility;pet.style.visibility='hidden';
 const effect=document.createElement('span');effect.className='weatherPersonalityFX';effect.style.left=Math.min(hr.width-40,Math.max(10,x+w*.4))+'px';effect.style.top=Math.max(10,y-12)+'px';effect.textContent=m==='rain'?'💦 💦':m==='sun'?'☀️ ✨':'🍂 🍃';hab.appendChild(effect);
 const status=$('weatherPersonalityStatus');status.textContent=m==='rain'?'Totodile leaps into a puddle with a huge splash!':m==='sun'?'Totodile stretches out and enjoys the warm sunshine!':'Totodile chases a drifting leaf across the grass!';
 const frames=m==='rain'?[{transform:'translate(0,0)'},{transform:'translate(18px,-34px)'},{transform:'translate(25px,5px) scale(1.1,.8)'},{transform:'translate(0,0)'}]:m==='sun'?[{transform:'translateY(0) rotate(0)'},{transform:'translateY(7px) rotate(8deg) scale(1.06,.86)'},{transform:'translateY(7px) rotate(-6deg) scale(1.06,.86)'},{transform:'translateY(0) rotate(0)'}]:[{transform:'translate(0,0) rotate(0)'},{transform:'translate(38px,-16px) rotate(8deg)'},{transform:'translate(-18px,-12px) rotate(-8deg)'},{transform:'translate(0,0) rotate(0)'}];
 const animation=actor.animate(frames,{duration:2600,easing:'ease-in-out'});let done=false;
 const finish=()=>{if(done)return;done=true;actor.remove();effect.remove();pet.style.visibility=old;busy=false;$('weatherPersonalityPlay').disabled=false;state.counts[m]=(Number(state.counts[m])||0)+1;
 const favorite=m===state.favorite;
 const happiness=favorite?8:3,energy=favorite?-5:-3;
 document.dispatchEvent(new CustomEvent('totodile:weatherPlayComplete',{detail:{weather:m,favorite,happiness,energy}}));
 status.textContent+=(favorite?' Favorite weather!':'')+' Happiness +'+happiness+', Energy '+energy+'.';
 save();update()};
 animation.onfinish=finish;setTimeout(finish,3000);
}
$('weatherPersonalityPlay').onclick=play;
let next=Date.now()+25000;
setInterval(()=>{update();if(!state.auto||busy||document.hidden||habPanel.classList.contains('hidden'))return;if(Date.now()<next)return;next=Date.now()+35000+Math.random()*20000;play()},5000);
update();
})();
