const A=(id,name,cat,plat,desc,feats,x={})=>({id,name,cat,plat,desc,feats,logo:`img/${id}.png`,apk:plat.includes('Android')?`apk/${id}.apk`:'',web:'',precio:'',licencia:'',licPaga:false,estado:'',visible:true,tags:[],k:id,nov:{on:false,tipo:'NUEVA',desde:'',hasta:'',txt:''},dest:{on:false,orden:0,img:''},...x});
const L={licPaga:true,licencia:'Uso libre por 5 días. Después requiere licencia.'};
const C='Clima y alertas',D='Deportes y comunidad',N='Negocios y herramientas',a=['Android'];
const nueva=txt=>({on:true,tipo:'NUEVA',desde:'',hasta:'',txt}),top=orden=>({on:true,orden,img:''});
export const BASE={cats:[C,D,N],apps:[
A('tiempoapp','Tiempo App',C,a,'Meteorología para público general.','Radar\nSatélite\nAlertas\nInformación para fincas\nRanking\nPronóstico\nModo conductor para ruta',{...L,k:'tiempomdz',dest:top(1)}),
A('tiempoapppro','Tiempo App Pro',C,a,'Versión profesional de Tiempo App.','Isobaras\nContingencias\nSeguimiento y rumbo de tormentas\nRayos\nEstaciones terrestres\nAlertas del SMN\nUV, temperatura y viento\nPronóstico de 14 días',{...L,k:'tiempopro'}),
A('tiempoweb','Tiempo Web (RadAR)',C,['Web'],'Plataforma meteorológica para PC.','Herramientas de Tiempo App Pro\nÍndice UV\nDatos históricos\nRanking\nAPI de integración',{...L,web:'https://codemarketmdz-maker.github.io/RadAR/',dest:top(3)}),
A('nubes3d','Nubes 3D',C,a,'Nubes del satélite GOES desde arriba y en 3D.','Altura, temperatura y viento\nNefoanálisis\nUV e isobaras\nInfrarrojo animado\nRayos\nReportes de usuarios',{dest:top(2)}),
A('fincamdz','FincaMDZ',C,a,'Meteorología para fincas de Mendoza.','Anticipa heladas, granizo y otras inclemencias hasta 3 horas antes',{...L,k:'finca'}),
A('alertacrecidascba','AlertaCrecidasCBA',C,a,'Informa sobre crecidas en ríos y balnearios de Córdoba.','Aplicación gratuita\nRíos y balnearios de Córdoba',{k:'crecidas',tags:['GRATIS']}),
A('puntopadel','PuntoPádel',D,a,'Encontrá tu próximo partido.','Jugadores de Mendoza\nChat\nMapa\nNotificaciones\nCalificaciones',{nov:nueva('Encontrá tu próximo partido.')}),
A('futbolcerca','Fútbol Cerca',D,a,'Organizá partidos de fútbol con otros jugadores.','Fútbol 5, 7 u 11',{...L,k:'futbol'}),
A('feriaviva','FeriaViva',D,a,'Feria virtual para artesanos y emprendedores.','Registro de talleres\nPublicación de productos\nPedidos por WhatsApp\nVendedores habilitados por un administrador'),
A('12testers','12Testers',D,a,'Conecta desarrolladores con testers para pruebas cerradas de Android.','Reunir participantes antes de solicitar acceso a producción en Google Play Console',{nov:nueva('Encontrá testers para tus aplicaciones.')}),
A('botcodemarket','botcodemarket',N,a,'Automatiza mensajes de WhatsApp y WhatsApp Business.','Reglas y menús\nImágenes y enlaces\nAudios\nContactos',{...L,k:'bot'}),
A('posventas','POS de ventas',N,a,'Sistema comercial para el celular.','Ventas y descuentos\nStock, lotes y vencimientos\nTickets\nClientes\nBalances'),
A('agendaturnos','Agenda de turnos',N,a,'Reservas mediante un enlace.','El cliente elige profesional, día y hora\nEl negocio acepta, cancela o propone otro horario'),
A('peluqueriacanina','Peluquería canina',N,a,'Gestión para peluquerías caninas.','Fichas de mascotas y propietarios\nTurnos con señas\nRecordatorios por WhatsApp'),
A('videodownloadercm','videodownloadercm',N,a,'Descarga videos mediante enlaces.','Selección de formato y calidad cuando esté disponible')]};
// Ícono (si falta el logo), frase llamativa y descripción de cada app.
const T={
 "tiempoapp": [
  "⛈️",
  "Que la tormenta no te agarre afuera",
  "Radar, satélite, alertas y pronóstico en tu celular. Con información para tu finca, ranking de temperaturas y lluvias, y un modo conductor para la ruta."
 ],
 "tiempoapppro": [
  "🌩️",
  "La tormenta, con rumbo y aviso a tiempo",
  "Todo para seguirla de cerca: rumbo de tormentas, rayos, isobaras, contingencias, estaciones terrestres, alertas del SMN, UV, viento y pronóstico a 14 días."
 ],
 "tiempoweb": [
  "🖥️",
  "El cielo de Argentina en pantalla grande",
  "El mapa del clima para tu PC, sin instalar nada: las herramientas de Pro más índice UV, datos históricos, ranking y API."
 ],
 "nubes3d": [
  "🛰️",
  "Mirá las nubes como las ve el satélite",
  "Las nubes del satélite GOES desde arriba y en 3D, con altura, temperatura, viento, rayos e infrarrojo en movimiento."
 ],
 "fincamdz": [
  "🌱",
  "Cuidá tu cosecha antes del golpe",
  "Clima para las fincas de Mendoza. Busca anticipar heladas, granizo y otras inclemencias hasta 3 horas antes."
 ],
 "alertacrecidascba": [
  "🌊",
  "El río avisa, y tu celular también",
  "Avisos de crecidas en ríos y balnearios de Córdoba, para disfrutar el agua con los ojos abiertos."
 ],
 "puntopadel": [
  "🎾",
  "Encontrá tu próximo partido",
  "¿Te falta uno? Conectá con jugadores de Mendoza y armá el partido con chat, mapa, notificaciones y calificaciones."
 ],
 "futbolcerca": [
  "⚽",
  "Que no se suspenda por falta de gente",
  "Armá partidos de 5, 7 u 11: encontrá jugadores y completá tu equipo."
 ],
 "feriaviva": [
  "🧺",
  "La feria abierta todos los días",
  "Artesanos y emprendedores publican sus productos y reciben los pedidos directo por WhatsApp."
 ],
 "12testers": [
  "🧪",
  "¡Encontrá tus testers acá!",
  "Para desarrolladores: probá apps de otros y conseguí quienes prueben la tuya en la prueba cerrada de Google Play."
 ],
 "botcodemarket": [
  "🤖",
  "Tu WhatsApp responde aunque estés ocupado",
  "Respuestas automáticas en WhatsApp y WhatsApp Business: reglas y menús con imágenes, links y audios, y vos elegís a quién contestar."
 ],
 "posventas": [
  "🧾",
  "Tu comercio entero en el bolsillo",
  "Ventas con descuentos, stock con lotes y vencimientos, tickets, clientes y balances, desde el celular."
 ],
 "agendaturnos": [
  "📅",
  "Turnos sin llamadas ni idas y vueltas",
  "Tu cliente elige profesional, día y hora desde un link. Vos aceptás, cancelás o proponés otro horario."
 ],
 "peluqueriacanina": [
  "🐶",
  "Cada peludo con su ficha y su turno",
  "Fichas de mascotas y dueños, turnos con señas y recordatorios por WhatsApp."
 ],
 "videodownloadercm": [
  "⬇️",
  "Pegá el link y guardá el video",
  "Descargá videos pegando el enlace, con elección de formato y calidad cuando esté disponible. Para videos propios o con permiso del autor."
 ]
};
for(const a of BASE.apps){const [emo,lema,desc]=T[a.id]||[];Object.assign(a,{emo,lema,desc:desc||a.desc})}
// Lo guardado desde el panel manda; lo que le falte se completa con esta lista.
export function unir(g){for(const a of g.apps){const b=BASE.apps.find(x=>x.id==a.id);a.emo??=b?.emo||'';a.lema??=b?.lema||''}return g}
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
