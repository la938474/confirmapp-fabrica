const { chromium } = require('playwright');
const OUT = process.argv[2];
const S = 'fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
const F = 'fill="#fff"';
const I = {
 dental: `<path ${S} d="M30 16 C18 16 13 28 15 41 C17 53 23 60 25 72 C27 84 31 88 35 88 C41 88 42 70 50 70 C58 70 59 88 65 88 C69 88 73 84 75 72 C77 60 83 53 85 41 C87 28 82 16 70 16 C62 16 58 21 50 21 C42 21 38 16 30 16 Z"/><path ${S} d="M28 32 C30 27 34 26 38 27"/>`,
 medico: `<path ${S} d="M24 12 h12 M64 12 h12 M30 12 v24 a20 20 0 0 0 40 0 v-24"/><path ${S} d="M50 56 v12 a15 15 0 0 0 30 0 v-8"/><circle cx="80" cy="52" r="8" ${S}/>`,
 psicologia: `<path ${S} d="M26 46 v-12 a8 8 0 0 1 8-8 h32 a8 8 0 0 1 8 8 v12"/><path ${S} d="M16 54 a8 8 0 0 1 16 0 v6 h36 v-6 a8 8 0 0 1 16 0 v20 H16 Z"/><path ${S} d="M24 74 v8 M76 74 v8"/>`,
 nutricion: `<path ${S} d="M50 34 C40 26 18 28 18 52 C18 74 34 89 44 87 C48 86 52 86 56 87 C66 89 82 74 82 52 C82 28 60 26 50 34 Z"/><path ${S} d="M50 34 C50 26 52 20 56 15"/><path ${S} d="M55 24 C61 14 73 13 76 17 C72 25 61 28 55 24 Z"/>`,
 salon: `<path ${S} d="M50 22 a19 19 0 1 1 0 38 H20 a5 5 0 0 1 -5 -5 V27 a5 5 0 0 1 5 -5 Z"/><circle cx="68" cy="41" r="6" ${S}/><path ${S} d="M52 60 L46 88 H60 L66 60"/><path ${S} d="M4 33 h4 M2 41 h6 M4 49 h4"/>`,
 unas: `<rect x="40" y="10" width="20" height="26" rx="3" ${S}/><path ${S} d="M28 46 a8 8 0 0 1 8 -8 h28 a8 8 0 0 1 8 8 v34 a8 8 0 0 1 -8 8 h-28 a8 8 0 0 1 -8 -8 Z"/><path ${S} d="M38 54 v18"/>`,
 barberia: `<circle cx="50" cy="9" r="5" ${S}/><path ${S} d="M32 20 h36 M32 80 h36 M42 89 h16"/><rect x="37" y="20" width="26" height="60" ${S}/><path ${S} d="M37 36 L63 24 M37 52 L63 40 M37 68 L63 56 M37 80 L63 72"/>`,
 spa: `<path ${S} d="M50 80 C38 70 34 52 50 28 C66 52 62 70 50 80 Z"/><path ${S} d="M50 80 C34 80 20 70 15 50 C30 50 42 60 50 80"/><path ${S} d="M50 80 C66 80 80 70 85 50 C70 50 58 60 50 80"/><path ${S} d="M24 90 h52"/>`,
 tatuaje: `<path ${S} d="M50 12 L76 46 L59 86 H41 L24 46 Z"/><path ${S} d="M50 12 V54"/><circle cx="50" cy="60" r="6" ${S}/><path ${S} d="M41 76 h18"/>`,
 canina: `<ellipse cx="46" cy="68" rx="18" ry="15" ${F}/><circle cx="24" cy="48" r="8" ${F}/><circle cx="38" cy="34" r="8" ${F}/><circle cx="54" cy="34" r="8" ${F}/><circle cx="68" cy="48" r="8" ${F}/><circle cx="80" cy="20" r="6" ${S} stroke-width="4"/><circle cx="90" cy="34" r="3.5" ${S} stroke-width="3.5"/><circle cx="70" cy="9" r="3.5" ${S} stroke-width="3.5"/>`,
 veterinaria: `<ellipse cx="44" cy="70" rx="18" ry="15" ${F}/><circle cx="22" cy="50" r="8" ${F}/><circle cx="36" cy="36" r="8" ${F}/><circle cx="52" cy="36" r="8" ${F}/><circle cx="66" cy="50" r="8" ${F}/><path ${S} stroke-width="6" d="M80 10 v22 M69 21 h22"/>`,
 entrenador: `<path ${S} d="M24 50 h52"/><path ${S} stroke-width="9" d="M14 38 v24 M24 28 v44 M76 28 v44 M86 38 v24"/>`,
 tutor: `<path ${S} d="M50 28 C40 22 26 22 13 26 V78 C26 74 40 74 50 80 C60 74 74 74 87 78 V26 C74 22 60 22 50 28 Z M50 28 V80"/>`,
 consultor: `<rect x="14" y="34" width="72" height="48" rx="7" ${S}/><path ${S} d="M37 34 v-8 a5 5 0 0 1 5-5 h16 a5 5 0 0 1 5 5 v8 M14 54 h72"/><rect x="45" y="49" width="10" height="10" rx="2" ${F}/>`,
 bodas: `<circle cx="39" cy="62" r="19" ${S}/><circle cx="61" cy="62" r="19" ${S}/><path ${S} d="M61 40 L52 30 L56 22 H66 L70 30 Z M52 30 h18"/>`,
 todo: `<rect x="16" y="22" width="68" height="62" rx="9" ${S}/><path ${S} d="M16 40 h68 M34 14 v14 M66 14 v14"/><path ${S} stroke-width="7" d="M36 62 l10 10 l20 -20"/>`,
};
// nombre, icono, color claro, color oscuro
const L = [
 ['01-dental','dental','#20c997','#063b30'], ['02-medicos','medico','#4dabf7','#0b2540'],
 ['03-psicologia','psicologia','#9775fa','#1c1238'], ['04-nutricion','nutricion','#94d82d','#16260a'],
 ['05-estilistas','salon','#f06595','#3b0d2a'], ['06-unas','unas','#faa2c1','#5a1336'],
 ['07-barberia','barberia','#ff6b6b','#0d1424'], ['08-spa','spa','#3bc9db','#082a30'],
 ['09-tatuajes','tatuaje','#adb5bd','#0e0f12'], ['10-estetica-canina','canina','#ffa94d','#2e1405'],
 ['11-veterinaria','veterinaria','#51cf66','#0b2614'], ['12-entrenadores','entrenador','#ff8787','#2e0b0b'],
 ['13-tutores','tutor','#ffd43b','#2b1d03'], ['14-consultores','consultor','#748ffc','#121a40'],
 ['15-bodas','bodas','#e9c46a','#3a2708'], ['16-todo-en-uno','todo','#38d9a9','#04423a'],
];
const NOM={'01-dental':'Dental','02-medicos':'Médicos','03-psicologia':'Psicología','04-nutricion':'Nutrición','05-estilistas':'Estilistas','06-unas':'Uñas','07-barberia':'Barbería','08-spa':'Spa','09-tatuajes':'Tatuajes','10-estetica-canina':'Estética canina','11-veterinaria':'Veterinaria','12-entrenadores':'Entrenadores','13-tutores':'Tutores','14-consultores':'Consultores','15-bodas':'Bodas','16-todo-en-uno':'Todo en uno'};
const html = (k,a,b) => `<html><body style="margin:0"><div style="width:1080px;height:1920px;position:relative;overflow:hidden;
background:radial-gradient(circle at 50% 46%, ${a} 0%, ${b} 62%, ${b} 100%);">
<div style="position:absolute;left:150px;top:570px;width:780px;height:780px;border-radius:50%;background:rgba(255,255,255,.10)"></div>
<svg viewBox="0 0 100 100" style="position:absolute;left:250px;top:670px;width:580px;height:580px;filter:drop-shadow(0 14px 30px rgba(0,0,0,.35))">${I[k]}</svg>
<svg viewBox="0 0 40 40" style="position:absolute;left:780px;top:1170px;width:130px;height:130px;filter:drop-shadow(0 6px 14px rgba(0,0,0,.35))"><circle cx="20" cy="20" r="18" fill="#12b886" stroke="#fff" stroke-width="3"/><path d="M12 20.5 l5.5 5.5 l11 -11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
</div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [n,k,a,c] of L){await p.setContent(html(k,a,c));await p.screenshot({path:`${OUT}/${n}.png`});}
// hoja de muestra: círculos como en el perfil
const cell = ([n,k,a,c]) => `<div style="text-align:center;font:500 22px Inter;color:#fff"><div style="width:150px;height:150px;border-radius:50%;padding:5px;border:2px solid #555;margin:0 auto 10px"><div style="width:150px;height:150px;border-radius:50%;background:url(file://${OUT}/${n}.png) center/cover"></div></div>${NOM[n]}</div>`;
await p.setViewportSize({width:1080,height:900});
require('fs').writeFileSync(OUT+'/../muestra.html',`<body style="margin:0;background:#000;padding:40px"><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:34px 10px">${L.map(cell).join('')}</div></body>`);await p.goto('file://'+OUT+'/../muestra.html');
await p.waitForTimeout(500);await p.screenshot({path:`${OUT}/../muestra.png`,fullPage:true});await b.close();})();
