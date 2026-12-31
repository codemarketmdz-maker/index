import {BASE,esc,unir} from './catalogo.js';
import {firebaseConfig} from './firebase-config.js';
const v='https://www.gstatic.com/firebasejs/11.0.2/firebase-';
const {initializeApp}=await import(v+'app.js'),A=await import(v+'auth.js'),S=await import(v+'firestore.js');
const app=initializeApp(firebaseConfig),auth=A.getAuth(app),db=S.getFirestore(app),$=i=>document.getElementById(i);
let data=structuredClone(BASE),i=0,dias=[],total={};
const CAMPOS=[['name','Nombre'],['lema','Frase llamativa'],['desc','Descripción','area'],['emo','Emoji (se usa si no hay logo)'],['feats','Características (una por línea)','area'],['cat','Categoría','cat'],['logo','Logo (ruta o enlace https)'],['apk','APK (ruta o enlace https)'],['web','Enlace web (https)'],['precio','Precio (vacío si no se informa)'],['licencia','Condiciones de licencia','area'],['licPaga','Requiere licencia paga','check'],['estado','Estado','est'],['visible','Publicada','check'],['shots','Capturas (una ruta por línea; vacío = detectar 01 a 08)','area'],['nov.on','Novedad activa','check'],['nov.tipo','Tipo de novedad','tipo'],['nov.desde','Publicar desde','date'],['nov.hasta','Finaliza (ese día ya no se ve)','date'],['nov.txt','Texto promocional','area'],['promoNov','Imagen de la novedad'],['nov.dest','Mostrar la novedad también en destacadas','check'],['dest.on','Destacada','check'],['dest.orden','Orden en destacadas','number'],['dest.img','Imagen promocional de destacada']];
const TAGS=['GRATIS','PREMIUM','DE PAGO','NUEVA','ACTUALIZADA'];
const get=(o,p)=>p.split('.').reduce((x,k)=>x?.[k],o);
function set(o,p,val){const k=p.split('.'),u=k.pop();k.reduce((x,y)=>x[y],o)[u]=val}
const opts=(l,s)=>l.map(x=>`<option value="${esc(x)}" ${x==s?'selected':''}>${esc(x||'Automático')}</option>`).join('');
function form(){const a=data.apps[i];$('sel').innerHTML=data.apps.map((x,n)=>`<option value="${n}" ${n==i?'selected':''}>${esc(x.name)}</option>`).join('');
$('form').innerHTML=`<p><small>Archivos en GitHub: img/${a.id}.png, apk/${a.id}.apk, capturas/${a.id}/01.jpg</small></p>`+CAMPOS.map(([p,l,t])=>{let x=get(a,p)??'';if(p=='shots'&&Array.isArray(x))x=x.join('\n');const at=`data-p="${p}"`;
return `<label>${l}${t=='area'?`<textarea ${at} rows="3">${esc(x)}</textarea>`:t=='check'?` <input type="checkbox" ${at} ${x?'checked':''}>`:t=='cat'?`<select ${at}>${opts(data.cats,x)}</select>`:t=='est'?`<select ${at}>${opts(['','PRÓXIMAMENTE','EN DESARROLLO'],x)}</select>`:t=='tipo'?`<select ${at}>${opts(['NUEVA','ACTUALIZADA'],x)}</select>`:`<input ${at} type="${t||'text'}" value="${esc(x)}">`}</label>`}).join('')
+'<label>Subir logo desde este equipo<input type="file" id="sube" accept="image/*"></label><p>Plataformas: '+['Android','Web'].map(x=>`<input type="checkbox" data-l="plat" value="${x}" ${a.plat.includes(x)?'checked':''}> ${x} `).join('')+'</p><p>Etiquetas: '+TAGS.map(x=>`<input type="checkbox" data-l="tags" value="${x}" ${a.tags.includes(x)?'checked':''}> ${x} `).join('')+'<br><small>DISPONIBLE y PRÓXIMAMENTE salen del estado y de los archivos.</small></p>'}
$('form').onchange=e=>{const t=e.target,a=data.apps[i],{p,l}=t.dataset;if(!p&&!l)return;if(l){a[l]=a[l].filter(x=>x!=t.value);if(t.checked)a[l].push(t.value)}else set(a,p,t.type=='checkbox'?t.checked:t.type=='number'?+t.value:p=='shots'?t.value.split('\n').map(x=>x.trim()).filter(Boolean):t.value)};
$('sel').onchange=e=>{i=+e.target.value;form()};
$('cats').onchange=e=>{data.cats=e.target.value.split('\n').map(x=>x.trim()).filter(Boolean);form()};
$('new').onclick=()=>{const id=prompt('Identificador (solo minúsculas y números)');if(!/^[a-z0-9]+$/.test(id||'')||data.apps.some(x=>x.id==id))return $('msg').textContent='Identificador inválido o repetido.';
data.apps.push({...structuredClone(BASE.apps[11]),id,k:id,name:id,desc:'',feats:'',cat:data.cats[0],logo:`img/${id}.png`,apk:`apk/${id}.apk`});i=data.apps.length-1;form()};
$('save').onclick=()=>S.setDoc(S.doc(db,'catalog','main'),{json:JSON.stringify(data)}).then(()=>$('msg').textContent='Catálogo guardado.').catch(e=>$('msg').textContent=e.code==='permission-denied'?'No se guardó: publicá firestore.rules en Firebase > Firestore > Reglas.':'No se guardó: '+e.message);
function stats(){const n=+$('per').value,d=new Date();d.setDate(d.getDate()-n+1);const min=d.toLocaleDateString('sv');let s=total;
if(n){s={};for(const x of dias)if(x.f>=min)for(const k in x.d)s[k]=(s[k]||0)+x.d[k]}
const r=data.apps.map(a=>({n:a.name,v:s['app_visits_'+a.k]||0,d:s['downloads_'+a.k]||0}));
const top=k=>[...r].sort((a,b)=>b[k]-a[k]).filter(x=>x[k]).slice(0,3).map(x=>esc(x.n)+' ('+x[k]+')').join(', ')||'sin datos';
$('st').innerHTML=`<p>Visitas al sitio: <b>${s.site_visits||0}</b><br>Más visitadas: ${top('v')}<br>Más descargadas: ${top('d')}</p><table><tr><th>App<th>Visitas<th>Descargas</tr>${r.map(x=>`<tr><td>${esc(x.n)}<td>${x.v}<td>${x.d}`).join('')}</table>`}
$('per').onchange=stats;
const ERRORES={'auth/invalid-credential':'Correo o contraseña incorrectos.','auth/too-many-requests':'Demasiados intentos. Esperá unos minutos.','auth/operation-not-allowed':'En Firebase falta habilitar Correo/Contraseña (Authentication > Sign-in method).','auth/network-request-failed':'Sin conexión con Firebase.'};
const decir=t=>$('msg').textContent=t;
$('login').onsubmit=e=>{e.preventDefault();decir('Ingresando…');A.signInWithEmailAndPassword(auth,$('em').value.trim(),$('pw').value).catch(x=>decir(ERRORES[x.code]||'No se pudo ingresar: '+(x.code||x.message)))};
$('olv').onclick=()=>{const c=$('em').value.trim();if(!c)return decir('Escribí tu correo y volvé a tocar.');A.sendPasswordResetEmail(auth,c).then(()=>decir('Si la cuenta existe, te llega un correo. Revisá Spam.')).catch(x=>decir(ERRORES[x.code]||x.code))};
$('del').onclick=()=>{const a=data.apps[i];if(!confirm('¿Eliminar "'+a.name+'"? Se aplica al tocar Guardar cambios.'))return;data.apps.splice(i,1);i=0;form()};
// El logo se achica y se guarda dentro del catálogo: no hace falta subirlo a GitHub.
$('form').addEventListener('change',e=>{if(e.target.id!='sube'||!e.target.files[0])return;const im=new Image(),u=URL.createObjectURL(e.target.files[0]);
im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=192;const l=Math.min(im.width,im.height);c.getContext('2d').drawImage(im,(im.width-l)/2,(im.height-l)/2,l,l,0,0,192,192);data.apps[i].logo=c.toDataURL('image/png');URL.revokeObjectURL(u);form();decir('Logo cargado. Tocá Guardar cambios.')};im.src=u});
$('out').onclick=()=>A.signOut(auth);
async function opiniones(){const l=[];(await S.getDocs(S.collection(db,'votos'))).forEach(x=>l.push({id:x.id,...x.data()}));l.sort((a,b)=>b.ts-a.ts);
$('ops').innerHTML=l.length?l.map(v=>`<p><b>${esc(v.app)}</b> · ${v.stars}★ · ${esc(v.name)}<br>${esc(v.text)} <button data-v="${esc(v.id)}">Borrar</button></p>`).join(''):'<p>Todavía no hay opiniones.</p>'}
$('ops').onclick=async e=>{const id=e.target.dataset.v;if(!id||!confirm('¿Borrar esta opinión?'))return;await S.deleteDoc(S.doc(db,'votos',id));opiniones()};
A.onAuthStateChanged(auth,async u=>{const ok=u?.uid=='V2NAqVGOxHfYqjNb2zEcI5CQ6n32';$('panel').hidden=!ok;$('login').hidden=ok;if(u&&!ok){if(u.providerData?.some(p=>p.providerId==='google.com'))return;$('msg').textContent='Esta cuenta no es la administradora. Su código (UID) es: '+u.uid;return A.signOut(auth)}if(!ok)return;$('msg').textContent='';
try{const c=await S.getDoc(S.doc(db,'catalog','main'));if(c.exists())data=unir(JSON.parse(c.data().json));const q=await S.getDocs(S.collection(db,'stats'));q.forEach(x=>x.id=='totals'?total=x.data():dias.push({f:x.id.slice(4),d:x.data()}));$('cats').value=data.cats.join('\n');form();stats();await opiniones()}catch(e){$('msg').textContent='No se pudo leer Firebase. Publicá las reglas nuevas. '+e.message}});
window.listo=true;
