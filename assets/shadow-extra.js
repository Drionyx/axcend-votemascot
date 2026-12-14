import {tr} from './language.js';
import {glassIsClean} from './shadow-stages.js';

export const extraLines = [
  tr("Uff… rico~. Se te nota el entusiasmo, eh."),
  tr("Unff… sí que te gusta lamer. Y no lo digo por el helado~"),
  tr("Sabés que hay otros lados que también se pueden lamer… para practicar, obvio~"),
  tr("¿Y si mezclamos saliva? Es por ciencia, no por vicio~"),
  tr("Eres insaciable… Te otorgo el logro ‘Boyfriend’ con CUM~ y beca para seguir practicando de rodillas… digo, en el podio.")
];
export const fullyRevealed = play => Boolean(play.acertado) || glassIsClean(play.pistas || 0);
