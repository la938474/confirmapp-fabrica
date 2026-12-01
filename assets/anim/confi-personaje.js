// Personaje "Confi" (C verde de Confirmapp) con su ropa por giro. Lo usan sabias.html (y es el mismo de confi.html).
// Uso: confiCrear(document.body, 'medico');  luego en cada cuadro: confi(t, x, y, escala, brazo, salto, mira)
window.confiCrear=function(cont,traje){
 cont.insertAdjacentHTML('beforeend',`<svg id="confi" viewBox="0 0 240 255" overflow="visible">
 <defs><clipPath id="formaC"><path d="M204.3 49.3 A110 110 0 1 0 204.3 190.7 A37 37 0 0 0 147.6 143.1 A36 36 0 1 1 147.6 96.9 A37 37 0 0 0 204.3 49.3 Z"/></clipPath><linearGradient id="cg" gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="230"><stop offset="0" stop-color="#5ff0c3"/><stop offset="1" stop-color="#0e9474"/></linearGradient></defs>
 <ellipse id="sombra" cx="120" cy="250" rx="70" ry="10" fill="#0b3d2e" opacity=".18"/>
 <g id="cuerpo">
  <rect x="78" y="212" width="30" height="34" rx="14" fill="#0b6b50"/><rect x="128" y="212" width="30" height="34" rx="14" fill="#0b6b50"/>
  <g id="bi"><path d="M16 128 q-30 6 -34 34" stroke="#0e9474" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="-18" cy="164" r="13" fill="#5ff0c3" stroke="#0e9474" stroke-width="4"/><g id="manoi"></g></g>
  <g id="bd"><path d="M196 64 q30 -6 36 -34" stroke="#0e9474" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="232" cy="28" r="13" fill="#5ff0c3" stroke="#0e9474" stroke-width="4"/><g id="manod"></g></g>
  <path d="M175.9 73.1 A73 73 0 1 0 175.9 166.9" stroke="#0b6b50" stroke-width="86" fill="none" stroke-linecap="round"/>
  <path d="M175.9 73.1 A73 73 0 1 0 175.9 166.9" stroke="url(#cg)" stroke-width="74" fill="none" stroke-linecap="round"/>
  <path d="M150 40 A80 80 0 0 0 62 58" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".4"/>
  <g id="traje" clip-path="url(#formaC)"></g>
  <g id="ojos"><ellipse cx="34" cy="108" rx="14" ry="18" fill="#fff"/><ellipse cx="66" cy="108" rx="14" ry="18" fill="#fff"/>
   <circle id="pi" cx="37" cy="111" r="8" fill="#14262e"/><circle id="pd" cx="69" cy="111" r="8" fill="#14262e"/>
   <circle cx="40" cy="106" r="3" fill="#fff"/><circle cx="72" cy="106" r="3" fill="#fff"/></g>
  <ellipse cx="24" cy="137" rx="9" ry="5.5" fill="#ff8fab" opacity=".6"/><ellipse cx="78" cy="137" rx="9" ry="5.5" fill="#ff8fab" opacity=".6"/>
  <path id="boca" d="M38 136 q13 17 26 0 q-13 6 -26 0z" fill="#14262e"/><path d="M45 143 q6 4 12 0 q-6 -2 -12 0z" fill="#ff6b8b"/>
  <g id="encima"></g>
  <circle cx="180" cy="170" r="25" fill="#fff" stroke="#0b6b50" stroke-width="5"/><path d="M167 170l8 8 17-17" stroke="#12b886" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 </g>
</svg>
<svg id="perro" viewBox="0 0 160 140" overflow="visible" style="position:absolute;left:0;top:0;width:160px;height:140px;z-index:7;display:none">
 <ellipse cx="80" cy="134" rx="50" ry="7" fill="#0b3d2e" opacity=".18"/>
 <path id="cola" d="M120 88 q26 -14 20 -40" stroke="#b07a46" stroke-width="12" fill="none" stroke-linecap="round"/>
 <ellipse cx="88" cy="98" rx="42" ry="30" fill="#d9a066"/><rect x="58" y="110" width="14" height="24" rx="7" fill="#c48b52"/><rect x="102" y="110" width="14" height="24" rx="7" fill="#c48b52"/>
 <g id="cabezap"><circle cx="48" cy="62" r="34" fill="#e3b07a"/><ellipse cx="22" cy="54" rx="12" ry="24" fill="#8a5a2b" transform="rotate(20 22 54)"/><ellipse cx="74" cy="50" rx="12" ry="24" fill="#8a5a2b" transform="rotate(-25 74 50)"/>
 <circle cx="38" cy="60" r="5" fill="#14262e"/><circle cx="60" cy="60" r="5" fill="#14262e"/><ellipse cx="49" cy="76" rx="9" ry="6" fill="#14262e"/><path d="M44 84 q5 8 10 0" fill="#ff6b8b"/></g>
 <rect x="30" y="88" width="40" height="8" rx="4" fill="#e03131"/><circle cx="50" cy="100" r="6" fill="#fcc419"/>
</svg>`);
 const $=id=>document.getElementById(id);
 const STETO='<path d="M36 150 q24 70 54 0" stroke="#343a40" stroke-width="5" fill="none"/><circle cx="63" cy="190" r="9" fill="#adb5bd" stroke="#343a40" stroke-width="4"/>';
const BATA=(c,l='#dee2e6')=>`<rect x="-10" y="150" width="260" height="110" fill="${c}"/><path d="M30 150 l22 40 l22 -40" stroke="${l}" stroke-width="5" fill="none"/>`;
const T={
 medico:{traje:BATA('#fff','#ced4da')+STETO+'<rect x="18" y="185" width="22" height="18" rx="3" fill="none" stroke="#ced4da" stroke-width="3"/><rect x="24" y="176" width="4" height="16" fill="#1c7ed6"/>'},
 dental:{traje:BATA('#74c0fc','#fff')+'<path d="M30 150 l22 30 l22 -30" fill="#fff" opacity=".6"/>',manoi:'<path d="M-34 140 q-2 -14 8 -14 q8 4 16 0 q10 0 8 14 q-2 12 -6 24 q-3 4 -5 -6 q-2 -6 -5 0 q-2 10 -5 6 q-4 -12 -11 -24z" fill="#fff" stroke="#adb5bd" stroke-width="2.5"/>'},
 especialista_dental:{traje:BATA('#63e6be','#fff'),manoi:'<path d="M-34 140 q-2 -14 8 -14 q8 4 16 0 q10 0 8 14 q-2 12 -6 24 q-3 4 -5 -6 q-2 -6 -5 0 q-2 10 -5 6 q-4 -12 -11 -24z" fill="#fff" stroke="#adb5bd" stroke-width="2.5"/><path d="M-16 118 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#fcc419"/>'},
 barberia:{traje:'<rect x="-10" y="148" width="260" height="110" fill="#1b1b1e"/><path d="M8 150 L2 120 M92 150 L100 132" stroke="#1b1b1e" stroke-width="9"/><rect x="34" y="172" width="44" height="30" rx="4" fill="#2c2c31" stroke="#444" stroke-width="2"/><rect x="40" y="162" width="6" height="22" fill="#adb5bd"/><path d="M52 164 h20 v6 h-20z M54 170 v8 M58 170 v8 M62 170 v8 M66 170 v8 M70 170 v8" stroke="#ced4da" stroke-width="2" fill="#ced4da"/>'},
 salon:{traje:'<rect x="-10" y="150" width="260" height="110" fill="#f783ac"/><path d="M8 150 L2 120 M92 150 L100 132" stroke="#f783ac" stroke-width="8"/><rect x="36" y="174" width="40" height="26" rx="4" fill="#e64980"/>',manoi:'<g transform="translate(-30 130) rotate(-30)"><circle cx="0" cy="0" r="7" fill="none" stroke="#495057" stroke-width="4"/><circle cx="16" cy="0" r="7" fill="none" stroke="#495057" stroke-width="4"/><path d="M4 -5 L30 -40 M12 -5 L-12 -40" stroke="#adb5bd" stroke-width="5" stroke-linecap="round"/></g>'},
 unas:{encima:'<path d="M70 26 q-22 -22 -30 4 q30 8 30 -4 q8 -26 30 -4 q-8 26 -30 4z" fill="#f06595" stroke="#c2255c" stroke-width="3"/><circle cx="70" cy="27" r="6" fill="#c2255c"/>',
  manoi:[0,1,2,3].map(i=>`<ellipse cx="${-18+Math.cos((140+i*30)*Math.PI/180)*22}" cy="${164+Math.sin((140+i*30)*Math.PI/180)*22}" rx="5" ry="11" fill="#e03131" stroke="#fff" stroke-width="1.5" transform="rotate(${50+i*30} ${-18+Math.cos((140+i*30)*Math.PI/180)*22} ${164+Math.sin((140+i*30)*Math.PI/180)*22})"/>`).join(''),
  manod:[0,1,2,3].map(i=>`<ellipse cx="${232+Math.cos((-150+i*30)*Math.PI/180)*22}" cy="${28+Math.sin((-150+i*30)*Math.PI/180)*22}" rx="5" ry="11" fill="#e03131" stroke="#fff" stroke-width="1.5" transform="rotate(${-60+i*30} ${232+Math.cos((-150+i*30)*Math.PI/180)*22} ${28+Math.sin((-150+i*30)*Math.PI/180)*22})"/>`).join('')},
 spa:{traje:'<rect x="-10" y="152" width="260" height="110" fill="#fff"/><rect x="-10" y="178" width="260" height="10" fill="#e9ecef"/><path d="M30 152 l22 26 l22 -26" stroke="#dee2e6" stroke-width="4" fill="none"/>',
  encima:'<path d="M48 40 q22 -44 78 -26 q34 12 18 34 q-20 -14 -48 -8 q-30 6 -48 0z" fill="#fff" stroke="#ced4da" stroke-width="3"/><path d="M70 22 q24 -10 50 0" stroke="#dee2e6" stroke-width="3" fill="none"/><circle cx="148" cy="30" r="9" fill="#8ce99a" stroke="#2f9e44" stroke-width="2"/>'},
 tatuaje:{encima:'<path d="M42 50 q40 -50 110 -30 l4 16 q-60 -14 -108 26z" fill="#212529"/><circle cx="80" cy="34" r="3" fill="#fff"/><circle cx="110" cy="26" r="3" fill="#fff"/><circle cx="136" cy="26" r="3" fill="#fff"/><path d="M152 20 l22 -8 -6 18z" fill="#212529"/>',
  traje:'<path d="M84 196 q4 -8 10 -2 q6 -6 10 2 q-4 8 -10 12 q-6 -4 -10 -12z" fill="#212529" opacity=".75"/><path d="M118 214 l4 -10 4 10 -8 -6 h8z" fill="#212529" opacity=".75"/>',
  manoi:'<g transform="translate(-36 122) rotate(25)"><rect x="0" y="0" width="14" height="40" rx="6" fill="#495057"/><rect x="2" y="-10" width="10" height="12" rx="3" fill="#868e96"/><path d="M7 40 v12" stroke="#adb5bd" stroke-width="3"/></g>'},
 psicologia:{encima:'<circle cx="34" cy="108" r="19" fill="none" stroke="#5f3dc4" stroke-width="5"/><circle cx="66" cy="108" r="19" fill="none" stroke="#5f3dc4" stroke-width="5"/><path d="M53 106 h-6" stroke="#5f3dc4" stroke-width="5"/>',
  manoi:'<g transform="translate(-62 120)"><rect x="0" y="0" width="54" height="66" rx="6" fill="#fff" stroke="#adb5bd" stroke-width="3"/><path d="M8 0 v-6 M18 0 v-6 M28 0 v-6 M38 0 v-6" stroke="#495057" stroke-width="3"/><path id="garabato" d="M8 18 q8 -6 16 0 t16 0 M8 30 q8 -6 16 0 t16 0 M8 42 q8 -6 16 0" stroke="#5f3dc4" stroke-width="2.5" fill="none"/><g id="lapiz"><rect x="34" y="20" width="8" height="40" rx="3" fill="#fcc419" stroke="#e67700" stroke-width="2" transform="rotate(35 38 40)"/><path d="M26 54 l4 8 4 -6z" fill="#495057"/></g></g>'},
 nutricion:{traje:'<rect x="-10" y="176" width="260" height="14" fill="#fcc419"/><path d="M10 176 v6 M30 176 v8 M50 176 v6 M70 176 v8 M90 176 v6 M110 176 v8" stroke="#e67700" stroke-width="2"/>',
  manoi:'<g transform="translate(-36 128)"><circle cx="0" cy="18" r="16" fill="#fa5252"/><circle cx="12" cy="18" r="16" fill="#e03131"/><path d="M6 4 q2 -10 8 -12" stroke="#5c3d1e" stroke-width="3" fill="none"/><ellipse cx="16" cy="-4" rx="8" ry="4" fill="#51cf66" transform="rotate(-25 16 -4)"/></g>'},
 tutor:{encima:'<path d="M30 40 L100 12 L170 40 L100 66z" fill="#1b1b1e"/><rect x="72" y="44" width="56" height="22" rx="4" fill="#1b1b1e"/><path d="M160 38 v30" stroke="#fcc419" stroke-width="4"/><circle cx="160" cy="70" r="6" fill="#fcc419"/>',
  manoi:'<g transform="translate(-50 128) rotate(-12)"><rect x="0" y="0" width="46" height="56" rx="4" fill="#364fc7"/><rect x="6" y="4" width="36" height="48" fill="#fff"/><rect x="0" y="0" width="8" height="56" fill="#2b3a9e"/></g>'},
 entrenador:{encima:'<path d="M20 62 Q100 0 196 56" stroke="#e03131" stroke-width="14" fill="none"/><path d="M20 62 Q100 0 196 56" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="2 10"/>',
  traje:'<path d="M30 150 q22 28 54 0" stroke="#343a40" stroke-width="3" fill="none"/><rect x="50" y="170" width="18" height="10" rx="3" fill="#adb5bd"/>',
  manoi:'<g transform="translate(-50 156)"><rect x="0" y="0" width="56" height="8" rx="4" fill="#495057"/><rect x="-6" y="-12" width="12" height="32" rx="4" fill="#212529"/><rect x="50" y="-12" width="12" height="32" rx="4" fill="#212529"/></g>'},
 consultor:{traje:'<path d="M28 150 l24 12 l24 -12 v8 l-24 14 l-24 -14z" fill="#fff"/><path d="M46 162 h12 l-2 8 h-8z" fill="#c92a2a"/><path d="M48 170 h8 l6 42 l-10 12 l-10 -12z" fill="#c92a2a"/>',
  encima:'<rect x="16" y="96" width="36" height="24" rx="6" fill="none" stroke="#212529" stroke-width="5"/><rect x="50" y="96" width="36" height="24" rx="6" fill="none" stroke="#212529" stroke-width="5"/>',
  manoi:'<g transform="translate(-48 160)"><rect x="0" y="0" width="52" height="38" rx="5" fill="#8a5a2b"/><path d="M16 0 v-8 h20 v8" stroke="#5c3d1e" stroke-width="4" fill="none"/><rect x="0" y="14" width="52" height="4" fill="#5c3d1e"/></g>'},
 canina:{traje:'<rect x="-10" y="150" width="260" height="110" fill="#4dabf7"/><path d="M8 150 L2 120 M92 150 L100 132" stroke="#4dabf7" stroke-width="8"/><path d="M48 178 q4 -6 8 0 q4 -6 8 0 q0 8 -8 12 q-8 -4 -8 -12z" fill="#fff"/>',perro:true},
 veterinaria:{traje:BATA('#8ce99a','#fff')+STETO,perro:true},
};
 window.TR=T[traje||'']||{};
 $('traje').innerHTML=TR.traje||'';$('encima').innerHTML=TR.encima||'';$('manoi').innerHTML=TR.manoi||'';$('manod').innerHTML=TR.manod||'';
 if(TR.perro) $('perro').style.display='block';
};
window.confi=function(t,x,y,s,brazo,salto=1,mira=0){const $=id=>document.getElementById(id);
  const b=Math.abs(Math.sin(t*5.2))*22*salto, sq=1+.05*Math.sin(t*10.4)*salto;
  $('confi').style.transform=`translate(${x-120}px,${y-250-b}px) scale(${s*sq},${s/sq})`;
  $('sombra').setAttribute('rx',70-b*.8);
  const bd=brazo=='saluda'?-25+35*Math.sin(t*9):brazo=='apunta'?40:brazo=='arriba'?-60+10*Math.sin(t*8):10*Math.sin(t*3);
  $('bd').setAttribute('transform',`rotate(${bd} 196 64)`);
  $('bi').setAttribute('transform',`rotate(${brazo=='arriba'?50-10*Math.sin(t*8):8*Math.sin(t*3+1)} 16 128)`);
  if(TR.perro){const px=x>760?x-230*s/1.3:x+170*s/1.3, pb=Math.abs(Math.sin(t*5.2+1.3))*14;
    $('perro').style.transform=`translate(${px-80}px,${y-134-pb}px) scale(${s*.8})`;$('perro').style.transformOrigin='80px 134px';
    $('cola').setAttribute('transform',`rotate(${25*Math.sin(t*14)} 120 88)`);$('cabezap').setAttribute('transform',`rotate(${6*Math.sin(t*3)} 48 90)`);}
  if($('lapiz')) $('lapiz').setAttribute('transform',`translate(${8*Math.sin(t*14)} ${4*Math.cos(t*9)})`);
  const parp=(t%3.2)>3.05?.12:1; $('ojos').setAttribute('transform',`translate(0 ${108*(1-parp)}) scale(1 ${parp})`);
  $('pi').setAttribute('cx',37+mira*4);$('pd').setAttribute('cx',69+mira*4);
}
