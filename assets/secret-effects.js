// Efectos vectoriales exclusivos. Cada trayectoria usa coordenadas de un lienzo 240 × 180.
// Las posiciones estáticas también componen la insignia cuando se reduce el movimiento.
const stamp=(shape,x,y,size,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})">${shape}</g>`;
const particle=(type,shape,x,y,size,delay,angle=0)=>stamp(
  `<g class="${type}" style="--lag:-${delay}s">${shape}</g>`,x,y,size,angle
);
const star='<path d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12" fill="#fffbe2" stroke="currentColor" stroke-width=".7"/>';
const glints=points=>points.map(p=>particle('fxStar',star,...p)).join('');
const heart='<path fill="#ff4c86" stroke="#ffbddf" stroke-width="1.2" d="M0 9C-2 6-12 1-10-6Q-6-14 0-7Q7-14 10-6C12 1 2 6 0 9Z"/><path d="M-7-4Q-6-7-4-6" stroke="#fff" stroke-width="2"/>';
const paw='<g fill="#ffcd61" stroke="#fff0af" stroke-width=".8"><path d="M-9 6Q0-10 9 6C13 14 4 12 0 11C-4 12-13 14-9 6Z"/><ellipse cx="-11" cy="-3" rx="3.1" ry="4.7" transform="rotate(-24 -11 -3)"/><ellipse cx="-4" cy="-9" rx="3.1" ry="4.6"/><ellipse cx="4" cy="-9" rx="3.1" ry="4.6"/><ellipse cx="11" cy="-3" rx="3.1" ry="4.7" transform="rotate(24 11 -3)"/></g>';
const petal='<path d="M-9-6Q5-12 9 6Q-5 11-9-6" fill="#db2b65" stroke="#ff729c" stroke-width="1"/><path d="M-7-5Q3-5 8 5" stroke="#ffb6c9" stroke-width="1"/>';
const drop='<path fill="#45baff" stroke="#d9f6ff" stroke-width="1.2" d="M0-12C-1-8-8 0-8 5A8 8 0 1 0 8 5C8 0 1-8 0-12"/><path d="M-4 2Q-6 6-2 9" stroke="white" stroke-width="2.6"/>';
const pearl='<circle r="8" fill="#fdfaf1" stroke="#89deda" stroke-width="1.3"/><path d="M-6 2Q-1 7 5 0Q4 6 0 6Q-5 6-6 2" fill="#94cfdc"/><circle cx="-2.6" cy="-3" r="2" fill="white"/>';
const shaft='<path d="M-41 0H6M-17-6L-12 0-17 6M-23-6L-18 0-23 6" stroke="#ffcc64" stroke-width="2.2"/><path d="M-6-7L12 0-6 7-2 0Z" fill="#fff2af" stroke="#ffbd40" stroke-width="1.3"/>';

function heartbeat(){
 const outline='<path d="M120 162C105 151 26 104 41 58C51 22 91 24 120 52C149 24 189 22 199 58C214 104 135 151 120 162Z" stroke="#ff7aab" stroke-width="1.8"/>';
 return `<g class="fxPulse">${outline}</g><g class="fxPulse echo">${outline}</g>`+
  [[30,87,.85,1.2,-16],[62,116,.56,3,8],[52,49,.66,.6,20],[194,58,.75,1.9,18],[208,103,.97,3.5,10],[178,132,.64,2.3,-14]].map(p=>particle('fxHearts',heart,...p)).join('')+
  glints([[37,63,.72,1],[204,74,.84,.15],[70,137,.59,1.8]]);
}
function cupid(){
 const path='<path stroke="currentColor" stroke-width="1.35" d="M14 112Q35 82 81 40M159 140Q205 98 226 68"/>';
 return path+particle('fxArrow',shaft,47,74,.97,1.9,132)+particle('fxArrow',shaft,193,106,.97,3.8,132)+
  glints([[40,119,.83,.2],[72,37,.85,1.5],[177,131,.65,1.1],[206,65,1.07,2],[96,19,.63,1],[146,154,.56,.2]])+
  particle('fxJewel',heart,184,43,.65,1,-12)+particle('fxJewel',heart,58,131,.59,2,10);
}
function tracks(){
 return '<path stroke="#61eed4" opacity=".48" stroke-dasharray="1 6" stroke-width="2.6" d="M75 145Q-4 82 81 28M165 145Q244 82 159 28"/>'+
  [[62,129,.87,3.24,-39],[39,92,.72,2.7,-6],[61,54,.66,2.16,35],[175,128,.87,1.62,39],[201,89,.72,1.08,6],[177,51,.66,.54,-35]].map(p=>particle('fxStep',paw,...p)).join('')+
  glints([[28,64,.74,2.1],[207,119,.9,1],[119,24,.8,.22]]);
}
function sunrise(){
 const rays=Array.from({length:24},(_,i)=>`<path d="M117 53L120 ${i%2?10:1}L123 53Z" transform="rotate(${15*i} 120 90)" fill="${i%2?'#ffe988':'#fffbd2'}" opacity="${i%2?.45:.78}"/>`).join('');
 return `<g class="fxRays">${rays}</g>
 <g class="fxHalo"><ellipse cx="120" cy="21" rx="47" ry="10" stroke="#ffaf24" stroke-width="5"/><ellipse cx="120" cy="20" rx="47" ry="10" stroke="#fffee1" stroke-width="2"/>${stamp(star,162,16,.86)}</g>`+
 glints([[33,76,1,1.2],[52,119,.64,.8],[209,73,.9,.39],[184,129,.82,2],[69,37,.7,1.7],[176,41,.51,1.35]]);
}
function rain(){
 return [[45,61,.97,.6,9],[71,115,.76,1.75,-14],[32,105,.61,2.25,18],[193,49,.93,1.55,-8],[211,95,.65,.28,12],[174,121,.86,2.4,-15]].map(p=>particle('fxPetal',petal,...p)).join('')+
  particle('fxTear',drop,57,100,.72,1.2)+particle('fxTear',drop,190,96,.75,2.85)+
  '<ellipse class="fxRipple" cx="120" cy="162" rx="42" ry="6" stroke="#91deff" stroke-width="1.7"/>'+
  glints([[68,145,.52,.35],[179,137,.59,1.2],[196,72,.5,1.75]]);
}
function nacre(){
 const ribbons='<path stroke="#9bece4" stroke-width="1.6" d="M14 99Q4 76 40 60M206 119Q241 94 222 82"/><path stroke="#fff8e7" stroke-width="1.3" d="M16 107Q8 116 52 128M191 49Q223 51 228 65"/>';
 return ribbons+[[21,84,.9,.9],[44,118,.67,2.6],[55,45,.52,1.6],[190,49,.72,.5],[217,90,1,2],[198,125,.58,3.2]].map(p=>particle('fxPearl',pearl,...p)).join('')+
  glints([[27,111,.86,2],[209,62,.98,.4],[190,138,.68,1.5],[66,33,.66,.77]]);
}

const effects=new Map([
 ['boyfriend',['hearts',heartbeat]],['primera-vista',['cupid',cupid]],['good-boy',['paws',tracks]],
 ['elegido',['sun',sunrise]],['no-correspondido',['rain',rain]],['cumlicker',['nacre',nacre]]
]);
export function secretFrame(id,emblem){
 const effect=effects.get(id);
 if(!effect)return emblem;
 const [name,draw]=effect;
 return `<span class="secretArt" data-fx="${name}"><svg aria-hidden="true" focusable="false" viewBox="0 0 240 180">${draw()}</svg>${emblem}</span>`;
}
