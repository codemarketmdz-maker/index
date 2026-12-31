import {BASE,esc,unir} from './catalogo.js';
const $=i=>document.getElementById(i),hay={},F={cat:'',f:new Set()};let data=BASE,db,fs,au,auth,votos=[],elegida=0,abierta=0;
const de=k=>votos.filter(v=>v.app===k),prom=l=>l.reduce((s,v)=>s+v.stars,0)/l.length,estrellas=n=>'★★★★★'.slice(0,n)+'☆☆☆☆☆'.slice(0,5-n);
const nota=a=>{const l=de(a.k);return l.length?`<span class="nota">${prom(l).toFixed(1).replace('.',',')} ★ <i>(${l.length})</i></span>`:'<span class="nota sin">Sin opiniones</span>'};
const now=new Date(),hoy=now.toLocaleDateString('sv');
async function existe(u){if(!u)return false;if(/^(https|data):/.test(u))return true;return hay[u]??=await fetch(u,{method:'HEAD'}).then(r=>r.ok).catch(()=>false)}
async function contar(campo){if(!db)return;for(const d of['totals','day_'+hoy])await fs.setDoc(fs.doc(db,'stats',d),{[campo]:fs.increment(1)},{merge:true}).catch(console.warn)}
function una(c){const k='cm_'+c+hoy;try{if(localStorage.getItem(k))return;localStorage.setItem(k,1)}catch{}contar(c)}
const novOn=a=>a.nov.on&&(!a.nov.desde||a.nov.desde<=hoy)&&(!a.nov.hasta||hoy<a.nov.hasta);
const gratis=a=>a.tags.includes('GRATIS')&&!a.licPaga;
function tags(a){let t=a.tags.filter(x=>!['DISPONIBLE','PRÓXIMAMENTE'].includes(x)&&(x!='GRATIS'||!a.licPaga));t.push(a.disp?'DISPONIBLE':a.estado||'PRÓXIMAMENTE');if(a.licPaga)t.push('Requiere licencia');return t.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}
const icono=a=>a.hasLogo?`<img class="ic" src="${esc(a.logo)}" alt="">`:`<span class="ic">${esc(a.emo||a.name[0])}</span>`;
const card=(a,extra='',promo='')=>`<button class="card" data-id="${a.id}">${promo?`<img class="promo" src="${esc(promo)}" alt="" onerror="this.remove()">`:''}<span class="app">${icono(a)}<span><b>${esc(a.name)}</b><em>${esc(extra||a.lema||a.desc)}</em>${nota(a)}${a.disp?'':' <span class="pronto">Próximamente</span>'}</span></span></button>`;
function pintar(){const q=$('q').value.trim().toLowerCase(),f=F.f;
const l=data.apps.filter(a=>a.visible&&(!F.cat||a.cat==F.cat)&&(a.name+' '+a.desc).toLowerCase().includes(q)&&(!f.has('Android')||a.plat.includes('Android'))&&(!f.has('Web')||a.plat.includes('Web'))&&(!f.has('Gratis')||gratis(a))&&(!f.has('Disponibles')||a.disp));
const sec=(t,h,c)=>h?`<h2>${t}</h2><div class="${c}">${h}</div>`:'';let h='';
if(!q&&!F.cat&&!f.size){h+=sec('Novedades',l.filter(novOn).map(a=>card(a,[a.nov.tipo,a.nov.desde,a.nov.txt||a.desc].filter(Boolean).join(' | ')+' Conocer app',a.promoNov||a.dest.img)).join(''),'row');
h+=sec('Aplicaciones destacadas',l.filter(a=>a.dest.on||(novOn(a)&&a.nov.dest)).sort((x,y)=>x.dest.orden-y.dest.orden).map(a=>card(a,'',a.dest.img)).join(''),'row')}
for(const c of data.cats)h+=sec(esc(c),l.filter(a=>a.cat==c).map(a=>card(a)).join(''),'grid');
$('main').innerHTML=h||'<p>No hay aplicaciones con esa búsqueda. Probá quitar algún filtro.</p>';
$('cats').innerHTML=['',...data.cats].map(c=>`<button data-c="${esc(c)}" class="${F.cat==c?'on':''}">${esc(c||'Todas')}</button>`).join('');
$('fil').innerHTML=['Android','Web','Gratis','Disponibles'].map(x=>`<button data-f="${x}" class="${f.has(x)?'on':''}">${x}</button>`).join('')}
function opiniones(a){const l=de(a.k).sort((x,y)=>y.ts-x.ts),mio=l.find(v=>v.uid===auth?.currentUser?.uid);elegida=mio?.stars||0;
const barras=[5,4,3,2,1].map(n=>`<div class="barra">${n}<span><i style="width:${l.length?l.filter(v=>v.stars===n).length/l.length*100:0}%"></i></span></div>`).join('');
return `<h3>Calificaciones y opiniones</h3>${l.length?`<div class="resumen"><div><b>${prom(l).toFixed(1).replace('.',',')}</b><span class="amarillo">${estrellas(Math.round(prom(l)))}</span><small>${l.length} opinión${l.length>1?'es':''}</small></div><div>${barras}</div></div>`:'<p>Todavía no hay opiniones. ¡Dejá la primera!</p>'}
<div class="votar"><p><b>Calificá esta app</b></p><div class="elegir">${[1,2,3,4,5].map(n=>`<button data-e="${n}" class="${n<=elegida?'si':''}" aria-label="${n} estrellas">★</button>`).join('')}</div>
<textarea id="op" rows="3" maxlength="300" placeholder="Contá tu experiencia (opcional)">${esc(mio?.text||'')}</textarea><button class="btn grande" data-votar="${a.k}">${mio?'Actualizar mi opinión':'Publicar con Google'}</button><p id="opm" role="status"></p></div>
${l.slice(0,30).map(v=>`<div class="opinion"><b>${esc(v.name)}</b><br><span class="amarillo">${estrellas(v.stars)}</span><p>${esc(v.text)}</p></div>`).join('')}`}
async function votar(k){const m=$('opm');if(!elegida)return m.textContent='Tocá las estrellas primero.';
const texto=$('op').value.trim(),n=elegida;
try{if(!auth)throw{code:'sin-conexion'};let u=auth.currentUser;
if(!u?.providerData.some(p=>p.providerId==='google.com'))u=(await au.signInWithPopup(auth,new au.GoogleAuthProvider())).user;
const v={app:k,uid:u.uid,stars:n,text:texto,name:(u.displayName||'Usuario').split(' ')[0].slice(0,40),ts:Date.now()};
await fs.setDoc(fs.doc(db,'votos',k+'_'+u.uid),v);votos=votos.filter(x=>!(x.app===k&&x.uid===u.uid)).concat(v);
const a=data.apps.find(x=>x.k===k);$('ops').innerHTML=opiniones(a);$('opm').textContent='¡Gracias por tu opinión!';pintar()}
catch(e){m.textContent=({'auth/unauthorized-domain':'Falta autorizar este dominio en Firebase.','auth/popup-closed-by-user':'Cerraste la ventana de Google.','auth/popup-blocked':'El navegador bloqueó la ventana. Abrí la página en Chrome.','permission-denied':'No se pudo publicar: faltan las reglas nuevas en Firebase.'})[e.code]||'No se pudo publicar. Abrí la página en Chrome e intentá de nuevo.'}}
async function ficha(){const g=$('guia'),d=$('d');if(location.hash==='#instalar'){d.open&&d.close();g.open||g.showModal();g.scrollTop=0;return}g.open&&g.close();
const a=data.apps.find(x=>'#'+x.id===location.hash&&x.visible);if(!a){d.open&&d.close();return}
const turno=++abierta,l=de(a.k);
d.innerHTML=`<button data-x class="volver">← Volver</button><div class="cab">${icono(a)}<div><h2>${esc(a.name)}</h2><p class="dev">CodeMarket</p></div></div>
<div class="datos"><div><b>${l.length?prom(l).toFixed(1).replace('.',',')+' ★':'—'}</b><small>${l.length?l.length+' opiniones':'sin opiniones'}</small></div><div><b>${a.plat.includes('Android')?'🤖':'🌐'}</b><small>${a.plat.join(' y ')}</small></div><div><b>${a.licPaga?'5 días':a.tags.includes('GRATIS')?'Gratis':'CM'}</b><small>${a.licPaga?'de prueba':a.tags.includes('GRATIS')?'sin costo':'CodeMarket'}</small></div></div>
${a.hasApk?`<a class="btn grande" href="${esc(a.apk)}" download data-dl="${a.k}">⬇ Descargar APK</a><a class="ayuda" href="#instalar">¿Cómo se instala? Play Protect puede preguntar antes</a>`:''}${a.web?`<a class="btn grande" href="${esc(a.web)}" target="_blank" rel="noopener">🌐 Abrir aplicación</a>`:''}${a.disp?'':'<p class="ojo">Próximamente disponible para descargar.</p>'}
<a class="btn wa grande" href="https://wa.me/5492615117220?text=${encodeURIComponent('Hola CodeMarket, quiero información sobre '+a.name)}" target="_blank" rel="noopener">💬 Consultar</a>
<div class="shots"></div><h3>Acerca de esta app</h3>${a.lema?`<p class="lema">${esc(a.lema)}</p>`:''}<p>${esc(a.desc)}</p><ul>${a.feats.split('\n').map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p>${tags(a)}</p>${a.precio?`<p><b>Precio:</b> ${esc(a.precio)}</p>`:''}${a.licencia?`<p><b>Licencia:</b> ${esc(a.licencia)}</p>`:''}<div id="ops">${opiniones(a)}</div>`;
d.open||d.showModal();d.scrollTop=0;una('app_visits_'+a.k);
const fotos=(await Promise.all((a.shots?.length?a.shots:[1,2,3,4,5,6,7,8].map(n=>`capturas/${a.id}/0${n}.jpg`)).map(async u=>await existe(u)?u:''))).filter(Boolean);
if(turno===abierta)d.querySelector('.shots').innerHTML=fotos.map(u=>`<img src="${esc(u)}" alt="Captura de ${esc(a.name)}" loading="lazy">`).join('')}
async function preparar(){await Promise.all(data.apps.map(async a=>{a.hasLogo=await existe(a.logo);a.hasApk=await existe(a.apk);a.disp=(a.hasApk||!!a.web)&&a.estado!='PRÓXIMAMENTE'&&a.estado!='EN DESARROLLO';if(!a.disp){a.hasApk=false;a.web=''}}));pintar();ficha()}
let entro=false;
const cerrar=()=>{if(entro)history.back();else{history.replaceState(null,'',location.pathname);ficha()}};
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const s=t.dataset;
if(s.id)location.hash=s.id;
if('c'in s){F.cat=s.c;pintar();scrollTo(0,0)}
if(s.f){F.f.delete(s.f)||F.f.add(s.f);pintar()}
if('x'in s)cerrar();
if(s.e){elegida=+s.e;document.querySelectorAll('[data-e]').forEach(b=>b.classList.toggle('si',+b.dataset.e<=elegida))}
if(s.votar)votar(s.votar);
if(s.ir){e.preventDefault();s.ir==='contacto'?$('contacto').scrollIntoView():scrollTo(0,0)}
if(s.dl)contar('downloads_'+s.dl)});
for(const d of[$('d'),$('guia')])d.addEventListener('cancel',e=>{e.preventDefault();cerrar()});
$('q').oninput=pintar;onhashchange=()=>{entro=true;ficha()};
try{const v='https://www.gstatic.com/firebasejs/11.0.2/firebase-';const[ap,m,c,x]=await Promise.all([import(v+'app.js'),import(v+'firestore.js'),import('./firebase-config.js'),import(v+'auth.js')]);fs=m;au=x;const app=ap.initializeApp(c.firebaseConfig);db=m.getFirestore(app);auth=x.getAuth(app);
const s=await m.getDoc(m.doc(db,'catalog','main'));if(s.exists())data=unir(JSON.parse(s.data().json));una('site_visits')}catch(e){console.warn(e)}
try{(await fs.getDocs(fs.collection(db,'votos'))).forEach(d=>votos.push(d.data()))}catch(e){console.warn(e)}
preparar();
