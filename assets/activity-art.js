import {local as L} from './language.js';
import {secretFrame} from './secret-effects.js';
import {certificateSize} from './shadow-achievement.js';
const art=Object.fromEntries(JSON.parse(document.getElementById('activityArt').textContent));
export const img=id=>`<img alt="" src="${art[id]}">`;
export const editPen='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4"/></svg>';
export const editLabel=L('Editar perfil','Edit profile','编辑资料');
export const camera='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4"/></svg>';
const stackable=new Set(['primer-voto','voto-ganador','oraculo','triple-vision','rescatista','doble-intuicion','bendito-rng','cumlicker']);
const stages=[
  [1,L('Original','Original','初始')],
  [5,L('Plata','Silver','白银')],
  [10,L('Oro','Gold','黄金')],
  [25,L('Amatista','Amethyst','紫晶')],
  [50,L('Diamante','Diamond','钻石')],
  [100,L('Prisma','Prism','棱彩')]
];
// La escala es visual. La cantidad ganada y los puntos se calculan aparte.
const certificateStages=[1,2,3,5,7,10].map((qty,i)=>[qty,stages[i][1]]);
const levelsFor=r=>r.id==='cumlicker'?certificateStages:stages;
export const tier=r=>stackable.has(r.id)?levelsFor(r).findLastIndex(([n])=>r.qty>=n):-1;
export function medalPicture(r){
 const n=tier(r);
 const emblem=n<1?img(r.id):`<span class="evoArt" data-tier="${n}" aria-label="${stages[n][1]}" role="img"><i></i>${img(r.id)}<span class="orbit"></span>${n>=4?'<span class="orbit satellites"></span>':''}</span>`;
 return r.hidden&&r.qty>0?secretFrame(r.id,emblem):emblem;
}
export function evolution(r){
 const active=tier(r);
 if(active<0)return '';
 const scale=levelsFor(r),next=scale[active+1],remaining=next?next[0]-r.qty:0;
 const hint=next?L('Te falta'+(remaining===1?' ':'n ')+remaining+' para '+next[1],remaining+' more for '+next[1],'还需 '+remaining+' 枚升至'+next[1]):L('Nivel máximo','Max level','已达最高等级');
 const track=scale.map(([n,label],i)=>`<div data-tier="${i}" class="${active>=i?'lit':''}" title="${label}"><i></i><small>×${n}</small></div>`).join('');
 let note='';
 if(r.id==='cumlicker'){
   const total=next&&next[0]*certificateSize;
   const text=next?L(next[1]+' se desbloquea al resolver '+total+' misterios en total.','Solve '+total+' mysteries in total to unlock '+next[1]+'.','累计解开 '+total+' 个谜题即可解锁'+next[1]+'。'):
     L('Seguirás ganando medallas y PA cada cinco misterios.','Keep earning medals and PA every five mysteries.','此后每解开五个谜题仍可获得勋章和积分。');
   note='<small class="sealGoal">'+text+'</small>';
 }
 return `<section class="evolution" data-tier="${active}"><div class="spread"><b>${L('Evolución','Evolution','勋章进阶')} · ${scale[active][1]}</b><small>${hint}</small></div><div class="gemTrack">${track}</div>${note}</section>`;
}
export const visualNote=L('Las medallas de esta lista cambian de aspecto en ×5, ×10, ×25, ×50 y ×100. Conservan su rareza y sus PA.','The medals listed here change appearance at ×5, ×10, ×25, ×50 and ×100. Their rarity and PA value stay the same.','下列勋章在累计 5、10、25、50 和 100 枚时改变外观，稀有度和积分保持不变。');
