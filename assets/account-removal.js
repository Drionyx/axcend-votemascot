// La misma depuración se aplica a los datos activos y a cada copia restaurable.
import {now, roundId, closed as isClosed} from './round.js';

function removeFromRound(data, user, prefix, changes) {
  const cfg = data.config || {};
  const closed = isClosed(cfg,now());
  const set = (path,value) => { changes[prefix+path] = value; };

  for (const key of ['usuarios','stats_usuarios','predicciones','votantes','rescatadores']) {
    if (Object.hasOwn(data[key] || {},user)) set(key+'/'+user,null);
  }
  if (data.roles?.lider === user) set('roles/lider',null);
  const deputies = data.roles?.sublider;
  if (deputies === user) set('roles/sublider',null);
  if (deputies && typeof deputies === 'object' && Object.hasOwn(deputies,user)) {
    set('roles/sublider/'+user,null);
  }

  if (!closed) {
    for (const [records,counts] of [['votantes','votos'],['rescatadores','rescates']]) {
      const choice = data[records]?.[user];
      const name = typeof choice === 'string' ? choice : choice?.personaje;
      if (name && data[counts]?.[name] > 0) set(counts+'/'+name,data[counts][name]-1);
    }
  }
  if (cfg.primer_votante?.username === user) {
    const next = Object.entries(data.votantes || {})
      .filter(([id,vote])=>id!==user && vote?.fecha && data.usuarios?.[id])
      .sort(([,a],[,b])=>a.fecha-b.fecha)[0];
    if (closed || !next || cfg.primer_votante.resetToken !== roundId(cfg)) {
      set('config/primer_votante',null);
    } else {
      const [id,vote] = next;
      set('config/primer_votante',{username:id,usernameOriginal:vote.nombreOriginal || id,fecha:vote.fecha,resetToken:roundId(cfg)});
      set('stats_usuarios/'+id+'/primer_voto_ronda',(data.stats_usuarios?.[id]?.primer_voto_ronda || 0)+1);
    }
  }
}

export function accountRemoval(data, user, expected, summarize) {
  const current = data.usuarios?.[user];
  if (!current || current.creado !== expected.creado || current.nombreOriginal !== expected.nombreOriginal ||
      current.pin_hash !== expected.pin_hash) throw Error('La cuenta cambió o ya se eliminó. Revisá la lista.');
  const changes = {};
  removeFromRound(data,user,'',changes);
  for (const [key,log] of Object.entries(data.logs || {})) {
    const details = log.detalles || {};
    const oldRole = log.subtipo === 'rol_quitado' && log.mensaje?.endsWith('('+user+')');
    if (details.username===user || log.username===user || oldRole) changes['logs/'+key]=null;
  }
  for (const [key,backup] of Object.entries(data.backups || {})) {
    const prefix = 'backups/'+key+'/';
    const edits = {};
    removeFromRound(backup,user,'',edits);
    if (!Object.keys(edits).length) continue;
    // Recalcular sólo los totales de esta copia sin reescribir el resto del árbol.
    const summaryData = {...backup};
    for (const [path,value] of Object.entries(edits)) {
      changes[prefix+path]=value;
      const [parent,id] = path.split('/');
      if (!['usuarios','votantes','rescatadores','votos'].includes(parent)) continue;
      summaryData[parent]={...summaryData[parent]};
      if (value===null) delete summaryData[parent][id];
      else summaryData[parent][id]=value;
    }
    if (backup._meta) changes[prefix+'_meta/resumen']=summarize(summaryData);
  }
  return changes;
}

