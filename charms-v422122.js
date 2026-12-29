(()=>{'use strict';const frame=document.getElementById('pokedexFrame');if(!frame)return;
const css=document.createElement('style');css.textContent=`
#pokedexFrame{position:relative;overflow:visible!important;isolation:isolate}
#puffRing{position:absolute!important;right:-22px!important;top:-32px!important;width:65px!important;height:65px!important;border:7px solid #aeb8c4!important;border-top-color:#f1f2f5!important;border-left-color:#e5e9ed!important;border-right-color:#636b78!important;border-bottom-color:#b9c5cf!important;border-radius:50%!important;box-shadow:inset 2px 2px #535c68,1px 2px 0 2px #3e4751,0 3px 5px #0005!important;z-index:10!important;pointer-events:none;transform:rotate(-12deg)!important}
#poffinCharm,#puffCharm,#curryCharm{position:absolute!important;border:0!important;background:transparent!important;padding:0!important;cursor:pointer!important;z-index:12!important;filter:drop-shadow(2px 3px 2px #321b1b88);animation:charmDangle 4.2s ease-in-out infinite alternate;transition:filter .2s}
#poffinCharm{right:39px!important;top:17px!important;width:69px!important;height:86px!important;--angle:-13deg;animation-delay:-1.4s;transform-origin:77% 7%!important}
#curryCharm{right:-7px!important;top:35px!important;width:68px!important;height:78px!important;--angle:1deg;animation-delay:-.5s;transform-origin:50% 6%!important}
#puffCharm{right:-53px!important;top:17px!important;width:65px!important;height:86px!important;--angle:13deg;animation-delay:-2.2s;transform-origin:25% 7%!important}
#poffinCharm img,#puffCharm img,#curryCharm img{display:block;width:100%;height:100%;object-fit:contain;pointer-events:none}
#poffinCharm:hover,#puffCharm:hover,#curryCharm:hover{filter:drop-shadow(0 0 5px #fff2ad)}
#poffinCharm:focus-visible,#puffCharm:focus-visible,#curryCharm:focus-visible{outline:3px solid #ffe08a;outline-offset:3px}
@keyframes charmDangle{0%{transform:rotate(calc(var(--angle) - 3deg))}100%{transform:rotate(calc(var(--angle) + 3deg))}}
@media(max-width:420px){#puffRing{right:-17px!important;top:-26px!important;width:55px!important;height:55px!important;border-width:6px!important}#poffinCharm{right:29px!important;top:15px!important;width:54px!important;height:69px!important}#curryCharm{right:-7px!important;top:29px!important;width:54px!important;height:63px!important}#puffCharm{right:-43px!important;top:15px!important;width:53px!important;height:69px!important}}
@media(prefers-reduced-motion:reduce){#poffinCharm,#puffCharm,#curryCharm{animation:none!important;transform:rotate(var(--angle))!important}}
`;document.head.appendChild(css);
const charm=document.createElement('button');charm.id='curryCharm';charm.type='button';charm.setAttribute('aria-label','Open Curry Bento Box');charm.title='Curry Bento Box';charm.innerHTML='<img src="curry-art/curry-bento.webp" alt="">';frame.appendChild(charm);
charm.addEventListener('click',()=>{window.dispatchEvent(new Event('riverside:openCurry'));const shelf=document.querySelector('#curryShelf');if(shelf)shelf.click()});
})();
