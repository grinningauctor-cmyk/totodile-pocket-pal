/* Totodile Pocket Pal v4.6.1: illustrated keepsake gallery. Additive, no save-data changes. */
(()=>{'use strict';
const gallery=document.getElementById('buddyGallery');if(!gallery)return;
const base='friendship-art/';
const milestone={'25':'first-adventure.png','50':'growing-closer.png','75':'playtime-pals.png','100':'best-buddies.png'};
const surprise={gift:['gift-for-you.png','favorite-things.png'],thought:['thought-of-you.png','weather-fun.png'],welcome:['favorite-things.png','weather-fun.png']};
function artwork(title,story,id){
 const match=/^Friendship (25|50|75|100)!$/.exec(title);
 if(match)return milestone[match[1]];
 const kind=title==='A Gift for You'?'gift':title==='Thinking of You'?'thought':title==='Welcome Home!'?'welcome':'';
 if(!kind)return '';
 const options=surprise[kind];
 // Stable variation by saved memory ID; existing and future memories keep their assigned art.
 let hash=0;for(const ch of String(id)){hash=(hash*31+ch.charCodeAt(0))>>>0}
 return options[hash%options.length];
}
function render(){
 let memories=[];try{const s=JSON.parse(localStorage.getItem('totodile-pocket-best-buddy-v46')||'{}');memories=Array.isArray(s.memories)?s.memories:[]}catch{}
 const cards=gallery.querySelectorAll('.buddyMemory');
 cards.forEach((card,index)=>{
  const memory=memories[index];if(!memory)return;
  const file=artwork(memory.title,memory.story,memory.id);if(!file)return;
  const url=base+file;
  let img=card.querySelector('img');
  if(!img){img=document.createElement('img');card.insertBefore(img,card.firstChild)}
  if(img.getAttribute('data-friendship-art')===url)return;
  const original=img.getAttribute('src')||memory.image||'';
  img.setAttribute('data-friendship-art',url);
  img.alt='8-bit friendship illustration: '+memory.title;
  img.style.aspectRatio='3 / 4';img.style.objectFit='contain';img.style.background='#f6ebd1';
  img.onerror=()=>{img.onerror=null;if(original)img.src=original};
  img.src=url;
 });
}
let scheduled=false;
new MutationObserver(()=>{if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;render()})}).observe(gallery,{childList:true,subtree:false});
render();
})();
