(()=>{
'use strict';
const frame=document.getElementById('pokedexFrame');
const hardware=frame?.querySelector('.hardware');
if(!hardware)return;
// Retire the ring, including older versions injected by other scripts.
const style=document.createElement('style');style.textContent=`
#puffRing{display:none!important}
#pokedexFrame .hardware{display:flex!important;align-items:center!important;gap:clamp(3px,1vw,10px)!important;flex-wrap:nowrap!important;min-width:0!important}
#pokedexFrame .hardware .lens{flex:none!important}
#pokedexFrame .hardware .light{flex:none!important}
#pokedexFrame .hardware>strong{margin-left:auto!important;min-width:0!important;font-size:clamp(9px,2vw,15px)!important;white-space:nowrap!important}
#foodCaseButtons{display:flex;align-items:center;justify-content:center;gap:clamp(2px,.7vw,7px);flex:none;margin-left:auto;min-width:0}
#pokedexFrame #foodCaseButtons button.foodCaseButton{position:relative!important;inset:auto!important;right:auto!important;top:auto!important;width:clamp(37px,7vw,54px)!important;height:clamp(40px,8vw,60px)!important;min-width:0!important;flex:none!important;transform:none!important;transform-origin:center!important;animation:none!important;transition:transform .12s ease,background .12s ease!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:0!important;filter:none!important;display:grid!important;place-items:center!important;cursor:pointer!important;overflow:visible!important}
#pokedexFrame #foodCaseButtons button.foodCaseButton img{display:block!important;width:100%!important;height:100%!important;object-fit:contain!important;image-rendering:pixelated!important;pointer-events:none!important}
#pokedexFrame #foodCaseButtons button.foodCaseButton:active{transform:translateY(2px)!important;filter:brightness(.90)!important}
#pokedexFrame #foodCaseButtons button.foodCaseButton:focus-visible{outline:3px solid #ffe185!important;outline-offset:2px!important}
@media(max-width:470px){#pokedexFrame .hardware .lens{width:40px!important;height:40px!important;border-width:5px!important}#pokedexFrame .hardware .light{width:9px!important;height:9px!important;border-width:1px!important}#pokedexFrame .hardware>strong{font-size:clamp(8px,2.4vw,11px)!important;letter-spacing:-.3px}#foodCaseButtons{gap:2px!important}}
@media(max-width:350px){#pokedexFrame .hardware .lens{width:33px!important;height:33px!important}#pokedexFrame #foodCaseButtons button.foodCaseButton{width:30px!important;height:35px!important}#pokedexFrame .hardware{gap:3px!important}}
`;document.head.appendChild(style);
const group=document.createElement('div');group.id='foodCaseButtons';group.setAttribute('role','group');group.setAttribute('aria-label','Food collections');
const configs=[['poffinCharm','poffin-button.webp','Poffin Case'],['puffCharm','puff-button.webp','Poké Puff Box'],['curryCharm','curry-button.webp','Curry Bento Box']];
for(const [id,src,label] of configs){
 const button=document.getElementById(id);
 if(!button)continue;
 button.classList.add('foodCaseButton');button.type='button';button.title='Open '+label;button.setAttribute('aria-label','Open '+label);
 let img=button.querySelector('img');if(!img){img=document.createElement('img');button.appendChild(img)}
 img.src='food-button-art/'+src;img.alt='';group.appendChild(button);
}
const title=hardware.querySelector('strong');if(title)hardware.insertBefore(group,title);else hardware.appendChild(group);
const ring=document.getElementById('puffRing');if(ring)ring.remove();
})();