import {local as L} from './language.js';
import {escapeHTML as esc} from './common.js';
import {count,rates,levels,points,nextRate,perSeason,visionSize,visionMedals,bestStreak,milestones,goals,oneTime} from './activity-data.js';
import {cupNumber} from './activity-cup.js';

import {img,medalPicture,evolution,visualNote,editLabel,tier} from './activity-art.js';
import {face,profileTitle} from './activity-profile.js';
import {journalLink,chronicle,coming} from './activity-chronicles.js';
const paths={
  arrow:'M6 18 18 6M6 6h12v12',cup:'M6 3h12v6a6 6 0 0 1-12 0V3Zm0 2H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v6m-5 0h10',
  medals:'M12 16a7 7 0 1 0 0-14 7 7 0 1 0 0 14ZM8 15l-1 7 5-3 5 3-1-7M12 6l1 2 2 .4-1.5 1.5.3 2L12 11l-1.8.9.3-2L9 8.4l2-.4Z',
  summary:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  rank:'M3 20h18M3 20V10h6v10m0 0V4h6v16m0 0v-7h6v7',
  help:'M12 22a10 10 0 1 0 0-20 10 10 0 1 0 0 20M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3.1v.05'
};
const svg=id=>`<svg class="${id}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[id]}"/></svg>`;
const arrow=svg('arrow');
const cup=n=>`<span class="cupPic">${img('cup')}<img alt="" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(cupNumber(n))}"></span>`;
const tabs={cup:L('Vitrina','Showcase','奖杯馆'),medals:L('Medallas','Medals','勋章'),summary:L('Detalles','Details','积分详情'),rank:L('Clasificación','Rankings','排行榜')};
const name=L('Mi actividad','My activity','我的活跃度'),close=L('Cerrar','Close','关闭');
const days=n=>L(n+(n===1?' día':' días'),n+(n===1?' day':' days'),n+' 天');
const season=n=>L('Temporada '+n,'Season '+n,'第 '+n+' 赛季');
const place=n=>n?L(n+'.º puesto','Rank #'+n,'第 '+n+' 名'):L('Sin puesto','Unranked','未上榜');
const me=L('Vos','You','你');
const tiebreak=L('En caso de empate, gana quien participó en más rondas. Si siguen iguales, gana quien llegó antes al puntaje final.','Ties go to the player who joined more rounds, then to whoever reached the final score first.','若积分相同，参与轮次较多者获胜。若仍相同，则先达到最终积分者获胜。');
const btn=(key,label,cls='full')=>`<button type="button" class="${cls}" data-go="${key}">${label}</button>`;
const title=(label,pa)=>`<div class="spread heading"><h2>${label}</h2><span class="row lime bold">${img('pa')}${pa} PA</span></div>`;
const info=p=>`<p class="footnote">${p}</p>`;
const empty=p=>`<p class="empty">${p}</p>`;
const formula=entries=>'<div class="formula">'+entries.map(([k,v],i)=>`<div><small>${k}</small><strong class="${i===2?'lime':''}">${v}</strong></div>`).join('')+'</div>';
const rarity=[L('Común','Common','普通'),L('Poco común','Uncommon','罕见'),L('Rara','Rare','稀有'),L('Épica','Epic','史诗'),L('Legendario','Legendary','传说'),L('Exclusiva','Exclusive','限定'),L('Distinción','Honor','荣誉')];
const colors=['#c6d1d5','#66e6c4','#79c9ff','#d5a4ff','#ffbf6a','#ffce76','#76ded2'];
const acts={v:L('Votar o rescatar','Vote or rescue','投票或救援'),p:L('Hacer una predicción','Predict a winner','预测获胜者'),m:L('Jugar al misterio','Play the mystery','参与神秘吉祥物挑战'),d:L('Descubrir al personaje','Solve the mystery','猜中神秘角色')};
const secret=L('Logro secreto','Secret achievement','隐藏成就');
const present=L('¡Presente!','Checked in!','每日签到');
const dailyRules=L('Cada cinco días seguidos cargás una barra. El aumento se aplica al día siguiente, hasta 10 PA diarios. Si faltás, conservás tu récord y los PA. Volvés a sumar al superarlo.','Every five consecutive days fill one segment. The rate goes up the next day, to a maximum of 10 PA per day. After a missed day you keep your best and your points. Beat your record to earn more.','连续登录每满五天点亮一格，次日起提高奖励，每天最多 10 PA。中断后保留最高纪录和已得积分，再次打破纪录才可继续获得积分。');
const dailyOnly=L('Solo cuenta la primera visita del día. La asistencia suma al total personal y queda fuera de la temporada.','Only your first visit each day counts. Check-ins add to your lifetime score only.','每天首次登录计入签到。签到积分仅计入个人总分，不计入赛季排名。');
const first=L('Primer voto','First vote','首票');
const winningVote=L('Voto ganador','Winning Vote','押中冠军');
const oracle=L('Oráculo','Oracle','先知');
const vision=L('Triple visión','Triple Vision','三重预见');
const rescuer=L('Rescatista','Rescuer','救援者');
const hitLabel=L('Aciertos','Hits','猜中');
const streakLabel=L('Racha','Streak','连中');
const visionRule=L('Cada tres aciertos seguidos en el Oráculo ganás otra medalla. Si fallás, la racha vuelve a cero y conservás tus medallas, tus PA y tu récord. Saltarte una predicción mantiene la racha.','Every three correct predictions in a row earn another medal. A miss resets your streak. You keep your medals, PA and best streak. Skipping a prediction preserves your streak.','先知预测每连续猜中三次就获得一枚勋章。猜错时仅当前连中次数归零，已获得的勋章、积分和最高纪录都会保留。跳过预测不会中断连中。');
const comboAwards=[
 ['doble-intuicion',L('Doble intuición','Double Intuition','双重直觉'),2,'doble',
  L('Votá por el ganador y acertá la predicción del Oráculo en la misma ronda. Podés elegirlo al votar o por separado.','Cast a regular vote for the winner and predict that same winner in the same round. You can submit both together or separately.','在同一轮中，用普通票支持冠军并正确预测冠军。可以同时提交，也可以分开操作。')],
 ['bendito-rng',L('BENDITO RNG!','BLESSED RNG!','骰运天降！'),2,'rng',
  L('Votá por el campeón que gane el desempate por dados. Solo cuenta el ganador definitivo.','Cast a regular vote for the champion who wins the dice tiebreaker. Only the final result counts.','用普通票支持在掷骰决胜中获胜的角色。仅以最终结果为准。')]
];
const careerAwards=[
 ['clarividencia',L('Clarividencia','Clairvoyance','未卜先知'),4,
  L('Acertá seis predicciones seguidas en el Oráculo. El récord se conserva aunque después falles.','Predict six winners in a row. Your best streak still counts after a miss.','连续六次预测正确。之后即使猜错，最高纪录仍然有效。')],
 ['miembro-ejemplar',L('Miembro ejemplar','Model Member','模范成员'),3,
  L('Ingresá con tu cuenta durante 30 días consecutivos. Cuenta tu mejor racha de asistencia.','Check in for 30 consecutive days. Your best check-in streak counts.','连续签到 30 天。以最高连续签到纪录为准。')],
 ['lealtad-absoluta',L('Lealtad absoluta','Unwavering Loyalty','忠贞不渝'),4,
  L('Alcanzá 100 días consecutivos de asistencia. Conservás también la medalla de los 30 días.','Reach 100 consecutive check-ins. You keep your 30-day medal too.','连续签到 100 天。你也会保留 30 天签到勋章。')],
 ['veterano-axn',L('Veterano AXN','AXN Veteran','AXN 元老'),3,
  L('Sumá PA de temporada en 25 rondas distintas con resultado confirmado. Podés completarlas en varias temporadas.','Earn season PA in 25 different completed rounds across any number of seasons.','在 25 个已结算的不同轮次获得赛季积分，可跨赛季累计。')],
 ['dinastia',L('Dinastía','Dynasty','王朝'),4,
  L('Ganá tres copas de temporada. No hace falta que sean consecutivas.','Win three season trophies. They do not have to be consecutive.','累计获得三座赛季奖杯，无需连续夺冠。')]
];
const secretAwards=[
 ['primera-vista',L('Amor a primera vista','Love at First Sight','一见钟情'),'flechazo',
  L('Descubriste a la mascota misteriosa y le diste tu voto normal en la misma ronda, en cualquier orden.','You solved the mystery and cast your regular vote for that same character in one round, in either order.','你在同一轮内猜出了神秘吉祥物，也把普通票投给了该角色，先后顺序不限。')],
 ['good-boy','Good Boy','goodBoy',
  L('Durante siete días seguidos completaste lo disponible. Cuentan el voto o rescate y el Oráculo de la ronda, más una pista o respuesta por día hasta resolver el misterio. Con la ronda cerrada basta con entrar, pero al menos un día tiene que ser de juego.','Complete all available activities for seven days in a row. Vote or rescue and predict once per round. Use a clue or guess daily until you solve the mystery. Visiting during a closed round counts, but at least one day must include play.','连续七天完成可参与的活动。每轮投票或救援一次并预测冠军，每天使用线索或回答一次，直到猜出神秘角色。轮次结束后登录即可延续天数，但七天中至少有一天须参与活动。')],
 ['elegido',L('El Elegido','The Chosen One','天选之人'),'elegido',
  L('En una sola ronda emitiste el primer voto, votaste por el ganador, acertaste el Oráculo y descubriste a la mascota misteriosa.','You cast the first vote, backed the winner, predicted the result and solved the mystery in a single round.','你在同一轮投出首票、支持冠军、预测正确并猜出了神秘吉祥物。')],
 ['no-correspondido',L('Amor no correspondido','Unrequited Love','单相思'),'desamor',
  L('Votaste cinco veces por el mismo campeón sin que ganara en ninguna de esas cinco ocasiones.','You voted for the same champion five times without a win on any of those occasions.','你五次投票支持同一名角色，而该角色在这五次都未获胜。')]
];
export function catalog(personal,stats,extra,seasons=[]){
  const rows=[],labels={};
  const add=(id,label,grade,qty,each,desc,hide=false)=>{
    if(!hide)labels[id]=label;
    if(qty>0)rows.push({id,label,grade,qty,each,desc,hidden:hide,pa:qty*each});
  };
  add('primer-voto',first,2,count(stats.primer_voto_ronda),rates.f,L('Registraste el primer voto normal de una ronda. Una sola persona puede ganarla por ronda.','You cast the first regular vote. Only one player can earn this medal each round.','你投出了本轮第一张普通选票。每轮只有一人可获得。'));
  const hits=count(stats.predicciones_acertadas);
  add('voto-ganador',winningVote,2,count(personal.g),rates.g,L('Votaste por quien ganó la ronda, incluso si se decidió por dados. Solo cuenta tu voto normal. Podés ganar esta medalla sin hacer una predicción.','Your regular vote went to the winner, even if a dice roll broke the tie. You can earn this medal without making a prediction.','你在普通投票中支持的角色最终获胜，掷骰决胜也算。无需参与预测，救援票另计。'));
  add('oraculo',oracle,1,hits,rates.h,L('Cada vez que predecís al ganador sumás una medalla de Oráculo. Tus aciertos se acumulan, aunque votes por otro campeón o falles más adelante.','Each correct prediction earns an Oracle medal. Your hits add up even if you vote for someone else or miss a later prediction.','每次猜中冠军都可获得一枚先知勋章。即使投票给其他角色或之后猜错，已猜中的次数也会保留。'));
  const triples=visionMedals(personal.s,stats);
  add('triple-vision',vision,3,triples,rates.s,visionRule);
  for(const [id,name,grade,key,desc] of comboAwards)add(id,name,grade,count(personal[key]),rates[key],desc);
  const progress=milestones(personal,stats,seasons);
  for(const [id,name,grade,desc] of careerAwards)add(id,name,grade,progress[id]>=goals[id]?1:0,oneTime[id],desc);
  for(const [id,name,key,desc] of secretAwards)add(id,name,4,personal[key]?1:0,oneTime[id],desc,true);
  add('rescatista',rescuer,2,count(personal.r),rates.r,L('Apoyaste un rescate ganador. Cada apoyo se premia una vez, aunque pase a otra ronda.','You supported a successful rescue. Each rescue counts once, even if it carries over.','你参与了成功救援。每次支援只奖励一次，即使跨轮保留也不重复计算。'));
  add('cumlicker','Certified CUMLicker',4,count(extra.cert),rates.c,L('Cada cinco misterios resueltos en rondas diferentes ganás otra medalla.','Earn a medal for every five mysteries solved in different rounds.','每在五个不同的轮次中解开谜题，即可再获得一枚勋章。'),true);
  add('boyfriend','BoyFriend',4,extra.boyfriend?1:0,25,L('Después de revelar a la mascota completaste sus cinco diálogos especiales. Es un premio personal que se obtiene una sola vez.','After revealing the mascot, you unlocked all five special lines. A one-time lifetime reward.','揭晓吉祥物后，你解锁了全部五段特殊对话。仅奖励一次，只计入个人总分。'),true);
  const record=count(personal.asistencia?.record);
  add('daily',present,0,1,points(record),dailyRules);
  if(extra.leader)add('lider',L('Líder','Leader','会长'),6,1,0,L('Liderás el clan.','You lead the clan.','你是公会会长。'));
  if(extra.deputy)add('sublider',L('Sublíder','Deputy','副会长'),6,1,0,L('Ayudás a dirigir el clan.','You help lead the clan.','你协助管理公会。'));
  if(extra.top)add('support',L('Más rescates','Top supporter','救援之星'),6,1,0,L('Estás entre quienes más rescates apoyaron.','You are among the most active rescue supporters.','你是参与救援次数最多的成员之一。'));
  const actions=Object.entries(acts).map(([k,label])=>({label,each:rates[k],qty:count(personal[k]),pa:rates[k]*count(personal[k])}));
  const sum=arr=>arr.reduce((a,r)=>a+r.pa,0),base=sum(actions),bonus=sum(rows);
  return {rows,labels,actions,base,bonus,total:base+bonus,record,hits,triples,progress,streak:count(stats.streak_actual),best:bestStreak(stats)};
}
export function entry(){
  return btn('cup',img('pa')+'<span><small>'+name+'</small><b id="paValue">…</b></span><i>↗</i>','pa-primary')+
    btn('medals',svg('medals')+tabs.medals,'pa-link')+btn('rank',svg('rank')+tabs.rank,'pa-link')+'<div class="pa-info" role="status"></div>';
}
export function skeleton(){
 const x=btn('close','×','close');
 return `<dialog id="hub" aria-label="${name}"><div class="shell">
 <header class="top">${img('pa')}<h2>${name}</h2>${btn('guide',svg('help')+L('Cómo sumar','Earn points','积分规则'),'btn')}${x}</header>
 <section class="hero"><div><button class="editHero" id="editHero" type="button" aria-label="${editLabel}" data-go="profile"></button><div class="identity"><h1></h1>${btn('summary','','score')}</div><button data-go="rank" id="seasonQuick"></button><button type="button" data-go="checkin" id="dailyJump"></button></div><div class="pics" aria-hidden="true"><i></i><i></i><i></i></div></section>
 <main><div class="content"><nav aria-label="${name}">${Object.keys(tabs).map(key=>btn(key,svg(key)+tabs[key],'navKey')).join('')}</nav><div id="view"></div></div><aside id="attendance"></aside></main>
 </div></dialog><dialog id="sheet" aria-labelledby="dialogTitle">${x}<div id="inside"></div></dialog>`;
}
export const closeText=close;
function live(s){
 const n=s.points.length;
 const progress=Array.from({length:perSeason},(_,i)=>'<i class="'+(i<n?'on':'')+'"></i>').join('');
 return `<button class="seasonPanel ongoing" data-go="t${s.id}"><span class="laurel" aria-hidden="true"></span>${cup(s.id)}<span class="seasonInfo"><span class="cap statusDot">${L('En juego','In progress','进行中')}</span><strong class="seasonName">${season(s.id)}</strong><span class="scoreLine"><b>${s.confirmed} PA</b><span>${place(s.place)}</span></span><span class="roundProgress" aria-hidden="true">${progress}</span><span class="roundLabel">${L(n+' de 8 rondas cerradas',n+' of 8 rounds closed','已结束 '+n+'/8 轮')}</span></span>${arrow}</button>`;
}
function plot(s){
 const peak=Math.max(1,...s.points);
 return '<span class="roundPlot">'+s.points.map((v,i)=>`<span><b>${v}</b><i class="${v===peak?'peak':''}" style="height:${Math.round(46*v/peak)}px"></i><small>${L('R'+(i+1),'R'+(i+1),'第'+(i+1)+'轮')}</small></span>`).join('')+'</span>';
}
const champ=s=>s.board[0]?L('Campeón · ','Champion · ','冠军 · ')+esc(s.board[0].name):L('Sin campeón','No winner','无冠军');
const final=L('Tu puntaje final','Your final score','你的最终积分');
const rounds=s=>L(s.played+' de 8 rondas',s.played+' of 8 rounds','参与 '+s.played+'/8 轮');
function historyCup(s){
 return `<button class="seasonPanel past" data-go="t${s.id}"><span class="pastTop">${cup(s.id)}<span class="seasonInfo"><span class="cap">${svg('cup')}${champ(s)}</span><strong class="seasonName">${season(s.id)}</strong><span class="finishLine">${place(s.place)} · ${rounds(s)}</span></span><span class="recordScore"><b>${s.confirmed} PA</b><small>${final}</small></span></span><span class="plotHead"><span class="cap">${L('Tus PA por ronda','Your PA per round','每轮获得的 PA')}</span><span>${L('Ver detalles','Details','查看详情')} ${arrow}</span></span>${plot(s)}</button>`;
}
function hall(all){
 if(!all.length)return empty(L('La primera copa aparecerá cuando empiece la temporada.','The first trophy will appear when the season begins.','赛季开始后将显示首座奖杯。'));
 const past=all.filter(x=>x.closed),won=past.filter(x=>x.won).length;
 return `<div class="spread heading hall"><h2>${L('Copas de temporada','Season trophies','赛季奖杯')}</h2><span class="wins">${svg('cup')}${L(won+(won===1?' victoria':' victorias'),won+(won===1?' win':' wins'),won+' 次夺冠')}</span></div>${all.filter(s=>!s.closed).map(live).join('')}<div class="heading historyTitle"><h2>${L('Historial de temporadas','Season history','历史赛季')}</h2></div>${past.map(s=>'<div class="pastIssue">'+historyCup(s)+journalLink(s)+'</div>').join('')||coming(all[0])}`;
}
function trophyDetail(s){
 const standing=s.closed?'<div class="finalBoard"><div class="cap">'+L('Clasificación final','Final standings','最终排名')+'</div>'+s.board.map((r,i)=>`<div class="finalRow ${i===s.place-1?'mine':''}"><span>#${i+1}</span><strong>${esc(r.name)}</strong><small>${r.played}/8</small><b>${r.points} PA</b></div>`).join('')+'</div>':'';
 const note=s.won?L('Estos PA ya forman parte de tu actividad total.','These points are already included in your lifetime total.','这些积分已计入你的个人总分。'):s.closed?L('Tu resultado queda en el historial.','Your result stays in your history.','你的成绩已存入历史记录。'):L('Tras ocho rondas válidas la copa se entrega a una sola persona.','One player takes the trophy after eight valid rounds.','八轮有效投票结束后，只有一名玩家可获得奖杯。');
 return `<div class="medalArt trophy trophyR4" style="--metal:#ffc569">${cup(s.id)}<div class="rarity">${s.closed?champ(s):rarity[5]}</div><h2 id="dialogTitle">${season(s.id)}</h2></div><div class="dialogBody trophyBody"><div class="finalScore"><small>${s.closed?final:L('Tu puntaje confirmado','Your confirmed score','你的已确认积分')}</small><strong>${s.confirmed} PA</strong><span>${place(s.place)} · ${rounds(s)}</span></div><p>${note}</p>${s.closed?journalLink(s):''}${standing}${info(tiebreak)}${btn(s.closed?'cup':'rank',s.closed?tabs.cup:tabs.rank)}</div>`;
}
function medalGrid(d,all){
 const subtitle=id=>id==='oraculo'?hitLabel+' · ':id==='triple-vision'?streakLabel+' · ':'';
 const cards=d.rows.filter(r=>r.id!=='daily'||d.record).map(r=>`<button class="medal" data-tier="${tier(r)}" data-go="m-${r.id}" style="--metal:${colors[r.grade]}"><span class="spread"><span class="rarity">${rarity[r.grade]}</span><span class="qty">${r.id==='daily'?days(d.record):'×'+r.qty}</span></span>${medalPicture(r)}<h3>${r.label}</h3><span class="medalAmount">${subtitle(r.id)}${r.pa?r.pa+' PA':rarity[6]}</span>${arrow}</button>`).join('');
 const trophies=all.filter(s=>s.won).map(s=>`<button class="medal trophyCard" data-go="t${s.id}" style="--metal:#f6cd70"><span class="spread"><span class="rarity">${rarity[5]}</span><span class="qty">#1</span></span>${cup(s.id)}<h3>${season(s.id)}</h3><span class="earnedScore">${s.confirmed} PA · ${L('Temporada','Season','赛季')}</span>${arrow}</button>`).join('');
 const progress=!d.triples?'<div class="nextVision">'+img('triple-vision')+'<div>'+visionProgress(d)+'<p>'+L('Acertá tres predicciones seguidas para ganar tu primera medalla de racha (+15 PA).','Get three predictions right in a row for your first streak medal (+15 PA).','连续猜中三次预测即可获得首枚连中勋章（+15 PA）。')+'</p></div></div>':'';
 return title(L('Mis medallas','My medals','我的勋章'),d.bonus)+'<div class="collection">'+cards+trophies+'</div>'+info(cards||trophies?L('Elegí una medalla para ver cómo la ganaste.','Select a medal to see how you earned it.','选择一枚勋章，查看获得方式。'):L('Acá aparecerán tus medallas.','Your medals will appear here.','你的勋章将在此显示。'))+progress;
}
function visionProgress(d){
 const progress=d.streak%visionSize;
 const gems=Array.from({length:visionSize},(_,i)=>'<i class="'+(i<progress?'lit':'')+'"></i>').join('');
 const next=L('Próxima Triple visión','Next Triple Vision','下一枚三重预见');
 const stats=[[hitLabel,d.hits],[streakLabel,d.streak],[L('Récord','Best','最高纪录'),d.best]];
 return `<div class="visionMeter"><div class="spread"><b>${next}</b><strong>${progress}/${visionSize}</strong></div><div class="visionTrack" aria-hidden="true">${gems}</div><div class="visionStats">${stats.map(([label,n])=>'<small>'+label+' <b>'+n+'</b></small>').join('')}</div></div>`;
}
function medalDetail(r,d){
 const progress=r.id==='oraculo'?visionProgress(d):
  oneTime[r.id]?info(L('Una vez por cuenta · Solo suma al total personal','Once per account · Lifetime PA only','每个账号仅可获得一次 · 仅计入个人总分')):
  comboAwards.some(([id])=>id===r.id)?info(L('Acumulable · Suma al total personal y a la temporada','Repeatable · Counts toward lifetime and season PA','可重复获得 · 计入个人总分和赛季积分')):'';
 return `<div class="medalArt" data-tier="${tier(r)}" style="--metal:${colors[r.grade]}">${medalPicture(r)}<div class="rarity">${rarity[r.grade]}</div><h2 id="dialogTitle">${r.label}</h2></div><div class="dialogBody">${r.hidden?'<strong class="secretTag">'+secret+'</strong>':''}<p>${r.desc}</p>${progress}${evolution(r)}${r.each?formula([[L('Cantidad','Owned','数量'),'×'+r.qty],[L('Por medalla','Per medal','每枚积分'),r.each+' PA'],[L('Total','Total','合计'),r.pa+' PA']]):''}</div>`;
}
const recordLabel=L('Tu récord','Best streak','最高纪录'),currentLabel=L('Racha actual','Current streak','当前连续天数');
function dailyDetail(d,now){
 const table='<table class="levels"><thead><tr><th>'+L('Días de récord','Record days','连续天数')+'</th><th>'+L('PA diarios','Daily PA','每日 PA')+'</th><th>'+L('Acumulado','Total','累计')+'</th></tr></thead><tbody>'+levels.map((r,i)=>`<tr class="${Math.min(5,Math.floor(d.record/5))===i?'lit':''}"><td>${i===5?'26+':(5*i+1)+'–'+(5*i+5)}</td><td>+${r} PA</td><td>${i===5?'115+':points(5*(i+1))} PA</td></tr>`).join('')+'</tbody></table>';
 return `<div class="medalArt dailyArt" style="--metal:#c6d1d5">${img('daily')}<div class="rarity">${rarity[0]}</div><h2 id="dialogTitle">${present}</h2></div><div class="dialogBody dailyText"><p>${dailyRules}</p>${formula([[currentLabel,days(now)],[recordLabel,days(d.record)],[L('Tu aporte','Lifetime','累计'),points(d.record)+' PA']])}${table}${info(dailyOnly)}${btn('close',close)}</div>`;
}
function attendanceBox(d,now,s,pending,problem){
 const frozen=now<d.record,level=Math.min(5,Math.floor(now/5)),max=level===5,left=(level+1)*5-now;
 const condition=frozen?L('Récord congelado','Record frozen','纪录已保留'):max?L('Carga máxima','Fully charged','能量已满'):L('Carga ','Charge ','能量 ')+level+'/5';
 const next=frozen?0:nextRate(now);
 const tip=frozen?L('Para igualar tu récord faltan ','Match your record in ','距离追平纪录还差 ')+days(d.record-now):max?L('Mantené la racha para sumar 10 PA diarios.','Keep your streak for 10 PA a day.','保持连续登录，每天可获得 10 PA。'):L('En '+days(left)+' desbloqueás +'+levels[level+1]+' PA por día.','Unlock +'+levels[level+1]+' PA per day in '+days(left)+'.','再连续登录 '+left+' 天，每日奖励将提高至 '+levels[level+1]+' PA。');
 const track=levels.slice(1).map((_,i)=>`<i class="${i<level?'filled':''}"><b style="--left:${(5-Math.max(0,Math.min(5,now-i*5)))*20}%"></b></i>`).join('');
 const ticks=levels.slice(1).map((_,i)=>`<span class="${i<level?'done':''}">${(i+1)*5}</span>`).join('');
 const open=s&&!s.closed;
 const personalScore=open?`<div class="passNote"><div class="spread"><span>${L('Esta ronda','This round','本轮积分')}</span><strong>${s.provisional} PA</strong></div><p>${L('La clasificación se actualiza al cierre de cada ronda.','Rankings update at the end of each round.','每轮结束后更新排名。')}</p></div>`:'';
 return `<div class="sideHead"><span class="cap">${L('Asistencia diaria','Daily check-in','每日签到')}</span></div><div class="calendar"><button data-go="m-daily" aria-label="${present}">${img('daily')}</button><div><div class="rarity">${rarity[0]}</div><h2>${present}</h2><p>${points(d.record)} PA · ${L('Total','Lifetime','累计')}</p></div></div>
 <div class="stats ${frozen?'frozen':max?'charged':''}"><div class="row"><div><small>${currentLabel}</small><strong>${days(now)}</strong></div><div><small>${recordLabel}</small><strong class="lime">${days(d.record)}</strong></div></div>
 <div class="spread powerHead"><span id="condition">${condition}</span>${btn('m-daily',L('Ver niveles','View tiers','奖励等级')+arrow,'tiersLink')}</div>
 <div class="power" role="progressbar" aria-label="${present}" aria-valuemin="0" aria-valuemax="25" aria-valuenow="${Math.min(25,now)}"><div class="track">${track}</div></div><div class="ticks">${ticks}</div>
 <div class="spread reward"><span>${L('Mañana','Tomorrow','明日')}</span><strong>+${next} PA</strong></div><small id="upcoming">${tip}</small></div>${info(problem||(!pending?dailyOnly:L('Sincronizando asistencia…','Syncing check-in…','签到同步中…')))}${personalScore}`;
}
function breakdown(d){
 const line=(label,sub,pa)=>`<div class="listline"><div>${label}<small>${sub}</small></div><span class="bold">${pa} PA</span></div>`;
 const normal=r=>line(r.label,r.qty+' × '+r.each+' PA',r.pa);
 const medals=d.rows.filter(r=>r.pa&&!r.hidden&&r.id!=='daily').map(normal);
 const other=d.rows.filter(r=>r.hidden).reduce((a,r)=>a+r.pa,0);
 if(other)medals.push(line(L('Otras medallas','Other medals','其他勋章'),L('Detalles en Medallas','See Medals for details','详见勋章'),other));
 if(d.record)medals.push(line(present,recordLabel+' · '+days(d.record),points(d.record)));
 return title(L('Actividad total','Lifetime activity','累计活跃度'),d.total)+`<div class="pair"><div><span>${L('Por participar','Participation','参与')}</span><strong class="bold lime">${d.base} PA</strong></div><div><span>${tabs.medals}</span><strong class="bold">${d.bonus} PA</strong></div></div><div class="split"><i style="flex:${d.base}"></i><i style="flex:${d.bonus}"></i></div><div class="list">${d.actions.map(normal).join('')}</div>`+title(tabs.medals,d.bonus)+(medals.length?'<div class="list">'+medals.join('')+'</div>':'')+info(L('El total se conserva entre temporadas.','Your lifetime points carry over to new seasons.','个人总积分跨赛季保留。'));
}
const waiting=L('La tabla se completa al cerrar la primera ronda con puntos.','Rankings appear after the first scoring round closes.','首个有积分的轮次结束后将显示排名。');
function ranking(s,profiles){
 if(!s)return empty(waiting);
 const board=s.board.map((r,i)=>`<div class="listline ${i===s.place-1?'me':''}"><span class="row"><span class="position">#${i+1}</span><span class="badgeInitial" aria-hidden="true">${face(profiles[r.id]?.foto,r.name)}</span><span class="rankName"><strong>${esc(r.name)}${i===s.place-1?' · '+me:''}</strong><small>${profileTitle(profiles[r.id]?.titulo)}</small></span></span><span class="bold">${r.points} PA</span></div>`).join('');
 return title(season(s.id),s.confirmed)+info(L('Rondas cerradas','Rounds completed','已结束轮次')+' · '+s.points.length+'/8')+(board?'<div class="list">'+board+'</div>':empty(waiting))+info(tiebreak);
}
function guide(d){
 const meter=id=>{
   const max=goals[id],n=Math.min(max,d.progress[id]);
   return `<div class="goalTrack"><span aria-hidden="true"><i style="width:${n*100/max}%"></i></span><b>${n===max?'✓ ':''}${n} / ${max}</b></div>`;
 };
 const row=(k,v)=>`<div class="row earn"><span>${k}</span><strong>+${v} PA</strong></div>`;
 const award=(id,label,rate,rule)=>`<div class="earnMedal">${img(id)}<div>${row(label,rate)}<small>${rule}</small></div></div>`;
 return `<div class="guide"><div class="cap lime">AXCEND LATAM</div><h2 id="dialogTitle">${L('Puntos de actividad','Activity points','活跃积分')} · PA</h2><p>${L('Cada acción suma una vez por ronda, hasta 40 PA antes de las medallas. En el misterio cuenta la primera pista o respuesta.','Each action counts once per round, up to 40 PA before medals. Your first clue or guess counts as playing.','每项行动每轮只计一次，获得勋章前每轮最多可得 40 PA。使用首个提示或首次提交答案即算参与挑战。')}</p>${Object.entries(acts).map(([k,v])=>row(v,rates[k])).join('')}
 <h3>${L('Medallas acumulables','Repeatable medals','可重复获得的勋章')}</h3><p>${visualNote}</p>
 ${award('primer-voto',first,rates.f,L('Sé el primero en emitir un voto normal.','Cast the first regular vote of the round.','投出本轮第一张普通选票。'))}
 ${award('voto-ganador',winningVote,rates.g,L('Votá por el campeón que gane la ronda. Solo cuentan los votos normales.','Cast a regular vote for the round winner. Rescue votes count separately.','用普通票支持本轮冠军，救援票另计。'))}
 ${award('rescatista',rescuer,rates.r,L('Apoyá un rescate que llegue a la meta.','Back a rescue that reaches its target.','参与一次成功的救援。'))}
 ${award('oraculo',oracle,rates.h,L('Acertá el ganador con tu predicción. Podés ganar también Voto ganador en la misma ronda.','Predict the winner. You can also earn Winning Vote in the same round.','猜中本轮冠军。可与「押中冠军」在同一轮获得。'))}
 ${award('triple-vision',vision,rates.s,visionRule)}${visionProgress(d)}
 ${comboAwards.map(([id,label,,key,rule])=>award(id,label,rates[key],rule)).join('')}
 <h3>${L('Hitos personales','Personal milestones','个人里程碑')}</h3>
 <p>${L('Cada hito se premia una vez por cuenta. Sus PA solo se suman a tu total personal.','Each milestone earns a one-time reward for your lifetime score only.','每个里程碑仅奖励一次，积分只计入个人总分。')}</p>
 ${careerAwards.map(([id,label,,rule])=>award(id,label,oneTime[id],rule)+meter(id)).join('')}
 <h3>${present}</h3><p>${dailyRules} ${dailyOnly}</p><h3>${tabs.cup}</h3><p>${L('La tabla se actualiza al cierre. Cada ocho rondas con puntos se entrega una copa al primer puesto. La copa conserva el puntaje final sin volver a sumarlo.','Rankings update at the close of each round. Every eight scoring rounds the top player receives a trophy displaying their final score, with no duplicate points.','每轮结束后更新排名。每八个有积分的轮次结束后，第一名可获得一座显示最终积分的奖杯，积分不会重复计算。')} ${tiebreak}</p>${btn('close',close)}</div>`;
}
export function sheetContent(key,model){
 const {d,all,now}=model;
 if(key==='guide')return guide(d);
 if(key.startsWith('chronicle-')){
   const season=all.find(s=>s.closed&&'chronicle-'+s.id===key);
   return season?chronicle(season,model.results,cup):'';
 }
 if(key==='m-daily')return dailyDetail(d,now);
 const row=d.rows.find(r=>'m-'+r.id===key);
 if(row)return medalDetail(row,d);
 const s=all.find(x=>'t'+x.id===key);
 return s?trophyDetail(s):'';
}
export function draw(root,tab,model){
 const {d,all,now,pending,problem,display}=model,s=all[0],q=selector=>root.querySelector(selector);
 q('h1').textContent=display;
 q('.score').innerHTML=img('pa')+'<span class="bold">'+d.total+' PA</span>'+arrow;
 q('#seasonQuick').innerHTML=svg('cup')+(s?season(s.id)+' · '+place(s.place)+' · '+s.confirmed+' PA':tabs.rank);
 for(const b of root.querySelectorAll('nav button'))b.setAttribute('aria-pressed',String(b.dataset.go===tab));
 q('#dailyJump').textContent=L('Asistencia','Check-in','签到')+' · '+days(now)+' ↓';
 q('#view').innerHTML=tab==='cup'?hall(all):tab==='summary'?breakdown(d):tab==='medals'?medalGrid(d,all):ranking(s,model.profiles);
 q('#attendance').innerHTML=attendanceBox(d,now,s,pending,problem);
}
