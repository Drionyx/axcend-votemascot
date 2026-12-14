import {tr} from './language.js';
import {glassIsClean,openingPasses} from './shadow-stages.js';

// Las frases dependen de la ronda y del momento del juego, nunca del personaje.
const lines = {
  start:[tr("¿Te animás a romper el hielo con la lengua?"), tr("Ese vidrio pide un lengüetazo. ¿Quién se atreve?"), tr("Acercate un poquito. El primer movimiento es tuyo.")],
  waiting:[tr("¿Te quedaste con ganas de seguir lamiendo a este macho? Mañana te espera acá."), tr("Guardate esas ganas para mañana. Él sabe esperarte."), tr("Por hoy lo dejaste con la intriga. Mañana tienen otra cita.")],
  ready:[tr("Todavía te queda lengua para otra pasada. ¿Seguís o te la jugás?"), tr("Ese vidrio aguanta otra pasada. ¿Y vos?"), tr("Te guardaste un lengüetazo. Qué lindo momento para usarlo.")],
  finalists:[tr("Quedan tres. Si te quedaste con ganas, mañana podés limpiar más."), tr("Podés decir su nombre hoy o seguir lamiendo mañana."), tr("Llegaste a los tres finalistas. Mañana ese vidrio vuelve a ser tuyo.")],
  final:[tr("Ya quedó impecable. Ahora decime su nombre."), tr("A esta altura ya hay confianza. ¿Cómo se llama?"), tr("Lo tenés frente a vos. ¿Te animás a decir su nombre?")],
  missed:[tr("Ese nombre no era. Mañana tenés revancha, si te animás."), tr("Te hiciste desear. Volvé mañana a probar con otro nombre."), tr("Hoy te dejó con la duda. Mañana podés volver a jugártela.")],
  solved:[tr("Lo tenías en la punta de la lengua."), tr("Con que ya se conocían… Bien jugado."), tr("Te acordaste de su nombre. Eso suma puntos.")]
};
export function shadowVoice(token, passes, balance, solved=false, missed=false) {
  const mood=solved?'solved':missed?'missed':glassIsClean(passes)?'final':passes===openingPasses && !balance?'finalists':passes===0 && balance?'start':balance?'ready':'waiting';
  let seed=passes;
  for(const ch of String(token)) seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0;
  return lines[mood][seed%lines[mood].length];
}

