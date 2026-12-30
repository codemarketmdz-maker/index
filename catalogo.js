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
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
