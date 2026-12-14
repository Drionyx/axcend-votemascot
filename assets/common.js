import {tr} from './language.js';
import {initializeApp} from './vendor/firebase-app.js';
import {getDatabase,onValue,ref,goOnline,goOffline,connectDatabaseEmulator} from './vendor/firebase-database.js';
const config = {
  apiKey:'AIzaSyBaKgNmCCTdFoE2YkU1B4a8AjnwwGFeBJ4',
  authDomain:'axcend-votemascot-fcced.firebaseapp.com',
  databaseURL:'https://axcend-votemascot-fcced-default-rtdb.firebaseio.com',
  projectId:'axcend-votemascot-fcced',
  storageBucket:'axcend-votemascot-fcced.storage.app',
  messagingSenderId:'2042810164',appId:'1:2042810164:web:8880abb1729053ca8a1f61'
};
export const db = getDatabase(initializeApp(config));
if (config.projectId === 'demo-woofia') connectDatabaseEmulator(db,'127.0.0.1',19141);
export function safeHTML(value) { return DOMPurify.sanitize(value,{USE_PROFILES:{html:true},FORBID_TAGS:['form','style','iframe','object','embed']}); }
export function escapeHTML(value) { return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]); }
const notice = document.createElement('div');
notice.className = 'network-note';
notice.setAttribute('role','status');
notice.hidden = true;
document.body.prepend(notice);
const detail = document.createElement('span');
const retry = document.createElement('button');
retry.type = 'button';
retry.textContent = tr("Reintentar");
notice.append(detail,retry);
let connected = false, configIssue = '', timer, firstTry;
export let roundUnavailable = false;
function setNotice(message) {
  detail.textContent = message;
  notice.hidden = !message;
  roundUnavailable = Boolean(message);
  document.dispatchEvent(new Event('roundconnection'));
}
export function reportConfig(issue='') {
  configIssue = issue;
  if (issue || connected) setNotice(issue);
}
function showOffline() {
  if (connected) return;
  const message = document.getElementById('grid')
    ? tr("Sin conexión con la ronda. Podés recorrer los campeones mientras se restablece.")
    : 'Sin conexión con la ronda. Revisá la conexión para usar el panel.';
  setNotice(configIssue || message);
}
function reconnect() {
  clearTimeout(firstTry);
  clearTimeout(timer);
  setNotice(tr("Reintentando la conexión con la ronda…"));
  // Puede no haber un segundo cambio a «desconectado» si la primera conexión falló.
  timer = setTimeout(showOffline, 4000);
  goOffline(db);
  goOnline(db);
}
// Un único reintento si el primer transporte no respondió. Una conexión ya
// establecida queda a cargo del SDK para no cortar operaciones en curso.
firstTry = setTimeout(() => {
  if (!connected && navigator.onLine !== false && !configIssue) reconnect();
}, 6500);
onValue(ref(db,'.info/connected'), snapshot => {
  connected = snapshot.val() === true;
  clearTimeout(timer);
  if (connected) {
    clearTimeout(firstTry);
    setNotice(configIssue);
  } else {
    timer = setTimeout(showOffline, 1800);
  }
});
retry.addEventListener('click', () => {
  if (configIssue && connected) { location.reload(); return; }
  reconnect();
});
