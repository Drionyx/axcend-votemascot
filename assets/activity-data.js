// Núcleo de actividad. Todas las escrituras de este módulo se preparan dentro
// de roundWrite y se confirman junto con la acción a la que corresponden.
import {ref,get,increment} from './vendor/firebase-database.js';
import {certificateTotal,certificateSize} from './shadow-achievement.js';
import {roundId,normalized} from './round-keys.js';
import {subject,clanDay,shadowClosed} from './shadow-round.js';

// Premios de cierre: h = Oráculo, s = Triple visión, g = Voto ganador, r = Rescatista.
export const rates={v:15,p:10,m:5,d:10,f:10,h:10,s:15,g:10,r:10,c:20,doble:5,rng:10};
export const oneTime={clarividencia:30,'miembro-ejemplar':30,'lealtad-absoluta':75,'veterano-axn':30,dinastia:100,
  'primera-vista':30,'good-boy':35,elegido:40,'no-correspondido':20};
export const visionSize=3;
export const levels=[1,2,4,6,8,10];
export const perSeason=8;
export const points=n=>levels.reduce((total,rate,i)=>total+rate*Math.max(0,Math.min(n-5*i,i===5?Infinity:5)),0);
export const nextRate=n=>levels[Math.min(5,Math.floor(n/5))];
export const count=n=>Number.isSafeInteger(n)&&n>0?n:0;
export const bestStreak=stats=>Math.max(count(stats?.streak_maximo),count(stats?.streak_actual));
// El récord antiguo certifica una cantidad mínima. Puede solaparse con las medallas guardadas.
export const visionMedals=(stored,stats)=>Math.max(count(stored),Math.floor(bestStreak(stats)/visionSize));
export const score=row=>Object.entries(rates).reduce((sum,[key,rate])=>sum+count(row?.[key])*rate,0);
export const bookKey=token=>'r_'+encodeURIComponent(String(token)).replaceAll('.','%2E');
const read=async(db,path)=>(await get(ref(db,path))).val();
const current=id=>'actividad/actual/'+id;
const personal=id=>'actividad/personal/'+id+'/';
const sequence='actividad/secuencia';
const dayGap=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/86400000);

// Los hitos se calculan con el historial confirmado. Reabrir un cierre también corrige estos totales.
export function milestones(personal,stats,seasons){
  const days=count(personal.asistencia?.record);
  const played=seasons.reduce((n,s)=>n+s.played,0);
  const cups=seasons.filter(s=>s.won).length;
  return {clarividencia:bestStreak(stats),'miembro-ejemplar':days,'lealtad-absoluta':days,'veterano-axn':played,dinastia:cups};
}
export const goals={clarividencia:6,'miembro-ejemplar':30,'lealtad-absoluta':100,'veterano-axn':25,dinastia:3};

export function attendance(old,today){
  if(old?.dia>=today)return null;
  const actual=dayGap(today,old?.dia)===1?count(old.actual)+1:1;
  return {dia:today,actual,record:Math.max(actual,count(old?.record))};
}
export function activeDays(old,today){
  return old && dayGap(today,old.dia)<=1 ? count(old.actual):0;
}
// Cuenta un día una sola vez. Las rondas cerradas permiten conservar la serie
// con una visita, pero siete visitas sin ninguna jornada activa no dan el logro.
export function completedDay(old,today,active){
  // La ronda puede abrirse después de una visita sin actividades ese mismo día.
  if(old?.dia===today&&active&&old.activa!==today)return {...old,activa:today};
  if(old?.dia>=today)return null;
  const consecutive=dayGap(today,old?.dia)===1;
  const total=consecutive?count(old.total)+1:1;
  const last=active?today:consecutive?old.activa||'':'';
  return {dia:today,total,activa:last};
}
async function dailyChallenge(db,edits,id,row,cfg,today,active){
  const code=bookKey(roundId(cfg)),base=personal(id);
  if(active){
    if(!row.p||(!row.d&&row.juegoDia!==today))return;
    // Un rescate transferido en un reinicio parcial ya ocupa el voto.
    if(!row.v&&!await read(db,'rescatadores/'+id))return;
  }
  const [old,earned]=await Promise.all([read(db,base+'jornadas'),read(db,base+'goodBoy')]);
  if(earned)return;
  const next=completedDay(old,today,active);
  if(!next)return;
  edits[base+'jornadas']=next;
  if(active&&row.v&&row.baseDias===undefined)edits[current(id)]={...row,baseDias:old||false};
  if(next.total>=7&&next.activa&&dayGap(today,next.activa)<7)edits[base+'goodBoy']=code;
}
export async function markVisit(db,id,today,time=Date.now()){
  const path=personal(id)+'asistencia';
  const [hasPin,old,cfg,existing]=await Promise.all([read(db,'usuarios/'+id+'/pin_hash'),read(db,path),read(db,'config'),read(db,current(id))]);
  const next=hasPin&&attendance(old,today);
  if(!next||!cfg||cfg.mantenimiento)return null;
  const edits={[path]:next};
  const row=existing?.t===String(roundId(cfg))?existing:{};
  await dailyChallenge(db,edits,id,row,cfg,today,!shadowClosed(cfg,time));
  return edits;
}
const bump=(edits,user,key,n=1)=>{edits[personal(user)+key]=increment(n)};
async function serial(db,edits){
  edits[sequence]=count(edits[sequence]??await read(db,sequence))+1;
  return edits[sequence];
}
// Un registro por jugador y ronda. No se guardan aquí elecciones ni respuestas.
export async function stage(db,edits,id,name,token,keys,cfg,day){
  const path=current(id);
  const old=await read(db,path);
  const row=String(old?.t)===String(token)?{...old}:{t:String(token),nombre:name||id};
  let changed=false;
  for(const k of keys){
    if(!k||row[k])continue;
    row[k]=1;
    if(['v','p','m','d'].includes(k))bump(edits,id,k);
    changed=true;
  }
  if(keys.includes('m')&&day&&row.juegoDia!==day){
    row.juegoDia=day;
    edits[path]=row;
  }
  if(changed){
    row.orden=await serial(db,edits);
    if(keys.includes('v'))row.antesVoto=old?.t===String(token)?old.orden||0:0;
    if(!keys.includes('v')||keys.includes('p'))row.otraAccion=row.orden;
    edits[path]=row;
  }
  if(cfg&&day){
    if(row.v&&row.d&&(keys.includes('v')||keys.includes('d'))){
      const vote=edits['votantes/'+id]||await read(db,'votantes/'+id);
      const key=personal(id)+'flechazo';
      if((vote?.personaje??vote)===subject(cfg)&&!await read(db,key))edits[key]=bookKey(token);
    }
    await dailyChallenge(db,edits,id,row,cfg,day,true);
  }
  return edits;
}
export function stageMystery(db,edits,id,account,token,next,cfg,day){
  const cert=state=>Math.floor(certificateTotal(state)/certificateSize);
  const old=account.sombra;
  const play=String(old?.ronda)===String(token)?old:null;
  // No volver a puntuar un misterio ya completado con una edición anterior.
  if(play?.acertado)return edits;
  return stage(db,edits,id,account.nombreOriginal,token,['m',next.acertado&&'d',cert(next)>cert(old)&&'c'],cfg,day);
}
export async function finishActivity(db,edits,token,winner,method,date){
  const code=bookKey(token), path='actividad/historial/'+code;
  const [exists,pending,prior,choices,rescues]=await Promise.all([read(db,path),read(db,'actividad/actual'),read(db,'actividad/cierres'),
    read(db,'votantes'),method==='rescate'?read(db,'rescatadores'):null]);
  if(exists)return;
  const entries=new Map();
  for(const [id,row] of Object.entries(pending||{})){
    if(String(row?.t)===String(token))entries.set(id,{...row});
  }
  // El último rescate puede cerrar la votación en la misma escritura.
  const supports=new Map(Object.entries(rescues||{}));
  for(const [p,value] of Object.entries(edits)){
    if(p.startsWith('actividad/actual/'))entries.set(p.split('/')[2],{...value});
    if(p.startsWith('rescatadores/'))supports.set(p.split('/')[1],value);
  }
  const bonuses=new Map();
  function reward(id,name,key){
    if(!entries.has(id))entries.set(id,{nombre:name||id});
    const row=entries.get(id);
    row[key]=1;
    if(!bonuses.has(id))bonuses.set(id,{});
    bonuses.get(id)[key]=true;
    if(key!=='h'&&key!=='s')bump(edits,id,key);
  }
  for(const [p,pred] of Object.entries(edits)){
    if(!p.startsWith('predicciones/')||!pred?.acertada)continue;
    const id=p.split('/')[1];
    reward(id,pred.nombreOriginal,'h');
    if((count(pred.rachaAntes)+1)%visionSize===0){
      const path=personal(id)+'s';
      const prior=visionMedals(await read(db,path),{streak_maximo:pred.maxAntes,streak_actual:pred.rachaAntes});
      reward(id,pred.nombreOriginal,'s');
      edits[path]=prior+1;
    }
  }
  // El voto normal y la predicción son independientes. En un empate cuenta el resultado de los dados.
  if(method==='votos'||method==='rng'){
    for(const [id,vote] of Object.entries(choices||{})){
      if((vote?.personaje??vote)!==winner)continue;
      reward(id,vote.nombreOriginal,'g');
      if(entries.get(id).h)reward(id,vote.nombreOriginal,'doble');
      if(method==='rng')reward(id,vote.nombreOriginal,'rng');
    }
  }
  for(const [id,support] of supports){
    if((support?.personaje??support)!==winner||support?.paGanado)continue;
    reward(id,support?.nombreOriginal,'r');
    if(typeof support==='object')edits['rescatadores/'+id]={...support,paGanado:code};
    else edits['rescatadores/'+id]={personaje:winner,nombreOriginal:id,paGanado:code};
  }
  // En un mismo cierre, los bonos mantienen el orden de participación.
  if(bonuses.size){
    let order=count(edits[sequence]??await read(db,sequence));
    for(const id of [...bonuses.keys()].sort((a,b)=>count(entries.get(a).orden)-count(entries.get(b).orden)||a.localeCompare(b))){
      entries.get(id).orden=++order;
    }
    edits[sequence]=order;
  }
  // Las crónicas cuentan predicciones, aciertos y misterios sin guardar las elecciones.
  const jugadores=Object.fromEntries([...entries].filter(([,r])=>score(r)>0).map(([id,r])=>[id,{
    nombre:r.nombre||id,pa:score(r),orden:r.orden||0,p:r.p||r.h?1:0,h:r.h?1:0,d:r.d?1:0
  }]));
  if(!Object.keys(jugadores).length)return;
  // Estos premios son personales. El historial de temporada solo recibe PA y orden.
  await Promise.all(Object.entries(choices||{}).map(async([id,vote])=>{
    const choice=vote?.personaje??vote;
    if(typeof choice!=='string'||!choice)return;
    const base=personal(id),row=entries.get(id);
    const profile=await read(db,base.slice(0,-1))||{};
    const b=bonuses.get(id)||{};
    if(row?.f&&row.d&&b.doble&&!profile.elegido){
      edits[base+'elegido']=code;
      b.elegido=true;
    }
    if(!profile.desamor){
      const key='k_'+normalized(choice),anterior=count(profile.intentos?.[key]);
      const next=choice===winner?0:anterior+1;
      if(next!==anterior){
        edits[base+'intentos/'+key]=next||null;
        b.intento={key,anterior};
        if(next>=5){
          edits[base+'desamor']=code;
          b.desamor=true;
        }
      }
    }
    if(Object.keys(b).length)bonuses.set(id,b);
  }));
  const n=count(prior)+1;
  edits[path]={n,fecha:date,jugadores,version:2};
  edits['actividad/cierres']=n;
  edits['actividad/premios']={ronda:code,usuarios:Object.fromEntries(bonuses)};
}
function restoreExtras(edits,id,b){
  if(b.intento)edits[personal(id)+'intentos/'+b.intento.key]=b.intento.anterior||null;
  for(const k of ['elegido','desamor'])if(b[k])edits[personal(id)+k]=null;
}
export async function undoActivity(db,edits,token){
  const code=bookKey(token),path='actividad/historial/'+code;
  const [record,bonus,latest]=await Promise.all([read(db,path),read(db,'actividad/premios'),read(db,'actividad/cierres')]);
  if(!record||record.n!==latest)return;
  edits[path]=null;
  edits['actividad/cierres']=Math.max(0,record.n-1);
  edits['actividad/premios']=null;
  if(bonus?.ronda!==code)return;
  for(const [id,b] of Object.entries(bonus.usuarios||{})){
    for(const k of ['s','g','doble','rng'])if(b[k])bump(edits,id,k,-1);
    restoreExtras(edits,id,b);
    if(b.r){
      bump(edits,id,'r',-1);
      const mark='rescatadores/'+id+'/paGanado';
      if(await read(db,mark)===code)edits[mark]=null;
    }
  }
}
// Retirar una participación corrige su importe y el primer voto si corresponde.
export function removeChoice(data,id,edits,rescue=false,deleted=false){
  const cfg=data.config||{},token=String(cfg.reset_token||'inicial');
  const entry=data.actividad?.actual?.[id];
  const code=bookKey(token),result=data.actividad?.historial?.[code];
  function adjustFinal(user,delta){
    const item=result?.jugadores?.[user];
    if(item)edits['actividad/historial/'+code+'/jugadores/'+user]=item.pa+delta>0?{...item,pa:item.pa+delta}:null;
  }
  const prizes=data.actividad?.premios;
  const profile=data.actividad?.personal?.[id]||{};
  const b=prizes?.ronda===code?prizes.usuarios?.[id]:null;
  let deduction=0;
  if(!deleted&&b){
    if(!rescue)restoreExtras(edits,id,b);
    for(const k of rescue?['r']:['g','doble','rng','intento','elegido','desamor']){
      if(!b[k])continue;
      edits['actividad/premios/usuarios/'+id+'/'+k]=null;
      if(rates[k]){
        edits[personal(id)+k]=Math.max(0,count(profile[k])-1);
        deduction+=rates[k];
      }
    }
  }
  if(!deleted&&entry?.t===token&&entry.v){
    const {v,f,antesVoto,baseDias,...rest}=entry;
    if(!rescue&&profile.flechazo===code)edits[personal(id)+'flechazo']=null;
    if(baseDias!==undefined){
      edits[personal(id)+'jornadas']=baseDias||null;
      if(profile.goodBoy===code)edits[personal(id)+'goodBoy']=null;
    }
    rest.orden=count(entry.otraAccion)||count(antesVoto)||entry.orden;
    edits[current(id)]=score(rest)?rest:null;
    edits[personal(id)+'v']=Math.max(0,count(data.actividad.personal?.[id]?.v)-1);
    deduction+=rates.v+(f?rates.f:0);
  }
  if(deduction)adjustFinal(id,-deduction);
  if(rescue||cfg.primer_votante?.username!==id||String(cfg.primer_votante.resetToken)!==token)return;
  if(!deleted)edits['stats_usuarios/'+id+'/primer_voto_ronda']=Math.max(0,count(data.stats_usuarios?.[id]?.primer_voto_ronda)-1);
  const next=Object.entries(data.votantes||{}).filter(([u,v])=>u!==id&&v?.fecha&&Object.hasOwn(data.usuarios||{},u))
    .sort(([,a],[,b])=>a.fecha-b.fecha)[0];
  edits['config/primer_votante']=null;
  if(!next)return;
  const [uid,vote]=next;
  edits['config/primer_votante']={username:uid,usernameOriginal:vote.nombreOriginal||uid,fecha:vote.fecha,resetToken:cfg.reset_token||'inicial'};
  edits['stats_usuarios/'+uid+'/primer_voto_ronda']=count(data.stats_usuarios?.[uid]?.primer_voto_ronda)+1;
  const promoted=data.actividad?.actual?.[uid];
  if(promoted?.t===token&&promoted.v&&!promoted.f){
    edits[current(uid)+'/f']=1;
    adjustFinal(uid,rates.f);
    if(promoted.d&&prizes?.ronda===code&&prizes.usuarios?.[uid]?.doble&&!data.actividad?.personal?.[uid]?.elegido){
      edits[personal(uid)+'elegido']=code;
      edits['actividad/premios/usuarios/'+uid+'/elegido']=true;
    }
  }
}
export function removeActivity(data,id,set){
  for(const p of ['personal','perfiles','actual','premios/usuarios']){
    const branch=p.split('/').reduce((row,k)=>row?.[k],data.actividad);
    if(Object.hasOwn(branch||{},id))set('actividad/'+p+'/'+id,null);
  }
  for(const [key,record] of Object.entries(data.actividad?.historial||{}))
    if(Object.hasOwn(record?.jugadores||{},id))set('actividad/historial/'+key+'/jugadores/'+id,null);
}

export function standings(rounds){
  const byUser=new Map();
  for(const r of rounds){
    for(const [id,player] of Object.entries(r.jugadores||{})){
      if(!count(player?.pa))continue;
      const item=byUser.get(id)||{id,points:0,played:0};
      item.name=String(player.nombre||id);item.points+=player.pa;item.played++;
      item.lastRound=r.n;item.order=count(player.orden);
      byUser.set(id,item);
    }
  }
  return [...byUser.values()].sort((a,b)=>b.points-a.points||b.played-a.played||a.lastRound-b.lastRound||a.order-b.order||a.id.localeCompare(b.id));
}
export function seasonList(history,token,open,user,pending){
  const rows=Object.entries(history||{}).filter(([,r])=>count(r.n)).sort(([,a],[,b])=>a.n-b.n);
  const parts=[];
  for(let j=0;j<rows.length;j+=perSeason)parts.push(rows.slice(j,j+perSeason).map(([key,r])=>({...r,key})));
  const finalized=Object.hasOwn(history||{},bookKey(token));
  if((open&&!finalized)&&rows.length%perSeason===0)parts.push([]);
  return parts.map((rounds,i)=>{
    const board=standings(rounds),place=board.findIndex(x=>x.id===user)+1;
    const me=board[place-1],closed=rounds.length===perSeason;
    const provisional=!closed&&!finalized&&pending?.t===String(token)?score(pending):0;
    return {id:i+1,board,place,closed,rounds,won:closed&&place===1,played:me?.played||0,confirmed:me?.points||0,provisional,
      points:rounds.map(r=>count(r.jugadores?.[user]?.pa))};
  }).reverse();
}
