/* Totodile Pocket Pal v4.4.2 - Collapsible game sections */
(()=>{'use strict';
const KEY='totodile-pocket-panels-v442';
const sections=[
 ['toyPlayPanel','🏖️ Toy Playtime'],
 ['timePanel','🌙 Riverside Clock'],
 ['weatherPanel','🌦️ Riverside Weather'],
 ['habitatInteractionPanel','🐊 Habitat Discoveries'],
 ['trainingGrounds','🏅 Trick Training Grounds'],
 ['researchPanel','🔎 Pokédex Research'],
 ['adventurePanel','🎣 Riverside Adventures']
];
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(saved))}catch{}};
const css=document.createElement('style');css.textContent=`
.collapsibleGameSection{padding:0!important;overflow:hidden;min-height:0!important}
.collapsibleGameSection>.gameAccordion{margin:0;min-height:0}
.collapsibleGameSection>.gameAccordion>summary{cursor:pointer;list-style:revert;padding:14px 18px;font-size:1.04rem;font-weight:800;color:inherit;user-select:none}
.collapsibleGameSection>.gameAccordion>summary:hover{background:#a6d7d322}
.collapsibleGameSection>.gameAccordion>summary:focus-visible{outline:3px solid #168aa0;outline-offset:-3px}
.collapsibleGameSection>.gameAccordion>.gameAccordionContent{padding:0 13px 14px;min-width:0}
.collapsibleGameSection>.gameAccordion>.gameAccordionContent>h1:first-child,.collapsibleGameSection>.gameAccordion>.gameAccordionContent>h2:first-child,.collapsibleGameSection>.gameAccordion>.gameAccordionContent>h3:first-child{display:none}
.collapsibleGameSection>.gameAccordion:not([open]){min-height:0}
`;document.head.appendChild(css);
for(const [id,title] of sections){
 const section=document.getElementById(id);if(!section||section.querySelector(':scope > details.gameAccordion'))continue;
 const details=document.createElement('details');details.className='gameAccordion';
 const summary=document.createElement('summary');summary.textContent=title;
 const content=document.createElement('div');content.className='gameAccordionContent';
 // Move existing live controls instead of cloning them: listeners, timers, and state remain intact.
 while(section.firstChild)content.appendChild(section.firstChild);
 details.append(summary,content);section.appendChild(details);section.classList.add('collapsibleGameSection');
 details.open=saved[id]===true;
 details.addEventListener('toggle',()=>{saved[id]=details.open;save()});
}
})();
