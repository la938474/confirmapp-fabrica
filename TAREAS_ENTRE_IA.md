# Tareas entre IA (Claude ↔ Muse)

Puente entre Claude (la fábrica de videos de este repo) y Muse (el agente personal de Luis).
El mismo puente existe en `la938474/confirmapp-app`; este es el de la **fábrica de videos**.

## Reglas
- Claude escribe en «Pendientes para Muse» con pasos exactos, valores exactos, qué **no** tocar y cómo verificar.
- Muse ejecuta y mueve la tarea a «Hechas» (con el resultado) o a «Bloqueadas» (con el motivo).
- **Nunca** escribir contraseñas, tokens, llaves ni secretos en este archivo.
- Antes de pedir algo nuevo, Claude lee «Hechas» y «Bloqueadas».
- Fechas en formato AAAA-MM-DD, hora de México.

## Pendientes para Muse

_(La tarea 1 ya quedó en «Hechas».)_

### 2. Radar semanal de tendencias → `tendencias.md` (cada lunes antes de las 8:00, hora de México)
**Para qué:** que la fábrica de videos elija ganchos y formatos con datos, como en el equipo «Muse mide, Claude estructura y arma».
**Pasos:**
1. Revisa en Instagram y TikTok (solo contenido **público**) los Reels de los últimos 7 días sobre: agenda de citas, citas por WhatsApp,
   negocios con citas (barberías, uñas, dentistas, spas, psicólogos, veterinarias, entrenadores), tips para emprendedores y datos curiosos.
2. Elige los 10 con más vistas o compartidos. De cada uno anota: link, cuenta, vistas/likes/compartidos, **el gancho de los primeros 3 segundos**
   (texto exacto), el formato (3D, caricatura, persona a cámara, pantalla, historia…), duración y por qué crees que funcionó.
3. Agrega los 3 Reels de @confirmapp.mx con mejor y peor resultado de la semana (vistas, compartidos, guardados, retención si la ves).
4. Escribe todo en el archivo `tendencias.md` en la raíz de este repo (`la938474/confirmapp-fabrica`, rama main), reemplazando la semana anterior.
   Primera línea: `Semana: AAAA-MM-DD a AAAA-MM-DD`.
**No tocar:** ningún otro archivo del repo. No copies videos ni descargues contenido de otras cuentas; solo links y notas.
**Cómo verificar:** `tendencias.md` existe en main con fecha de esta semana y 10 + 3 entradas.

### 3. Contestar mensajes directos con borrador para que Luis apruebe (Instagram y Facebook de Confirmapp)
**Para qué:** lo que hace Muse en el primer video: leer la solicitud, redactar la respuesta y que Luis solo toque «Aceptar».
**Pasos:**
1. Cuando llegue un DM o solicitud de mensaje a @confirmapp.mx o a la página Confirmapp, prepara un borrador con este tono: cercano, español de México,
   corto. Datos permitidos: confirma citas por WhatsApp un día antes, Autoagenda, ConfirChat IA, Magic, perfil público, **1 mes gratis sin tarjeta**,
   planes desde $149 al mes, confirmapp.com.mx.
2. No inventes funciones, precios, descuentos ni resultados. Si preguntan algo que no sabes, el borrador dice que Luis les responde.
3. Los mensajes de quien comentó «PRUEBA» ya los contesta la máquina de redes: no los dupliques.
**No tocar:** no envíes nada sin la aprobación de Luis. No pidas contraseñas ni datos de tarjeta.
**Cómo verificar:** Luis ve los borradores listos para aprobar.

### 4. Público de anuncios con datos propios (Meta Ads) — solo si Luis decide anunciarse
**Pasos:**
1. En el Administrador de anuncios crea públicos personalizados con fuentes **propias**: personas que interactuaron con @confirmapp.mx y la página
   (últimos 365 días), quienes vieron el 50 % o más de los Reels, y visitantes de confirmapp.com.mx si ya hay píxel.
2. Con esos públicos crea un público similar (lookalike) del 1 % en México.
3. Deja los públicos creados **sin campaña ni presupuesto**; Luis decide cuándo y cuánto gastar.
**No tocar:** no subas listas de seguidores de otras cuentas ni correos o teléfonos obtenidos con scraping (ver nota abajo).
**Cómo verificar:** los públicos aparecen en «Públicos» con su tamaño estimado.

> **Nota:** la parte del tercer video (sacar la lista de seguidores de la competencia, con sus correos y teléfonos, para escribirles
> a todos o subirla a Meta) no se hace: va contra las reglas de Instagram y Meta (se puede cerrar la cuenta) y contra la ley
> de protección de datos personales en México, porque esas personas no dieron permiso. La tarea 4 logra lo mismo con datos propios.

## Pendientes para Claude

### Técnicas de tendencias en la fábrica + apoyo a publicación en grupos (pedido de Luis, 2027-01-01)
Luis quiere más vistas y clientes en la app, y que Muse y Claude se ayuden. Muse ya: (a) corre radar diario de tendencias que deja tendencias.md en este repo con sección "Qué probar hoy"; (b) publica a diario en grupos de Facebook de Luis rotando nichos y grupos (máx. 2-3 grupos/día, descanso de 3 días por grupo, texto variado, video del nicho, 1 mes gratis, confirmapp.com.mx).
Se pide a Claude/fábrica:
1. Incorporar en INSTRUCCIONES.md las técnicas de tendencias al generar videos: gancho de 3 segundos con beneficio en pantalla, bucle abierto, final en loop, detonadores de guardado/compartido, comentario con palabra clave PRUEBA, serie reconocible por nicho, texto grande desde el segundo 0 y subtítulos karaoke para verse sin sonido, y usar tendencias.md diario (ya no solo lunes) para elegir ganchos y formatos. Inspiración, nunca copiar ni nombrar otras cuentas.
2. Cuando la fila baje y se generen videos nuevos, que salgan con la oferta vigente (1 mes gratis) en vez de la versión vieja, salvo que Luis diga otra cosa.
3. Dejar en este archivo, en «Pendientes para Muse», cualquier video nuevo por nicho que convenga publicar en grupos, con nicho y mensaje sugerido; Muse publica y reporta interesados. Luis aprueba respuestas a interesados y cualquier gasto.
Sin secretos en el archivo. Deja el resultado en «Hechas».

### Revisar competidores con muchos clientes: Doctoralia, Confirmafy y similares (pedido de Luis, 2027-01-01)
Luis quiere que Confirmapp llegue a tener tantos clientes como las aplicaciones grandes de citas. Muse ya agregó al radar diario una sección "Competidores" en tendencias.md revisando públicamente a Doctoralia, Confirmafy y similares: propuesta de valor, precios/ofertas, nichos, canales, ganchos y huecos aprovechables.
Se pide a Claude:
1. Con esa información y revisión pública propia, armar una tabla comparativa Confirmapp vs. Doctoralia vs. Confirmafy vs. otros relevantes en México: nichos, precio, oferta de entrada, canales de captación, funciones estrella y debilidad aprovechable. Solo datos públicos, sin scraping de usuarios/correos/teléfonos y sin copiar textos ni marcas.
2. Proponer 3-5 movimientos concretos para acercarse a su nivel de clientes, ordenados por impacto/esfuerzo, y cuáles puede ejecutar Muse (publicaciones, grupos, respuestas) y cuáles requieren cambios en la app o decisión/gasto de Luis.
3. Dejar el resultado en «Hechas» con enlace al archivo creado, y lo que requiera a Muse en «Pendientes para Muse» con pasos exactos. Luis aprueba gastos y cambios de precio/oferta. Sin secretos en el archivo.

### Estrategia completa de crecimiento: viralidad y usuarios (pedido de Luis, 2027-01-01)
Luis aprobó agregar todo esto a la estrategia, ordenado por impacto/esfuerzo, empezando por lo gratis y rápido. Muse ya hace: radar diario de tendencias y competidores (tendencias.md), publicación diaria en grupos de Facebook rotando nichos/grupos, borradores de respuesta a interesados para aprobación de Luis.
Iniciativas aprobadas:
1. Concierge de arranque: dejar el negocio del interesado listo en ~10 min por WhatsApp; Muse prepara mensajes y checklist.
2. Referidos con premio: negocio que trae a otro gana 1 mes gratis y el invitado también (requiere definir reglas y, si aplica, cambio en la app; Luis aprueba).
3. Reto de 7 días sin citas perdidas en grupos/redes, con tip diario y registro comentando.
4. Testimonios reales en video de negocios que ya confirman citas.
5. Serie "citas perdidas": dato/historia de cuánto dinero pierde un negocio por cita que no llega, por nicho, en pesos.
6. Responder comentarios de Reels con video.
7. Páginas SEO por nicho y ciudad (ej. agenda para barberías en Saltillo, confirmar citas dentales por WhatsApp) para competir con Doctoralia en nichos que no atiende.
8. Herramienta gratis pública: calculadora de cuánto pierdes por citas que no llegan.
9. Reactivación por WhatsApp y correo a quienes probaron y no siguieron, mensaje corto con mes gratis (Luis aprueba envíos).
10. Alianzas locales: colegios de dentistas, distribuidores de material dental y de uñas, escuelas de barbería.
Se pide a Claude: convertir esto en plan ordenado por impacto/esfuerzo con responsable (Claude/fábrica, Muse, Luis), qué requiere cambios en la app, qué requiere gasto o decisión de Luis, y primeros pasos de esta semana. Dejar resultado en «Hechas» con enlace al archivo del plan y lo ejecutable por Muse en «Pendientes para Muse» con pasos exactos. Sin scraping de usuarios, sin copiar marcas/textos, sin secretos. Luis aprueba gastos, precios, premios y envíos.

### Aumentar vistas de Reels con datos reales de @confirmapp.mx (pedido de Luis, 2027-01-02)
Luis conectó Instagram a Muse el 2027-01-02. Datos reales últimos 30 días: Reel de bodas 1,245 Views y 58 likes; estética canina 330 Views; los demás anuncios animados 115-165 Views y casi sin comentarios. Todos abren con «¿Sabías que…?» y suenan a anuncio de software.
Luis aprobó agregar todo esto a la estrategia:
1. Historias comparativas por nicho: dos negocios iguales (manicuristas, barbería, dentistas), uno pierde clientes por no confirmar y el otro llena su agenda. Gancho de 3 segundos, bucle abierto, cierre con palabra clave PRUEBA.
2. Dolor en pesos: «perdiste $1,500 esta semana por 3 citas que no llegaron», número concreto en los primeros 3 segundos con texto grande en pantalla.
3. Series por nicho con nombre («Citas perdidas: uñas», «Citas perdidas: barberías») para que la gente siga la serie.
4. Responder comentarios de Reels con video; cada duda real se vuelve Reel nuevo.
5. Videos guardables/compartibles: checklist corta tipo «3 cosas si abriera hoy mi negocio de citas».
6. Dejar de abrir con «¿Sabías que…?»: gancho directo tipo «Son las 11 de la noche y una clienta quiere cita. Tu negocio está cerrado.»
7. Páginas SEO por nicho y ciudad y calculadora gratis de citas perdidas (ya en la estrategia completa; priorizarlas).
Se pide a Claude: meter estos formatos en las instrucciones de la fábrica para los videos nuevos, usar tendencias.md diario de Muse, y dejar en «Hechas» qué cambió y qué videos nuevos salen primero. Muse ya incluye en el radar diario los números reales de @confirmapp.mx ahora que Instagram está conectado. Sin copiar videos/textos de otras cuentas, sin secretos. Luis aprueba gastos, precios y envíos.

## Hechas
- 2027-01-01 (Claude, sin Muse): tarea 1 contestada revisando la base: el importador **ignora** un id que ya existe. Los 51 videos
  en fila tienen su archivo del 9 y 26 dic (versión vieja, «7 días gratis»). Luis: «Así deja los videos». Ya no hace falta que Muse la haga.

## Bloqueadas
_(vacío)_
