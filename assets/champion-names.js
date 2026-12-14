import {local} from './language.js';

// Nombres de https://sectionhunk.moe/char enlazados por ID con sus catálogos en, cn y tw.
// La tercera columna, si difiere, es un alias de búsqueda en chino tradicional.
// Los votos, el historial y las respuestas del misterio conservan la clave original.
const names = [
  ["Akaoni Atsushi", "赤鬼淳史"],
  ["Aldun", "阿尔顿", "阿爾頓"],
  ["Baade", "巴德"],
  ["Baiel", "博耶"],
  ["Beernox", "彼亚诺斯", "彼亞諾斯"],
  ["Boss Ren", "任富言"],
  ["Byun Woogyu", "卞宇奎"],
  ["Capt. Locke", "卡‧拉特"],
  ["Choi Yuhee", "崔鼬熙"],
  ["Choi Yuhyun", "崔鼬玄"],
  ["Code B", "代号B", "代號B"],
  ["Code K", "代号K", "代號K"],
  ["Code XY", "代号XY", "代號XY"],
  ["Covetous Wolf", "贪狼", "貪狼"],
  ["Crimson Moon Code B", "赤月的代号B", "赤月的代號B"],
  ["Croc Nile", "冰九"],
  ["Croklein", "库克莱恩", "庫克萊恩"],
  ["Dallawan", "达拉万", "達拉萬"],
  ["Damian", "达米安", "達米安"],
  ["Delacroy", "多拉克罗亚", "多拉克羅亞"],
  ["Divine Blessing Suichong", "降祐之夕岁崇", "降祐之夕歲崇"],
  ["Duncan Charles", "邓肯‧查拉斯", "鄧肯‧查拉斯"],
  ["Famido", "法米多"],
  ["Fogue", "弗格"],
  ["Gandope", "甘德普"],
  ["Golden Ryder", "金鸣连驾", "金鳴連駕"],
  ["Guala", "谷勒塔"],
  ["Hakui", "白威"],
  ["Haniya", "哈尼耶"],
  ["Hellhound Anuberus", "冥界卫犬阿努比洛斯", "冥界衛犬阿努比洛斯"],
  ["Invisible Man", "透明人"],
  ["Izuminosuke", "泉之助"],
  ["Jeffery", "杰佛瑞", "傑佛瑞"],
  ["Jet Black", "喷射布莱克", "噴射布萊克"],
  ["Ju Chenhan", "居晨翰"],
  ["Kagekuni", "景国", "景國"],
  ["Kantos", "卡托斯"],
  ["Khafka", "卡夫卡"],
  ["Kumoyama", "云山", "雲山"],
  ["Kyrian", "奇里叶", "奇里葉"],
  ["Leo von Narcis", "里欧", "里歐"],
  ["Lin Yuzhan", "林煜崭", "林煜嶄"],
  ["Meng", "孟叔"],
  ["Mengkui", "蒙奎"],
  ["Mikeroo", "麦克", "麥克"],
  ["Model AZ", "AZ型智慧小管家"],
  ["Mountain Lord Lee Taeho", "五峰山君李泰虎"],
  ["Moyru", "莫伊鲁", "莫伊魯"],
  ["Muwatakha", "穆瓦塔卡"],
  ["Orem", "奥雷姆", "奧雷姆"],
  ["Otherworld Blade Mumei", "异世之刃无名", "異世之刃無名"],
  ["Owlbert", "威尔伯特", "威爾伯特"],
  ["Oyamada Mataya", "小山田又弥", "小山田又彌"],
  ["Paddy", "潘迪"],
  ["Paper Bag Man", "纸袋人", "紙袋人"],
  ["Paul the Bear", "波勒佩尔", "波勒佩爾"],
  ["Racles", "埃雷斯"],
  ["Ricano", "瑞卡诺", "瑞卡諾"],
  ["Rutenix", "鲁特尼希", "魯特尼希"],
  ["Saeng", "绚", "絢"],
  ["Shibahiko", "柴彦", "柴彥"],
  ["Shin Rirang", "申里狼"],
  ["Souran", "苍岚", "蒼嵐"],
  ["Spunk", "斯巴克"],
  ["Sylas", "赛拉斯", "賽拉斯"],
  ["Tamamaru", "玉丸"],
  ["Tayangsuyi", "答扬速亦", "答揚速亦"],
  ["Thug Ed", "炎八"],
  ["Tyrantino", "塔兰迪欧", "塔蘭迪歐"],
  ["Wang", "旺"],
  ["Warmaster Hakui", "银煌斗神白威", "銀煌鬥神白威"],
  ["Watanabe Hitoha", "渡边一羽", "渡邊一羽"],
  ["Water loving Paul", "欢水的波勒佩尔", "歡水的波勒佩爾"],
  ["Wave Charger Dallawan", "浪尖奔牛达拉万", "浪尖奔牛達拉萬"],
  ["Xuying", "旭影"],
  ["Ya Namhyun", "夜南贤", "夜南賢"],
  ["Yan Jiming", "阎纪明", "閻紀明"],
  ["Ying Hugeeu", "阿佑"],
  ["Yorick", "亚罗里克", "亞羅里克"],
  ["Yugo", "熊梧"],
  ["Zetto", "桀特"],
];

// «Capt Locke» y «Capt. Locke» son dos claves históricas del mismo personaje.
function fold(name) {
  return String(name).normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f\s._:‧·-]/g,'');
}
const labels = new Map();
const aliases = new Map();
for (const [name, cn, tw] of names) {
  const key = fold(name);
  labels.set(key, cn);
  aliases.set(key, [key, fold(cn), ...(tw ? [fold(tw)] : [])]);
}

export function championName(name) {
  return local(name, name, labels.get(fold(name)) || name);
}

export function matchesChampion(name, query) {
  const text = fold(query);
  return Boolean(text && aliases.get(fold(name))?.some(alias => alias.includes(text)));
}

// Separar el título y el nombre en pantallas estrechas sin alterar el texto copiable.
const breaks = new Map([
  ['AZ型智慧小管家', 3], ['银煌斗神白威', 4], ['冥界卫犬阿努比洛斯', 4],
  ['赤月的代号B', 3], ['降祐之夕岁崇', 4], ['五峰山君李泰虎', 4],
  ['异世之刃无名', 4], ['欢水的波勒佩尔', 3], ['浪尖奔牛达拉万', 4]
]);
export function paintChampionName(element, name) {
  const label = championName(name);
  if (element.textContent === label) return;
  const at = breaks.get(label);
  element.classList.toggle('split-name', Boolean(at));
  if (at) element.replaceChildren(label.slice(0, at), document.createElement('wbr'), label.slice(at));
  else element.textContent = label;
}
