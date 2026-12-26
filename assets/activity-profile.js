import {local as L} from './language.js';
import {escapeHTML as esc} from './common.js';
import {img,camera,editLabel,editPen} from './activity-art.js';

// Los títulos son identificadores del catálogo. Cada cliente los muestra en su idioma.
const titles=[
 ['primer-voto',10,L('El madrugador','Early Bird','早起鸟')],
 ['oraculo',10,L('Profeta de AXN','AXN Prophet','AXN 预言家')],
 ['voto-ganador',10,L('Ojo de campeón','Champion’s Eye','冠军之眼')],
 ['rescatista',5,L('Guardián del clan','Clan Guardian','公会守护者')],
 ['triple-vision',3,L('Vidente estelar','Stargazer','观星者')],
 ['doble-intuicion',5,L('Sexto sentido','Sixth Sense','第六感')],
 ['bendito-rng',5,L('Favorito de los dados','Dice Darling','骰子宠儿')],
 ['clarividencia',1,L('El que todo lo ve','The All-Seeing','洞察万象')],
 ['miembro-ejemplar',1,L('Siempre presente','Always Here','全勤之星')],
 ['lealtad-absoluta',1,L('Alma del clan','Heart of the Clan','公会之魂')],
 ['veterano-axn',1,L('Vieja guardia','Old Guard','元老卫士')],
 ['dinastia',1,L('Soberano de AXN','AXN Sovereign','AXN 主宰')],
 ['good-boy',1,'Goodest Boy'],
 ['boyfriend',1,L('Material de novio','Boyfriend Material','理想男友')],
 ['no-correspondido',1,L('Corazón de cristal','Glass Heart','玻璃心')],
 ['primera-vista',1,L('Flechazo','Love Struck','一眼倾心')],
 ['elegido',1,L('Hijo del destino','Child of Fate','命运之子')],
 ['cumlicker',1,L('Lengua de oro','Golden Tongue','黄金之舌')]
];
const none=L('Sin título','No title','不佩戴称号');
const rookie=L('Recluta AXN','AXN Recruit','AXN 新人');
export const profileTitle=id=>id==='axn'?rookie:titles.find(t=>t[0]===id)?.[2]||'';
const earnedMedal=(d,id,target)=>d.rows.find(r=>r.id===id&&r.qty>=target);
export function eligible(d,id){
 if(!id||id==='axn')return true;
 const target=titles.find(t=>t[0]===id);
 return !!target&&!!earnedMedal(d,id,target[1]);
}
const safePhoto=s=>typeof s==='string'&&s.length<=32768&&/^data:image\/(jpeg|webp);base64,[a-z0-9+/]+={0,2}$/i.test(s)?s:'';
const initial=name=>esc(Array.from(name||'?')[0].toUpperCase());
export function face(photo,name){
 const src=safePhoto(photo);
 return src?`<img alt="" src="${src}">`:initial(name);
}
export function renderIdentity(account,d){
 const p=account.profile||{},title=eligible(d,p.titulo)?profileTitle(p.titulo):'';
 const outer=document.getElementById('profileOpen'),avatar=document.getElementById('upAvatar'),label=document.getElementById('upTitle');
 if(outer.title!==editLabel)outer.title=editLabel;
 if(account.renderedPhoto!==p.foto||!avatar.querySelector('i')){
   avatar.innerHTML=face(p.foto,account.display)+'<i>'+camera+'</i>';
   account.renderedPhoto=p.foto;
 }
 if(label.textContent!==(title||editLabel))label.textContent=title||editLabel;
 return `<span class="badgeInitial">${face(p.foto,account.display)}</span><span>${title||editLabel}</span>${editPen}`;
}
function options(d){
 const result=[{id:'',title:none},{id:'axn',title:rookie,art:'pa',rule:L('Miembro del clan','Clan member','公会成员')}];
 for(const [id,target,title] of titles){
  const medal=earnedMedal(d,id,target);
  if(!medal)continue;
  result.push({id,title,art:id,hidden:medal.hidden,rule:medal.label+(target>1?' · ×'+target:'')});
 }
 return result;
}
const selectPhoto=L('Elegir imagen','Choose photo','选择图片');
const removePhoto=L('Quitar imagen','Remove photo','移除图片');
const adjust=L('Arrastrá o usá las flechas para encuadrar.','Drag or use the arrow keys to position.','拖动或用方向键调整位置。');
const invalid=L('Usá una imagen JPG, PNG o WebP de hasta 12 MB.','Choose a JPG, PNG or WebP image up to 12 MB.','请使用不超过 12 MB 的 JPG、PNG 或 WebP 图片。');
const moveError=L('No se pudo leer la imagen. Probá con otra.','Could not read this image. Try another one.','图片读取失败，请换一张。');
const titleLabel=L('Títulos','Titles','称号');
const privacy=L('La foto y el título se ven en la clasificación del clan. Se guarda solo el recorte.','Your photo and title appear in clan rankings. Only the crop is saved.','头像和称号将显示在公会排行榜上。仅保存裁剪后的图片。');
const secretWarning=L('Al equiparlo, otros miembros podrán ver este título secreto.','Equipping this title makes it visible to other members.','佩戴后，其他成员将能看到这个隐藏称号。');
const saveText=L('Guardar perfil','Save profile','保存资料');
const available=L('Disponibles','Available','可用');
export function profileEditor(root,save){
 const dlg=document.createElement('dialog');
 dlg.id='customize';dlg.setAttribute('aria-labelledby','customTitle');
 root.append(dlg);
 let session=null;
 const q=s=>dlg.querySelector(s);
 function reset(){
   session?.source?.close();session=null;
   dlg.replaceChildren();document.body.classList.remove('profile-open');
 }
 dlg.addEventListener('close',()=>{if(!dlg.open)reset()});
 dlg.addEventListener('cancel',e=>{if(session?.saving)e.preventDefault()});
 const close=()=>{if(dlg.open)dlg.close();reset()};
 function open(a,d){
  if(dlg.open)return;
  const prev=a.profile||{};
  let list=[];
  const s=session={id:a.id,source:null,loading:0,saving:false,photo:safePhoto(prev.foto),selected:eligible(d,prev.titulo)?prev.titulo||'':'',x:0,y:0};
  const item=t=>`<button type="button" class="choice" data-title="${t.id}"><span class="pickIcon">${t.art?img(t.art):'—'}</span><span><b>${t.title}</b>${t.rule?'<small>'+esc(t.rule)+'</small>':''}</span><i aria-hidden="true"></i></button>`;
  dlg.innerHTML=`<div class="editTop"><h2 id="customTitle">${editLabel}</h2><button type="button" class="xEdit" aria-label="${L('Cerrar','Close','关闭')}">×</button></div>
   <div class="customGrid"><section class="portraitSide"><div class="portraitShow">
    <div class="portraitFrame"><div class="preview"></div><canvas width="224" height="224" tabindex="0" aria-label="${adjust}" hidden></canvas></div>
    <h3>${esc(a.display)}</h3><div id="wearing"></div>
   </div><div class="cropTools" hidden><label>${L('Zoom','Zoom','缩放')} <input type="range" min="1" max="3" step="0.02" value="1"></label><small>${adjust}</small></div>
   <input type="file" accept="image/jpeg,image/png,image/webp" hidden>
   <div class="photoActions"><button type="button" class="pickPhoto">${camera} ${selectPhoto}</button><button type="button" class="clearPhoto">${removePhoto}</button></div>
   <small class="format">JPG · PNG · WebP · 12 MB</small><small class="sharing">${privacy}</small><small class="secretWarning" hidden></small>
   </section><section class="titleSide"><div class="spread"><h3>${titleLabel}</h3><small class="titleCount"></small></div>
     <div class="choices"></div></section></div>
   <div class="editFoot"><span role="status"></span><button type="button" class="saveUser">${saveText}</button></div>`;
  const file=q('[type=file]'),zoom=q('[type=range]'),canvas=q('canvas'),ctx=canvas.getContext('2d'),saveButton=q('.saveUser');
  const status=txt=>q('[role=status]').textContent=txt;
  const select=id=>{
   const chosen=list.find(t=>t.id===id)||list[0];
   s.selected=chosen.id;
   for(const el of dlg.querySelectorAll('[data-title]'))el.setAttribute('aria-pressed',String(el.dataset.title===chosen.id));
   q('#wearing').textContent=chosen.title;
   const warning=q('.secretWarning');
   warning.hidden=!chosen.hidden;
   warning.textContent=chosen.hidden?secretWarning:'';
  };
  // Si cambia el progreso durante la edición, conservá la foto y la selección válida.
  s.refresh=data=>{
   const next=options(data);
   if(next.length===list.length&&next.every((t,i)=>t.id===list[i].id))return;
   const focused=root.activeElement?.dataset.title;
   list=next;
   q('.titleCount').textContent=available+' · '+list.filter(t=>t.id).length;
   q('.choices').innerHTML=list.map(item).join('');
   select(s.selected);
   if(focused!==undefined)(q('[data-title="'+focused+'"]')||q('.choice[aria-pressed=true]')).focus({preventScroll:true});
  };
  const draw=()=>{
   const src=s.source,n=canvas.width;
   canvas.hidden=q('.cropTools').hidden=!src;
   q('.preview').hidden=!!src;
   q('.clearPhoto').hidden=!src&&!s.photo;
   if(!src){q('.preview').innerHTML=face(s.photo,a.display);return}
   const scale=+zoom.value*n/Math.min(src.width,src.height),w=src.width*scale,h=src.height*scale;
   s.x=Math.max((n-w)/2,Math.min((w-n)/2,s.x));
   s.y=Math.max((n-h)/2,Math.min((h-n)/2,s.y));
   ctx.fillStyle='#1d2730';ctx.fillRect(0,0,n,n);ctx.imageSmoothingQuality='high';
   // Descartar también las esquinas que quedan fuera del marco de vista previa.
   ctx.save();ctx.beginPath();ctx.arc(n/2,n/2,n/2,0,Math.PI*2);ctx.clip();
   ctx.drawImage(src,(n-w)/2+s.x,(n-h)/2+s.y,w,h);
   ctx.restore();
  };
  const busy=pending=>{saveButton.disabled=pending;q('.clearPhoto').disabled=pending};
  file.onchange=async()=>{
   const f=file.files[0];file.value='';if(!f)return;
   const task=++s.loading;
   status('');busy(false);
   if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>12*1024*1024){status(invalid);return}
   busy(true);
   try{
    const pic=await createImageBitmap(f,{imageOrientation:'from-image'});
    if(session!==s||s.loading!==task){pic.close();return}
    s.source?.close();s.source=pic;s.x=s.y=0;zoom.value=1;draw();
   }catch{if(session===s&&task===s.loading)status(moveError)}
   finally{if(session===s&&task===s.loading)busy(false)}
  };
  zoom.oninput=draw;
  let drag=null;
  canvas.onpointerdown=e=>{
   canvas.setPointerCapture(e.pointerId);
   drag={id:e.pointerId,x:e.clientX,y:e.clientY};
  };
  canvas.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   const k=canvas.width/canvas.clientWidth;
   s.x+=k*(e.clientX-drag.x);s.y+=k*(e.clientY-drag.y);
   drag.x=e.clientX;drag.y=e.clientY;draw();
  };
  canvas.onlostpointercapture=()=>{drag=null};
  canvas.onkeydown=e=>{
   const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
   if(dir){e.preventDefault();s.x+=4*dir[0];s.y+=4*dir[1];draw()}
  };
  q('.xEdit').onclick=()=>{if(!s.saving)close()};
  q('.pickPhoto').onclick=()=>file.click();
  q('.clearPhoto').onclick=()=>{s.source?.close();s.source=null;s.photo='';status('');draw()};
  q('.choices').onclick=e=>{
   const button=e.target.closest('button');
   if(button&&!button.disabled&&!s.saving)select(button.dataset.title);
  };
  saveButton.onclick=async()=>{
   if(s.saving)return;
   let photo=s.photo;
   if(s.source){
    photo='';
    for(const quality of [.9,.8,.65,.48,.32]){
     photo=safePhoto(canvas.toDataURL('image/webp',quality))||safePhoto(canvas.toDataURL('image/jpeg',quality));
     if(photo)break;
    }
    if(!photo){status(moveError);return}
   }
   busy(true);s.saving=true;q('.customGrid').inert=true;
   status(L('Guardando…','Saving…','正在保存…'));
   try{
    await save(a,s.selected,photo,prev);
    if(session===s)close();
   }catch(e){
    if(session!==s)return;
    status(e.userMessage||L('No se pudo guardar. Revisá la conexión y volvé a intentar.','Could not save. Check your connection and try again.','保存失败，请检查网络后重试。'));
    s.saving=false;q('.customGrid').inert=false;busy(false);
   }
  };
  s.refresh(d);draw();dlg.showModal();dlg.scrollTop=0;document.body.classList.add('profile-open');
 }
 return {open,close,refresh:d=>session?.refresh(d)};
}
