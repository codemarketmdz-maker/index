import {BASE,esc,unir} from './catalogo.js';
const $=i=>document.getElementById(i),hay={},F={cat:'',f:new Set()};let data=BASE,db,fs;
const now=new Date(),hoy=now.toLocaleDateString('sv');
async function existe(u){if(!u)return false;if(/^(https|data):/.test(u))return true;return hay[u]??=await fetch(u,{method:'HEAD'}).then(r=>r.ok).catch(()=>false)}
async function contar(campo){if(!db)return;for(const d of['totals','day_'+hoy])await fs.setDoc(fs.doc(db,'stats',d),{[campo]:fs.increment(1)},{merge:true}).catch(console.warn)}
function una(c){const k='cm_'+c+hoy;try{if(localStorage.getItem(k))return;localStorage.setItem(k,1)}catch{}contar(c)}
const novOn=a=>a.nov.on&&(!a.nov.desde||a.nov.desde<=hoy)&&(!a.nov.hasta||hoy<a.nov.hasta);
const gratis=a=>a.tags.includes('GRATIS')&&!a.licPaga;
function tags(a){let t=a.tags.filter(x=>!['DISPONIBLE','PRÓXIMAMENTE'].includes(x)&&(x!='GRATIS'||!a.licPaga));t.push(a.disp?'DISPONIBLE':a.estado||'PRÓXIMAMENTE');if(a.licPaga)t.push('Requiere licencia');return t.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}
const icono=a=>a.hasLogo?`<img class="ic" src="${esc(a.logo)}" alt="">`:`<span class="ic">${esc(a.emo||a.name[0])}</span>`;
const card=(a,extra='',promo='')=>`<button class="card" data-id="${a.id}">${promo?`<img class="promo" src="${esc(promo)}" alt="" onerror="this.remove()">`:''}<span class="app">${icono(a)}<span><b>${esc(a.name)}</b>${a.lema?`<em>${esc(a.lema)}</em>`:''}<small>${esc(extra||a.desc)}</small><br>${tags(a)}</span></span></button>`;
function pintar(){const q=$('q').value.trim().toLowerCase(),f=F.f;
const l=data.apps.filter(a=>a.visible&&(!F.cat||a.cat==F.cat)&&(a.name+' '+a.desc).toLowerCase().includes(q)&&(!f.has('Android')||a.plat.includes('Android'))&&(!f.has('Web')||a.plat.includes('Web'))&&(!f.has('Gratis')||gratis(a))&&(!f.has('Disponibles')||a.disp));
const sec=(t,h,c)=>h?`<h2>${t}</h2><div class="${c}">${h}</div>`:'';let h='';
if(!q&&!F.cat&&!f.size){h+=sec('Novedades',l.filter(novOn).map(a=>card(a,[a.nov.tipo,a.nov.desde,a.nov.txt||a.desc].filter(Boolean).join(' | ')+' Conocer app',a.promoNov||a.dest.img)).join(''),'row');
h+=sec('Aplicaciones destacadas',l.filter(a=>a.dest.on||(novOn(a)&&a.nov.dest)).sort((x,y)=>x.dest.orden-y.dest.orden).map(a=>card(a,'',a.dest.img)).join(''),'row')}
for(const c of data.cats)h+=sec(esc(c),l.filter(a=>a.cat==c).map(a=>card(a)).join(''),'grid');
$('main').innerHTML=h||'<p>No hay aplicaciones con esa búsqueda. Probá quitar algún filtro.</p>';
$('cats').innerHTML=['',...data.cats].map(c=>`<button data-c="${esc(c)}" class="${F.cat==c?'on':''}">${esc(c||'Todas')}</button>`).join('');
$('fil').innerHTML=['Android','Web','Gratis','Disponibles'].map(x=>`<button data-f="${x}" class="${f.has(x)?'on':''}">${x}</button>`).join('')}
async function ficha(){const a=data.apps.find(x=>'#'+x.id==location.hash&&x.visible),d=$('d');if(!a){d.open&&d.close();return}
const s=(await Promise.all((a.shots?.length?a.shots:[1,2,3,4,5,6,7,8].map(n=>`capturas/${a.id}/0${n}.jpg`)).map(async u=>await existe(u)?u:''))).filter(Boolean);
d.innerHTML=`<button data-x class="cerrar">✕ Cerrar</button><p class="app">${icono(a)}<span><b>${esc(a.name)}</b><br><small>${esc(a.cat)}, ${a.plat.join(' y ')}</small><br>${tags(a)}</span></p><p>${a.hasApk?`<a class="btn" href="${esc(a.apk)}" download data-dl="${a.k}">Descargar APK</a> `:''}${a.web?`<a class="btn" href="${esc(a.web)}" target="_blank" rel="noopener">Abrir aplicación</a>`:''}<a class="btn wa" href="https://wa.me/5492615117220?text=${encodeURIComponent('Hola CodeMarket, quiero información sobre '+a.name)}" target="_blank" rel="noopener">💬 Consultar</a>${a.disp?'':' <b>Próximamente</b>'}</p>${a.lema?`<p class="lema">${esc(a.lema)}</p>`:''}<p>${esc(a.desc)}</p>${a.precio?`<p>Precio: ${esc(a.precio)}</p>`:''}${a.licencia?`<p>Licencia: ${esc(a.licencia)}</p>`:''}<ul>${a.feats.split('\n').map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${s.length?`<h3>Capturas</h3><div class="shots">${s.map(u=>`<img src="${esc(u)}" alt="Captura de ${esc(a.name)}" loading="lazy">`).join('')}</div>`:''}`;
d.open||d.showModal();una('app_visits_'+a.k)}
async function preparar(){await Promise.all(data.apps.map(async a=>{a.hasLogo=await existe(a.logo);a.hasApk=await existe(a.apk);a.disp=(a.hasApk||!!a.web)&&a.estado!='PRÓXIMAMENTE'&&a.estado!='EN DESARROLLO';if(!a.disp){a.hasApk=false;a.web=''}}));pintar();ficha()}
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const s=t.dataset;if(s.id)location.hash=s.id;if('c'in s){F.cat=s.c;pintar()}if(s.f){F.f.delete(s.f)||F.f.add(s.f);pintar()}if('x'in s)$('d').close();if(s.dl)contar('downloads_'+s.dl)});
$('q').oninput=pintar;onhashchange=ficha;$('d').onclose=()=>history.replaceState(null,'',location.pathname);
try{const v='https://www.gstatic.com/firebasejs/11.0.2/firebase-';const[ap,m,c]=await Promise.all([import(v+'app.js'),import(v+'firestore.js'),import('./firebase-config.js')]);fs=m;db=m.getFirestore(ap.initializeApp(c.firebaseConfig));const s=await m.getDoc(m.doc(db,'catalog','main'));if(s.exists())data=unir(JSON.parse(s.data().json));una('site_visits')}catch(e){console.warn(e)}
preparar();
