import {local as L} from './language.js';
import {db} from './common.js';
import {onValue,ref,get} from './vendor/firebase-database.js';
import {profileEditor,renderIdentity,eligible} from './activity-profile.js';
import {now,roundWrite,roundId,closed} from './round.js';
import {clanDay} from './shadow-round.js';
import {markVisit,activeDays,seasonList,count} from './activity-data.js';
import {entry,skeleton,closeText,catalog,sheetContent,draw} from './activity-view.js';

const panel=document.getElementById('activityEntry');
const root=document.getElementById('activityHost').attachShadow({mode:'open'});
root.innerHTML=skeleton();
root.prepend(document.getElementById('activityTemplate').content.cloneNode(true));
const hub=root.getElementById('hub'),sheet=root.getElementById('sheet');
for(const x of root.querySelectorAll('.close'))x.setAttribute('aria-label',closeText);
const offline=L('Actividad sin sincronizar. Revisá la conexión.','Activity not synced. Check your connection.','活跃度尚未同步，请检查网络连接。');
let cfg=null,online=false,account=null,tab='cup',detail='',queued=false;
let results={};
export function updateResults(data){results=data;schedule()}
const editor=profileEditor(root,async(a,titulo,foto,prev)=>{
 const failure=msg=>{throw Object.assign(Error(msg),{userMessage:msg})};
 await roundWrite(db,async()=>{
   const path='actividad/perfiles/'+a.id;
   const [pin,p]=await Promise.all([get(ref(db,'usuarios/'+a.id+'/pin_hash')),get(ref(db,path))]);
   if(account!==a||!pin.exists()||!pin.val())throw Error('session');
   const current=p.val()||{};
   if(current.titulo!==prev.titulo||current.foto!==prev.foto)
     failure(L('El perfil cambió. Volvé a abrir el editor.','Profile changed. Reopen the editor.','资料已更改，请重新打开编辑器。'));
   if(!eligible(model(a).d,titulo))
     failure(L('Ese título ya no está disponible. Elegí otro.','This title is no longer available. Choose another.','该称号已不可用，请选择其他称号。'));
   return {[path]:!titulo&&!foto?null:{titulo:titulo||null,foto:foto||null}};
 });
});
document.getElementById('profileOpen').addEventListener('click',()=>choose('profile'));
// Verificamos solo el contador del título en uso que pueda variar por correcciones.
const reversible=new Map([['doble-intuicion','doble'],['bendito-rng','rng'],['rescatista','r'],
 ['voto-ganador','g'],['triple-vision','s'],['primera-vista','flechazo'],['good-boy','goodBoy'],
 ['elegido','elegido'],['no-correspondido','desamor']]);
function visibleProfiles(a,all,d){
 const profiles={};
 for(const r of all[0]?.board||[]){
   const p=a.profiles[r.id];
   if(!p)continue;
   let ok=true;
   if(r.id===a.id)ok=eligible(d,p.titulo);
   else if(p.titulo&&!['axn','cumlicker','boyfriend','miembro-ejemplar','lealtad-absoluta'].includes(p.titulo)){
     const record=a.checks.get(r.id),personal=record?{[record.key]:record.value}:{};
     const seasons=['dinastia','veterano-axn'].includes(p.titulo)?all.map(s=>({
       played:s.board.find(row=>row.id===r.id)?.played||0,won:s.closed&&s.board[0]?.id===r.id
     })):[];
     ok=eligible(catalog(personal,a.clan?.[r.id]||{},{},seasons),p.titulo);
   }
   profiles[r.id]=ok?p:{foto:p.foto};
 }
 return profiles;
}
function releaseRank(a){
 a?.rankingStop?.();
 if(!a)return;
 a.rankingStop=null;a.profiles={};
 for(const check of a.checks.values())check.stop();
 a.checks.clear();
}
function watchRanking(){
 const a=account;
 if(!a)return;
 if(!hub.open||tab!=='rank'){
   releaseRank(a);return;
 }
 if(!a.rankingStop)a.rankingStop=onValue(ref(db,'actividad/perfiles'),snap=>{
   if(a!==account||!hub.open||tab!=='rank')return;
   a.profiles=snap.val()||{};
   for(const [id,c] of a.checks){
     if(reversible.get(a.profiles[id]?.titulo)!==c.key){c.stop();a.checks.delete(id)}
   }
   for(const [id,p] of Object.entries(a.profiles)){
     const key=reversible.get(p?.titulo);
     if(!key||id===a.id||a.checks.has(id))continue;
     const check={key};a.checks.set(id,check);
     check.stop=onValue(ref(db,'actividad/personal/'+id+'/'+key),value=>{
       check.value=value.val();if(a===account)schedule();
     },()=>{check.value=null;schedule()});
   }
   schedule();
 },()=>{if(account===a){a.profiles={};schedule()}});
}
function model(a){
 const today=clanDay(now());
 const all=cfg?seasonList(a.history,roundId(cfg),!closed(cfg,now()),a.id,a.current):[];
 const d=catalog(a.personal,a.stats,a.extra,all);
 return {
  display:a.display,d,all,results,profiles:tab==='rank'&&hub.open?visibleProfiles(a,all,d):{},
  now:activeDays(a.personal.asistencia,today),pending:a.personal.asistencia?.dia!==today,
  problem:a.failed||!online?offline:''
 };
}
function paint(){
 const a=account;
 if(!a)return;
 const data=model(a);
 const identity=renderIdentity(a,data.d);
 editor.refresh(data.d);
 const loading=!a.profileReady||!a.statsReady||a.ready.size!==3;
 document.getElementById('profileOpen').disabled=loading;
 root.getElementById('editHero').disabled=loading;
 panel.querySelector('#paValue').textContent=a.ready.size===3?data.d.total+' PA':a.failed?'—':'…';
 panel.querySelector('.pa-info').textContent=data.problem;
 if(!hub.open)return;
 root.getElementById('editHero').innerHTML=identity;
 const focused=root.activeElement?.dataset.go;
 draw(root,tab,data);
 if(sheet.open){
   const content=sheetContent(detail,data);
   if(content)root.getElementById('inside').innerHTML=content;
   else sheet.close();
 }
 if(focused&&!root.activeElement?.dataset.go)
   [...root.querySelectorAll('[data-go]')].find(b=>b.dataset.go===focused&&b.getClientRects().length)?.focus({preventScroll:true});
}
function schedule(){
 if(queued)return;
 queued=true;
 queueMicrotask(()=>{queued=false;paint()});
}
function choose(key){
 if(!account||!key)return;
 if(key==='profile'){editor.open(account,model(account).d);return}
 if(key==='checkin'){root.getElementById('attendance').scrollIntoView({block:'start'});root.querySelector('#attendance button').focus({preventScroll:true});return}
 if(key==='close'){(sheet.open?sheet:hub).close();return}
 if(['cup','medals','summary','rank'].includes(key)){
   if(sheet.open)sheet.close();
   tab=key;
   if(!hub.open){
     root.querySelectorAll('.pics i').forEach((node,i)=>{
       const image=document.querySelectorAll('#grid .card img')[[2,35,40][i]];
       if(image&&!node.firstChild){const copy=new Image();copy.alt='';copy.src=image.src;node.append(copy)}
     });
     hub.showModal();document.body.classList.add('pa-open');
   }
   watchRanking();hub.scrollTop=0;paint();return;
 }
 const content=sheetContent(key,model(account));
 if(!content)return;
 detail=key;
 sheet.classList.toggle('wide',key.startsWith('chronicle-'));
 root.getElementById('inside').innerHTML=content;
 if(!sheet.open)sheet.showModal();
 sheet.scrollTop=0;
}
function clicked(e){choose(e.target.closest('[data-go]')?.dataset.go)}
root.addEventListener('click',clicked);
panel.addEventListener('click',clicked);
for(const dlg of [hub,sheet])dlg.addEventListener('click',e=>{
 if(e.target!==dlg)return;
 const r=dlg.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();
});
hub.addEventListener('close',()=>{if(!hub.open){document.body.classList.remove('pa-open');watchRanking()}});
sheet.addEventListener('close',()=>{if(!sheet.open){detail='';root.getElementById('inside').replaceChildren()}});
function visit(){
 const a=account;
 if(!a||!online||!cfg||cfg.mantenimiento||a.busy||document.hidden||!a.ready.has('personal')||a.personal.asistencia?.dia>=clanDay(now()))return;
 a.busy=true;
 roundWrite(db,async()=>{
   if(account!==a||document.hidden||!online||cfg?.mantenimiento)return;
   const time=now();
   return markVisit(db,a.id,clanDay(time),time);
 }).then(()=>{if(account===a){a.failed=a.ready.size!==3&&a.denied;schedule()}}).catch(()=>{
   if(account!==a)return;
   a.failed=true;schedule();
   clearTimeout(a.retry);a.retry=setTimeout(visit,12000);
 }).finally(()=>{a.busy=false});
}
onValue(ref(db,'.info/connected'),snap=>{online=snap.val()===true;schedule();if(online)visit()});
function resume(){if(account&&!document.hidden){schedule();visit()}}
document.addEventListener('visibilitychange',resume);
window.addEventListener('pageshow',resume);
let checked='';
function interacted(e){
 if(!account||!e.isTrusted||document.hidden)return;
 const today=clanDay(now());
 if(checked!==today){checked=today;resume()}
}
document.addEventListener('pointerdown',interacted,{passive:true});
document.addEventListener('keydown',interacted);
export function configureActivity(next){cfg=next;visit();schedule()}
export function releaseActivity(){
 const a=account;account=null;checked='';
 editor.close();releaseRank(a);
 document.getElementById('upAvatar').textContent='?';
 document.getElementById('upTitle').textContent='';
 root.getElementById('editHero').replaceChildren();
 if(a){clearTimeout(a.retry);a.stops.forEach(stop=>stop())}
 if(sheet.open)sheet.close();
 if(hub.open)hub.close();
 panel.replaceChildren();
 for(const key of ['view','attendance','inside'])root.getElementById(key).replaceChildren();
 root.querySelector('h1').textContent='';
 root.querySelector('.score').replaceChildren();
 root.getElementById('seasonQuick').replaceChildren();
}
export function connectActivity(id,display,notify){
 if(account?.id===id)return;
 releaseActivity();
 const a=account={id,display,stats:{},extra:{},personal:{},current:{},history:{},profiles:{},profile:{},stops:[],ready:new Set()};
 a.checks=new Map();
 panel.innerHTML=entry();
 a.stops.push(onValue(ref(db,'actividad/perfiles/'+id),snap=>{
   if(account===a){a.profileReady=true;a.profile=snap.val()||{};schedule()}
 },()=>{if(account===a){a.profile={};notify(offline,'error');schedule()}}));
 for(const [key,path] of [['personal','personal/'+id],['current','actual/'+id],['history','historial']]){
   a.stops.push(onValue(ref(db,'actividad/'+path),snap=>{
     if(account!==a)return;
     const value=snap.val()||{};
     if(key==='personal'&&a.ready.has(key)){
       if(count(value.s)>count(a.personal.s))notify(L('¡Triple visión!','Triple Vision!','获得三重预见勋章！')+' ×'+value.s,'oracle','triple-vision');
       if(count(value.g)>count(a.personal.g))notify(L('¡Voto ganador!','Winning Vote!','获得押中冠军勋章！')+' ×'+value.g,'badge','voto-ganador');
       if(count(value.doble)>count(a.personal.doble))notify(L('¡Doble intuición!','Double Intuition!','双重直觉！')+' ×'+value.doble,'badge','doble-intuicion');
       if(count(value.rng)>count(a.personal.rng))notify(L('BENDITO RNG!','BLESSED RNG!','骰运天降！')+' ×'+value.rng,'badge','bendito-rng');
     }
     a[key]=value;a.ready.add(key);schedule();
     if(key==='personal')visit();
   },()=>{if(account===a){a.denied=true;a.failed=true;schedule()}}));
 }
 schedule();
}
export function refreshActivity(stats,extra,clan,ready){
 if(account){account.stats=stats;account.extra=extra;account.clan=clan;account.statsReady=ready;schedule()}
}

