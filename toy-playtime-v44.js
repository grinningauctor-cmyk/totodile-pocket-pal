/* Totodile Pocket Pal v4.4 - Toy Playtime */
(()=>{'use strict';
const $=id=>document.getElementById(id),hab=$('habitat'),pet=$('pet'),decor=$('decorLayer'),habPanel=$('habitatPanel');if(!hab||!pet||!decor||!habPanel)return;
const KEY='totodile-pocket-toys-v44',DECOR='totodile-pocket-decor-v41';
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}};
const state={ball:0,duck:0,...read(KEY)};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
const panel=document.createElement('section');panel.id='toyPlayPanel';panel.innerHTML='<h2>🧸 Toy Playtime</h2><p>Place your beach ball or rubber duck, then invite Totodile to play! You can also tap a placed toy in the habitat.</p><div class="toyActions"><button id="playBall">🏖️ Chase Beach Ball</button><button id="playDuck">🦆 Splash with Duck</button></div><p id="toyPlayCount"></p><p id="toyPlayMessage" role="status" aria-live="polite">Totodile is ready for playtime!</p>';
const interactions=$('habitatInteractionPanel'),decorPanel=$('decorPanel');if(interactions)interactions.after(panel);else if(decorPanel)decorPanel.after(panel);else habPanel.appendChild(panel);
const css=document.createElement('style');css.textContent=`#toyPlayPanel{margin:12px 0;padding:12px;background:#eef6e8;border:3px solid #6b9d9b;border-radius:12px;color:#26434b}#toyPlayPanel h2{font-size:1.07rem;margin:0 0 8px}#toyPlayPanel p{font-size:.85rem}#toyPlayPanel .toyActions{display:flex;flex-wrap:wrap;gap:8px}#toyPlayPanel button{background:#2e7f89;border:0;color:white;border-radius:8px;padding:10px;font-weight:700;cursor:pointer}#toyPlayPanel button:disabled{opacity:.45}#habitat .toyActor{position:absolute;z-index:14;image-rendering:pixelated;pointer-events:none;object-fit:contain}#habitat .toyEffect{position:absolute;z-index:15;font-size:24px;pointer-events:none;animation:toyRise 1.2s ease-out forwards}@keyframes toyRise{to{opacity:0;transform:translateY(-35px) scale(1.4)}}`;document.head.appendChild(css);
let busy=false;
const placed=()=>read(DECOR).placed||{};
const toyImage=id=>Array.from(decor.querySelectorAll('.decorSprite')).find(el=>(el.getAttribute('src')||'').endsWith('/'+id+'.png'));
function update(){const p=placed();$('playBall').disabled=busy||!p.ball;$('playDuck').disabled=busy||!p.duck;$('toyPlayCount').textContent='Beach ball games: '+state.ball+' · Duck splashes: '+state.duck}
function message(s){$('toyPlayMessage').textContent=s}
function run(id){if(busy||$('underwaterScene'))return;const source=toyImage(id);if(!placed()[id]||!source){message('Place the '+(id==='ball'?'beach ball':'rubber duck')+' first!');update();return}
 busy=true;update();const h=hab.getBoundingClientRect(),p=pet.getBoundingClientRect(),t=source.getBoundingClientRect();
 const px=p.left-h.left,py=p.top-h.top,tx=t.left-h.left,ty=t.top-h.top;
 const actor=document.createElement('img');actor.className='toyActor';actor.src=pet.getAttribute('src')||'frames/idle/00.png';actor.alt='Totodile playing';actor.style.cssText='left:'+px+'px;top:'+py+'px;width:'+p.width+'px;height:'+p.height+'px;';hab.appendChild(actor);
 const toy=document.createElement('img');toy.className='toyActor';toy.src=source.src;toy.alt=id==='ball'?'Beach ball':'Rubber duck';toy.style.cssText='left:'+tx+'px;top:'+ty+'px;width:'+t.width+'px;height:'+t.height+'px;';hab.appendChild(toy);
 const oldPet=pet.style.visibility,oldToy=source.style.visibility;pet.style.visibility='hidden';source.style.visibility='hidden';
 let done=false;const finish=()=>{if(done)return;done=true;actor.remove();toy.remove();pet.style.visibility=oldPet;source.style.visibility=oldToy;busy=false;state[id]++;save();update();message(id==='ball'?'Totodile catches the ball and celebrates!':'Totodile gives the duck one last happy splash!')};
 const a=actor.animate([{left:px+'px',top:py+'px'},{left:(tx+20)+'px',top:ty+'px',offset:.42},{left:(tx-25)+'px',top:(ty-12)+'px',offset:.72},{left:px+'px',top:py+'px'}],{duration:3600,easing:'ease-in-out'});
 const b=id==='ball'?toy.animate([{transform:'translateX(0) rotate(0)'},{transform:'translateX(45px) rotate(180deg)',offset:.38},{transform:'translateX(-28px) rotate(360deg)',offset:.75},{transform:'translateX(0) rotate(540deg)'}],{duration:3500,easing:'ease-in-out'}):toy.animate([{transform:'translateY(0) rotate(0)'},{transform:'translateY(-15px) rotate(-18deg)'},{transform:'translateY(6px) rotate(17deg)'},{transform:'translateY(0) rotate(0)'}],{duration:3400,easing:'ease-in-out'});
 message(id==='ball'?'Totodile nudges the ball, then chases it across the grass!':'Totodile splashes and bobs the rubber duck!');
 const effect=document.createElement('span');effect.className='toyEffect';effect.textContent=id==='ball'?'✨':'💦 💦';effect.style.left=tx+'px';effect.style.top=Math.max(0,ty-20)+'px';hab.appendChild(effect);setTimeout(()=>effect.remove(),1250);
 a.onfinish=finish;setTimeout(finish,4000);
}
$('playBall').onclick=()=>run('ball');$('playDuck').onclick=()=>run('duck');
// Capture toy clicks before the generic v4.2 decoration interaction listener.
decor.addEventListener('click',e=>{const el=e.target.closest('.decorSprite');if(!el)return;const src=el.getAttribute('src')||'';if(src.endsWith('/ball.png')||src.endsWith('/duck.png')){e.stopPropagation();run(src.endsWith('/ball.png')?'ball':'duck')}},true);
update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()});
})();
