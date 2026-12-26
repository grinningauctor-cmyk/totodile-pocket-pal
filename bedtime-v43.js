/* Totodile Pocket Pal v4.3 - Interactive Bedtime, additive to existing game */
(()=>{'use strict';
const $=id=>document.getElementById(id),hab=$('habitat'),pet=$('pet'),tuck=$('tuckIn');if(!hab||!pet||!tuck)return;
const DECOR='totodile-pocket-decor-v41',KEY='totodile-pocket-bedtime-v43';
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}};
let saved=read(KEY),routines=Number(saved.routines)||0,busy=false;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({routines}))}catch{}};
const panel=document.createElement('section');panel.id='bedtimeStory';panel.innerHTML='<h2>💤 Cozy Bedtime</h2><p id="bedtimeStoryText" aria-live="polite">Press Tuck In or Take a Nap to watch Totodile settle down. Place a Cozy Nest to give him his own sleeping spot!</p><p id="bedtimeStoryCount"></p>';
const clock=$('timePanel');if(clock)clock.appendChild(panel);
const css=document.createElement('style');css.textContent=`#bedtimeStory{margin-top:12px;padding:10px;border:2px solid #a4b7b2;border-radius:9px;background:#e8f0e8;color:#29434b}#bedtimeStory h2{font-size:1rem;margin:0 0 6px}#bedtimeStory p{font-size:.84rem;margin:5px 0}#habitat .bedtimeSprite{position:absolute;width:96px;height:96px;image-rendering:pixelated;z-index:13;pointer-events:none;filter:drop-shadow(0 4px 1px #1438)}#habitat .bedtimeZzz{position:absolute;z-index:14;color:#f7f2ff;font-size:25px;font-weight:900;text-shadow:0 2px 4px #1a4669;pointer-events:none;animation:bedtimeFloat 1.7s ease-in-out infinite alternate}@keyframes bedtimeFloat{to{transform:translate(8px,-28px);opacity:.35}}`;document.head.appendChild(css);
function status(text){const el=$('bedtimeStoryText');if(el)el.textContent=text}
function update(){const el=$('bedtimeStoryCount');if(el)el.textContent='Cozy rests watched: '+routines}update();
function run(){if(busy||$('underwaterScene'))return;busy=true;
 const nest=read(DECOR).placed?.bed;const bounds=hab.getBoundingClientRect(),pr=pet.getBoundingClientRect();
 const w=pr.width||96,h=pr.height||96;
 const startX=pr.left-bounds.left,startY=pr.top-bounds.top;
 const endX=nest?Math.max(0,Math.min(bounds.width-w,nest.x/100*bounds.width-w*.5)):startX;
 const endY=nest?Math.max(0,Math.min(bounds.height-h,nest.y/100*bounds.height-h*.65)):startY;
 const sprite=document.createElement('img');sprite.className='bedtimeSprite';sprite.src=pet.getAttribute('src')||'frames/idle/00.png';sprite.alt='Totodile settling down for bedtime';sprite.style.width=w+'px';sprite.style.height=h+'px';sprite.style.left=startX+'px';sprite.style.top=startY+'px';
 hab.appendChild(sprite);const oldVisibility=pet.style.visibility;pet.style.visibility='hidden';
 const z=document.createElement('span');z.className='bedtimeZzz';z.textContent='Z z z';z.style.display='none';hab.appendChild(z);
 let finished=false;const finish=()=>{if(finished)return;finished=true;sprite.remove();z.remove();pet.style.visibility=oldVisibility;busy=false;routines++;save();update();status('Totodile wakes up, stretches, and is ready to explore again!')};
 const animate=(frames,opts)=>sprite.animate(frames,{fill:'forwards',...opts});
 status(nest?'Totodile is walking over to the cozy nest...':'Totodile is finding a comfortable place to rest...');
 const walk=animate([{left:startX+'px',top:startY+'px',transform:'translateY(0)'},{left:((startX+endX)/2)+'px',top:((startY+endY)/2)+'px',transform:'translateY(-7px)',offset:.5},{left:endX+'px',top:endY+'px',transform:'translateY(0)'}],{duration:1800,easing:'ease-in-out'});
 walk.onfinish=()=>{status(nest?'Totodile curls up in his cozy nest. Sweet dreams!':'Totodile curls up for a peaceful nap.');sprite.style.left=endX+'px';sprite.style.top=endY+'px';walk.cancel();const curl=animate([{transform:'rotate(0) scale(1)'},{transform:'rotate(18deg) scale(.82,.70) translateY(10px)'}],{duration:550,easing:'ease-in-out'});curl.onfinish=()=>{sprite.style.transform='rotate(18deg) scale(.82,.70) translateY(10px)';curl.cancel();z.style.left=(endX+w*.63)+'px';z.style.top=Math.max(0,endY-20)+'px';z.style.display='block';setTimeout(()=>{z.style.display='none';status('Totodile yawns and stretches awake!');const wake=animate([{transform:'rotate(18deg) scale(.82,.70) translateY(10px)'},{transform:'rotate(-7deg) scale(1.08,1.05)'},{transform:'rotate(0) scale(1)'}],{duration:750,easing:'ease-out'});wake.onfinish=()=>{sprite.style.transform='none';wake.cancel();const back=animate([{left:endX+'px',top:endY+'px'},{left:startX+'px',top:startY+'px'}],{duration:1100,easing:'ease-in-out'});back.onfinish=finish;setTimeout(finish,1400)};setTimeout(finish,1200)},3400)};setTimeout(finish,6500)};
 setTimeout(finish,9000);
}
// Keep the original Tuck In handler, which manages energy and bedtime counts.
tuck.addEventListener('click',run);
})();
