/* Totodile Pocket Pal v4.1 - Riverside Decorations */
(()=>{'use strict';
const $=id=>document.getElementById(id),hab=$('habitat'),tab=$('habitatPanel');if(!hab||!tab)return;
const SAVE='totodile-pocket-decor-v41',ADVENTURES='totodile-pocket-adventures-v35';
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const data=read(SAVE),state={owned:{},placed:{},...data};state.owned=state.owned||{};state.placed=state.placed||{};
const catalog=[
{id:'flowers',name:'Gracidea Flower Patch',cost:'shells',qty:1,x:22,y:64},
{id:'reeds',name:'Lotad Lily Pads',cost:'pebbles',qty:1,x:52,y:61},
{id:'stones',name:'Moss Rock',cost:'pebbles',qty:2,x:70,y:74},
{id:'ball',name:'Poké Ball Play Toy',cost:'fish',qty:1,x:29,y:81},
{id:'bed',name:'Substitute Doll Cushion',cost:'shells',qty:2,x:12,y:78},
{id:'log',name:'Pokémon Training Stump',cost:'pebbles',qty:3,x:42,y:75},
{id:'mushrooms',name:'Tiny Mushroom Cluster',cost:'shells',qty:3,x:62,y:81},
{id:'duck',name:'Psyduck Bath Toy',cost:'shinyFish',qty:1,x:82,y:55}
];
const panel=document.createElement('section');panel.id='decorPanel';panel.innerHTML='<h2>🌿 Riverside Decorations</h2><p>Exchange discoveries from fishing and treasure hunting for pixel-art decorations. Choose Place to display an item, then tap it in the habitat to reposition it.</p><p id="decorWallet"></p><div id="decorCatalog"></div><p id="decorStatus" role="status" aria-live="polite"></p>';
const clock=$('timePanel'),weather=$('weatherPanel');if(weather&&weather.parentElement===tab)weather.after(panel);else if(clock&&clock.parentElement===tab)clock.after(panel);else tab.appendChild(panel);
const layer=document.createElement('div');layer.id='decorLayer';hab.appendChild(layer);
const style=document.createElement('style');style.textContent=`#decorPanel{margin:14px 0;padding:13px;background:#eef5e8;border:3px solid #719c8b;border-radius:12px;color:#25454b}#decorPanel h2{font-size:1.08rem;margin:0 0 8px}#decorPanel p{font-size:.85rem}#decorCatalog{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.decorCard{background:#fff;border:2px solid #b4d0be;border-radius:10px;padding:8px;text-align:center;min-width:0}.decorCard img{display:block;width:76px;height:68px;object-fit:contain;image-rendering:pixelated;margin:0 auto 5px}.decorCard strong{display:block;font-size:.85rem}.decorCard small{display:block;color:#52646b;margin:4px 0}.decorCard button{border:0;background:#2f7d86;color:#fff;border-radius:7px;padding:7px 9px;font-weight:700;cursor:pointer;max-width:100%}.decorCard button:disabled{opacity:.55}#decorLayer{position:absolute;inset:0;z-index:5;pointer-events:none}#decorLayer .decorSprite{position:absolute;width:15%;height:19%;object-fit:contain;image-rendering:pixelated;transform:translate(-50%,-50%);pointer-events:auto;cursor:grab;touch-action:none;filter:drop-shadow(1px 3px 1px #143d3b55)}#decorLayer .decorSprite:focus-visible{outline:3px solid #fff59a}@media(max-width:420px){#decorCatalog{grid-template-columns:repeat(2,minmax(0,1fr))}}`;document.head.appendChild(style);
  // Underwater scene exists only while Fishing or Treasure Hunt is active.
  const habitatOnlyStyle=document.createElement('style');habitatOnlyStyle.id='habitatOnly418';habitatOnlyStyle.textContent='#habitat:has(#underwaterScene) #decorLayer,#habitat:has(#underwaterScene) #seasonal49Placed,#habitat:has(#underwaterScene) #season48Scenery,#habitat:has(#underwaterScene) #season48Particles,#habitat:has(#underwaterScene) #wildlife413Visitor{display:none!important}';document.head.appendChild(habitatOnlyStyle);
const asset=id=>'decorations/'+id+'.png';
const inv=()=>read(ADVENTURES).inventory||{};
function placeSprites(){layer.replaceChildren();for(const item of catalog){const pos=state.placed[item.id];if(!pos)continue;const img=document.createElement('img');img.className='decorSprite';img.src=asset(item.id);img.alt=item.name;img.title='Drag to move '+item.name;img.style.left=pos.x+'%';img.style.top=pos.y+'%';img.tabIndex=0;img.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();img.setPointerCapture(e.pointerId)});img.addEventListener('pointermove',e=>{if(!img.hasPointerCapture(e.pointerId))return;const r=hab.getBoundingClientRect();const x=Math.max(8,Math.min(92,(e.clientX-r.left)/r.width*100));const y=Math.max(12,Math.min(90,(e.clientY-r.top)/r.height*100));img.style.left=x+'%';img.style.top=y+'%';state.placed[item.id]={x,y}});img.addEventListener('pointerup',()=>{write(SAVE,state)});img.addEventListener('pointercancel',()=>{write(SAVE,state)});img.addEventListener('keydown',e=>{const p=state.placed[item.id];if(!p)return;const dx=e.key==='ArrowLeft'?-2:e.key==='ArrowRight'?2:0,dy=e.key==='ArrowUp'?-2:e.key==='ArrowDown'?2:0;if(!dx&&!dy)return;e.preventDefault();p.x=Math.max(8,Math.min(92,p.x+dx));p.y=Math.max(12,Math.min(90,p.y+dy));img.style.left=p.x+'%';img.style.top=p.y+'%';write(SAVE,state)});layer.appendChild(img)}}
function render(){const wallet=inv();$('decorWallet').textContent='Adventure supplies: 🐚 '+(wallet.shells||0)+' · 🪨 '+(wallet.pebbles||0)+' · 🐟 '+(wallet.fish||0)+' · ✨ '+(wallet.shinyFish||0);const grid=$('decorCatalog');grid.replaceChildren();for(const item of catalog){const card=document.createElement('div');card.className='decorCard';const img=document.createElement('img');img.src=asset(item.id);img.alt='Pixel-art '+item.name;const name=document.createElement('strong');name.textContent=item.name;const cost=document.createElement('small');cost.textContent=item.qty+' '+({shells:'shell(s)',pebbles:'stone(s)',fish:'fish',shinyFish:'sparkling fish'}[item.cost]);const btn=document.createElement('button');const owned=Boolean(state.owned[item.id]),placed=Boolean(state.placed[item.id]);btn.textContent=owned?(placed?'Put away':'Place'):'Unlock';btn.disabled=!owned&&(Number(wallet[item.cost])||0)<item.qty;btn.onclick=()=>{if(!state.owned[item.id]){const s=read(ADVENTURES);s.inventory=s.inventory||{};if((Number(s.inventory[item.cost])||0)<item.qty)return;s.inventory[item.cost]-=item.qty;if(!write(ADVENTURES,s)){return}state.owned[item.id]=true;$('decorStatus').textContent='Unlocked '+item.name+'!'}else if(state.placed[item.id]){delete state.placed[item.id]}else{state.placed[item.id]={x:item.x,y:item.y}}write(SAVE,state);render();placeSprites()};card.append(img,name,cost,btn);grid.appendChild(card)}}
// Stage 4A: rolling is visual-only and runs after the existing Play action.
let rolling=false;
const rollStyle=document.createElement('style');
rollStyle.textContent=`#decorRollBall{position:absolute;width:64px;height:64px;object-fit:contain;image-rendering:pixelated;pointer-events:none;z-index:8;transform-origin:center;animation:decorBallRoll 1.8s ease-in-out forwards}@keyframes decorBallRoll{0%,10%{transform:translate(0,0) rotate(0deg)}55%{transform:translate(68px,0) rotate(255deg)}72%{transform:translate(91px,0) rotate(330deg)}80%{transform:translate(96px,-8px) rotate(350deg)}90%{transform:translate(100px,0) rotate(360deg)}100%{transform:translate(100px,0) rotate(360deg)}}@media(prefers-reduced-motion:reduce){#decorRollBall{animation:none}}`;
document.head.appendChild(rollStyle);
function rollBall(){
 if(rolling||!state.placed.ball||!state.owned.ball||document.querySelector('#habitat #underwaterScene'))return;
 const placed=layer.querySelector('img[src="decorations/ball.png"]');if(!placed)return;
 rolling=true;
 const overlay=document.createElement('img');overlay.id='decorRollBall';overlay.src='decoration-motion/ball-roll.png';overlay.alt='';overlay.setAttribute('aria-hidden','true');
 const pos=state.placed.ball;
 overlay.style.left=`calc(${pos.x}% - 32px)`;overlay.style.top=`calc(${pos.y}% - 32px)`;
 placed.style.visibility='hidden';layer.appendChild(overlay);
 const cleanup=()=>{overlay.remove();placed.style.visibility='';rolling=false};
 setTimeout(cleanup,1800);
}
const playButton=$('playBtn');if(playButton)playButton.addEventListener('click',()=>{if(!rolling)rollBall()});
render();placeSprites();document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
})();
