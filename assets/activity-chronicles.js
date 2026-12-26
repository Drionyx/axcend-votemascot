import {local as L} from './language.js';
import {escapeHTML as esc} from './common.js';
import {championName} from './champion-names.js';
import {img} from './activity-art.js';
import {bookKey,count,perSeason} from './activity-data.js';

const heading=L('Crónicas de AXN','AXN Chronicles','AXN 纪事');
const book='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6q-5-4-10-2v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15M5 9l4 1m-4 3 4 1M15 10l4-1m-4 5 4-1"/></svg>';
const season=n=>L('Temporada '+n,'Season '+n,'第 '+n+' 赛季');
export const journalLink=s=>`<button type="button" class="issue" data-go="chronicle-${s.id}">${book}<b>${heading}</b><span>${season(s.id)} ↗</span></button>`;
export const coming=s=>`<div class="issue pending">${book}<div><b>${heading}</b><small>${L('La primera edición se publica al cerrar la octava ronda.','The first edition arrives when round eight closes.','第八轮结算后将发布第一期。')}</small></div><span>${s?.rounds.length||0} / 8</span></div>`;
const outcome=method=>method==='rng'?L('Dados','Dice','掷骰'):method==='rescate'?L('Rescate','Rescue','救援'):method==='votos'?L('Votos','Vote','投票'):'—';
const leaders=map=>{
 const best=Math.max(0,...map.values());
 return {best,keys:[...map].filter(([,n])=>best&&n===best).map(([key])=>key)};
};
// La clave de historial incluye al ganador. El token completo puede contener guiones bajos.
export function summarize(s,results){
 const byKey=new Map();
 for(const [key,h] of Object.entries(results||{})){
   if(!h||typeof h.ganador!=='string'||!key.endsWith('_'+h.ganador))continue;
   const code=bookKey(key.slice(0,-h.ganador.length-1));
   if(s.rounds.some(r=>r.key===code))byKey.set(code,h);
 }
 let dice=0,rescued=0,mysteries=0,games=0,details=0,counts=0;
 const votes=new Map(),hits=new Map(),attempts=new Map(),wins=[];
 for(const r of s.rounds){
   const match=byKey.get(r.key);wins.push(match);
   if(match){
     if(match.metodo==='rng')dice++;
     if(match.metodo==='rescate')rescued++;
     if(['rng','rescate','votos'].includes(match.metodo))games++;
     if(match.votosFinales){
       counts++;
       for(const [name,n] of Object.entries(match.votosFinales)){
         votes.set(name,(votes.get(name)||0)+count(n));
       }
     }else if(r.version===2&&match.metodo==='rescate')counts++;
   }
   if(r.version!==2)continue;
   details++;
   for(const [id,p] of Object.entries(r.jugadores||{})){
     if(p.d===1)mysteries++;
     if(p.p===1)attempts.set(id,(attempts.get(id)||0)+1);
     if(p.h===1)hits.set(id,(hits.get(id)||0)+1);
   }
 }
 return {wins,dice,rescued,mysteries,games,details,counts,favorite:leaders(votes),oracle:leaders(hits),attempts};
}
function portrait(name){
 const card=[...document.querySelectorAll('#grid .vote-btn')].find(b=>b.dataset.vote===name)?.closest('.card');
 const url=card?.querySelector('img')?.getAttribute('src');
 return url?`<img class="thumb" src="${esc(url)}" alt="">`:img('voto-ganador');
}
const sample=n=>L('Datos de '+n+' de '+perSeason+' rondas','Data from '+n+' of '+perSeason+' rounds','数据来自 '+n+'/'+perSeason+' 轮');
const plural=(n,s,p,en,ep,zh)=>L(n+' '+(n===1?s:p),n+' '+(n===1?en:ep),n+zh);
function headline(s,x){
 const [first,second]=s.board;
 if(!first)return '';
 const user=esc(first.name),lead=second&&first.points-second.points;
 if(lead===0)return L(
   'Empate en PA. '+user+' se llevó la copa '+(first.played>second.played?'por participar en más rondas.':'por llegar antes al puntaje final.'),
   'Tied on PA! '+user+' took the trophy '+(first.played>second.played?'by playing more rounds.':'by reaching the final score first.'),
   '积分相同！'+user+(first.played>second.played?' 凭借更多参赛轮次夺冠。':' 率先达到最终积分，获得冠军。'));
 if(lead&&lead<=15)return L('¡Por un pelo! Solo '+lead+' PA separaron a '+user+' del segundo puesto.','A photo finish! '+user+' won by just '+lead+' PA.','险胜！'+user+' 仅以 '+lead+' 分的优势夺冠。');
 if(x.games===8&&x.dice>=2)return L('Los dados tuvieron la última palabra en '+x.dice+' de las ocho rondas. ¡Que alguien revise esas patitas!','The dice settled '+x.dice+' of eight rounds. Someone check those paws!','八轮中有 '+x.dice+' 轮由骰子决定。快检查一下那些爪子！');
 if(x.details===8&&x.oracle.best===8)return L('Ocho rondas y ocho aciertos. ¡El Oráculo va a tener que compartir su bola de cristal!','Eight rounds, eight correct predictions. The Oracle may need to share that crystal ball!','八轮全中！先知该把水晶球借出去啦！');
 if(x.games===8&&x.rescued>0)return L('El clan sacó las garras. La sala de rescate decidió '+x.rescued+' de las ocho rondas.','Claws out! Rescues decided '+x.rescued+' of the eight rounds.','公会齐心协力，救援决定了八轮中的 '+x.rescued+' 轮。');
 return first.played===8?L(user+' sumó en las ocho rondas y se llevó la copa. ¡Asistencia perfecta!',user+' scored in all eight rounds and took the trophy. A perfect run!',user+' 在全部八轮中获得积分并夺冠。全勤登顶！'):L(user+' cerró la temporada en lo más alto del podio.',user+' finished the season on top of the podium.',user+' 在本赛季登上了冠军领奖台。');
}
export function chronicle(s,results,cup){
 const x=summarize(s,results),best=s.board[0],players=new Map(s.board.map(p=>[p.id,p.name]));
 const points=s.board.reduce((n,v)=>n+v.points,0),full=s.board.filter(v=>v.played===perSeason).length;
 const highlights=[];
 const box=(icon,label,main,sub='')=>highlights.push(`<div class="newsStat">${icon}<div><small>${label}</small><strong>${main}</strong>${sub?'<small>'+sub+'</small>':''}</div></div>`);
 const champ=n=>esc(championName(n));
 const join=names=>names.join(' · ');
 if(x.favorite.best){
  const names=x.favorite.keys;
  box(portrait(names[0]),L('Favorito del clan','Clan favorite','公会最爱'),join(names.map(champ)),plural(x.favorite.best,'voto','votos','vote','votes',' 票')+(names.length>1?L(' por personaje',' each',' / 角色'):'')+(x.counts<8?' · '+sample(x.counts):''));
 }
 if(x.details&&x.oracle.best){
  const names=x.oracle.keys.map(id=>esc(players.get(id)||id)+' ('+x.oracle.best+'/'+x.attempts.get(id)+')');
  box(img('oraculo'),L('Más aciertos del Oráculo','Most correct predictions','预测命中最多'),join(names),L('Aciertos / predicciones','Hits / predictions','命中 / 预测'));
 }
 if(x.games){
   box(img('bendito-rng'),L('Desempates por dados','Dice tiebreakers','掷骰决胜'),String(x.dice));
   box(img('rescatista'),L('Rescates exitosos','Successful rescues','成功救援'),String(x.rescued));
 }
 if(x.details)box(img('pa'),L('Misterios resueltos','Mysteries solved','解谜成功次数'),String(x.mysteries));
 box(img('miembro-ejemplar'),L('Participación perfecta','Perfect participation','全程参与'),plural(full,'miembro','miembros','player','players',' 人'),L('Con PA en las ocho rondas','PA in all eight rounds','八轮均有积分'));
 const reel=x.wins.map((w,i)=>`<div class="roundStill"><span>0${i+1}</span>${w?portrait(w.ganador):img('pa')}<div><b>${w?champ(w.ganador):'—'}</b><small>${outcome(w?.metodo)}</small></div></div>`).join('');
 const caption=!x.details?L('Esta edición es anterior al registro del Oráculo y del misterio por ronda.','This edition predates per-round Oracle and mystery stats.','本赛季未记录逐轮预测和解谜数据。'):x.details<8?L('Oráculo y misterio','Oracle and mystery','预测和解谜')+' · '+sample(x.details):'';
 const cover=best?`<div class="frontPage"><div><small>${L('Campeón de temporada','Season champion','赛季冠军')}</small><h3>${esc(best.name)}</h3><b>${best.points} PA</b> · ${best.played}/8 ${L('rondas','rounds','轮')}</div>${cup(s.id)}</div>`:'';
 const notes=[caption,x.games<8?L('Resultados','Results','赛果')+' · '+sample(x.games):''].filter(Boolean).map(n=>'<p class="sample">'+n+'</p>').join('');
 return `<article class="journal"><div class="cap">${book} AXCEND LATAM / ${season(s.id)}</div><h2 id="dialogTitle">${heading}</h2>${cover}
 ${best?'<p class="newsLead">'+headline(s,x)+'</p>':''}
 <div class="newsLine">${plural(s.board.length,'participante','participantes','player','players',' 位参与者')}<span>✦</span>${points} PA ${L('del clan','for the clan','公会总积分')}</div>
 <div class="newsGrid">${highlights.join('')}</div>${notes}
 ${x.wins.some(Boolean)?'<h3>'+L('Ganadores por ronda','Round winners','各轮冠军')+'</h3><div class="reel">'+reel+'</div>':''}
 <button class="full" type="button" data-go="t${s.id}">${L('Ver clasificación final','View final standings','查看最终排名')}</button></article>`;
}
