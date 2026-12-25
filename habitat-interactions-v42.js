/* Totodile Pocket Pal v4.2 - Interactive Habitat Decorations */
(()=>{'use strict';
const $=id=>document.getElementById(id),hab=$('habitat'),pet=$('pet'),layer=$('decorLayer');
if(!hab||!pet||!layer)return;
const KEY='totodile-pocket-interactions-v42',DECOR='totodile-pocket-decor-v41';
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}};
let saved=read(KEY),count=Number(saved.count)||0,enabled=saved.enabled!==false,busy=false,last=0;
const messages={flowers:'sniffs the wildflowers and wiggles happily!',reeds:'peeks through the river reeds!',stones:'hops onto the mossy stones!',ball:'nudges the beach ball and gives chase!',bed:'curls up in the cozy nest for a little rest!',log:'investigates the hollow driftwood!',mushrooms:'leans in to inspect the purple mushrooms!',duck:'plays with the rubber duck!'};
const fx={flowers:'🌸 ✨',reeds:'🌿',stones:'✨',ball:'⚽',bed:'💤',log:'🔍',mushrooms:'✨ 🍄',duck:'💦'};
const panel=document.createElement('section');panel.id='habitatInteractionPanel';panel.innerHTML='<h2>🐊 Habitat Discoveries</h2><p>Totodile explores decorations you place. Tap a decoration to invite him over, or let him investigate on his own.</p><label><input id="interactionAuto" type="checkbox" checked> Automatic exploration</label><p id="interactionCount"></p><p id="interactionMessage" role="status" aria-live="polite">Waiting for a curious little explorer...</p>';
const decorPanel=$('decorPanel'),habPanel=$('habitatPanel');if(decorPanel)decorPanel.after(panel);else if(habPanel)habPanel.appendChild(panel);
const css=document.createElement('style');css.textContent=`#habitatInteractionPanel{margin:12px 0;padding:12px;background:#eaf4e8;border:3px solid #719d8e;border-radius:12px;color:#25444b}#habitatInteractionPanel h2{font-size:1.05rem;margin:0 0 8px}#habitatInteractionPanel p{font-size:.86rem}#habitatInteractionPanel label{font-size:.88rem;font-weight:700}#habitat .habitatInteractionFX{position:absolute;z-index:15;pointer-events:none;font-size:24px;text-shadow:0 2px 3px #1a474a;animation:interactionFloat 1.7s ease-out forwards}@keyframes interactionFloat{from{opacity:0;transform:translateY(8px) scale(.6)}30%{opacity:1}to{opacity:0;transform:translateY(-44px) scale(1.2)}}`;document.head.appendChild(css);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({count,enabled}))}catch{}};
function update(){const c=$('interactionCount');if(c)c.textContent='Decoration interactions: '+count}
function available(){const placed=read(DECOR).placed||{};return Array.from(layer.querySelectorAll('.decorSprite')).filter(img=>{const name=(img.getAttribute('src')||'').split('/').pop().replace('.png','');return Boolean(placed[name])&&Boolean(messages[name])})}
function interact(img){if(busy||document.hidden||$('underwaterScene'))return;const id=(img.getAttribute('src')||'').split('/').pop().replace('.png','');if(!messages[id])return;
 const now=Date.now();if(now-last<2500)return;last=now;busy=true;
 const pr=pet.getBoundingClientRect(),ir=img.getBoundingClientRect(),hr=hab.getBoundingClientRect();
 const dx=(ir.left+ir.width*.5)-(pr.left+pr.width*.5),dy=(ir.top+ir.height*.5)-(pr.top+pr.height*.7);
 const a=pet.animate([{transform:'translate(0,0)',offset:0},{transform:`translate(${dx*.45}px,${dy*.45-9}px)`,offset:.4},{transform:`translate(${dx*.75}px,${dy*.75}px)`,offset:.7},{transform:'translate(0,0)',offset:1}],{duration:2600,easing:'ease-in-out'});
 const bubble=document.createElement('span');bubble.className='habitatInteractionFX';bubble.textContent=fx[id]||'✨';bubble.style.left=Math.max(10,ir.left-hr.left)+'px';bubble.style.top=Math.max(10,ir.top-hr.top-10)+'px';
 const message=$('interactionMessage');message.textContent='Totodile '+messages[id];
 // Show effect near the decoration while Totodile approaches.
 const show=()=>{if(!bubble.isConnected)hab.appendChild(bubble)};
 setTimeout(show,900);
 a.onfinish=()=>{busy=false;count++;save();update();bubble.remove()};
 a.oncancel=()=>{busy=false;bubble.remove()};
}
layer.addEventListener('click',e=>{const img=e.target.closest('.decorSprite');if(img)interact(img)});
// Automatic explorations only occur while the Habitat tab is visible.
let next=Date.now()+20000;
setInterval(()=>{if(!enabled||document.hidden||busy||$('underwaterScene'))return;const tab=$('habitatPanel');if(tab&&tab.classList.contains('hidden'))return;if(Date.now()<next)return;next=Date.now()+22000+Math.random()*14000;const items=available();if(items.length)interact(items[Math.floor(Math.random()*items.length)])},2000);
$('interactionAuto').checked=enabled;$('interactionAuto').onchange=e=>{enabled=e.target.checked;save();next=Date.now()+12000};update();
})();
