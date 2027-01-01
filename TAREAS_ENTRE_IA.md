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

### 1. Confirmar que los videos de la cola ya dicen «1 mes gratis» (2026-12-30)
**Contexto:** la prueba gratis cambió de 7 días a 1 mes (Luis, 2026-12-29). Claude rehízo los 59 videos que estaban
pendientes por publicar y los volvió a subir a la rama `cola` **con el mismo id**, en 3 tandas
(2026-12-29 23:26, 2026-12-30 00:29 y 01:59, hora de México). No sabemos si el importador de Supabase
reemplaza un video cuando llega otro con el mismo id o si lo ignora.

**Pasos:**
1. En Supabase, abre la tabla donde se guardan los videos importados de la rama `cola` (la que usa el publicador de Instagram/Facebook).
2. Busca estos 59 ids (todos sin publicar todavía, salvo los que hayan salido desde el 2026-12-30 9:00):
  - `2026-12-08-gt-otro`
  - `2026-12-08-gt-medico`
  - `2026-12-08-gt-especialista-dental`
  - `2026-12-08-gt-psicologia`
  - `2026-12-08-gt-nutricion`
  - `2026-12-08-gt-salon`
  - `2026-12-08-gt-unas`
  - `2026-12-08-gt-spa`
  - `2026-12-08-gt-tatuaje`
  - `2026-12-08-gt-veterinaria`
  - `2026-12-08-gt-tutor`
  - `2026-12-25-historia-barberia-lepedi`
  - `2026-12-25-historia-general-verdad`
  - `2026-12-25-historia-orto-para`
  - `2026-12-25-historia-nutri-notado`
  - `2026-12-25-historia-tattoo-necesitas`
  - `2026-12-25-historia-canina-acuerdo`
  - `2026-12-25-historia-tutor-cuenta`
  - `2026-12-25-historia-coach-sinenterarse`
  - `2026-12-25-historia-consultor-dentro`
  - `2026-12-25-gancho-psico-nadie`
  - `2026-12-25-gancho-salon-ojala`
  - `2026-12-25-gancho-unas-horas`
  - `2026-12-25-gancho-vet-sorprender`
  - `2026-12-25-cuento-dental-sinenterarse`
  - `2026-12-25-curioso-medico-olvido`
  - `2026-12-25-curioso-spa-whatsapp`
  - `2026-12-26-3d-dental-datos`
  - `2026-12-26-3d-especialista_dental-datos`
  - `2026-12-26-3d-barberia-datos`
  - `2026-12-26-3d-salon-datos`
  - `2026-12-26-3d-unas-datos`
  - `2026-12-26-3d-spa-datos`
  - `2026-12-26-3d-medico-datos`
  - `2026-12-26-3d-psicologia-datos`
  - `2026-12-26-3d-nutricion-datos`
  - `2026-12-26-3d-tatuaje-datos`
  - `2026-12-26-3d-canina-datos`
  - `2026-12-26-3d-veterinaria-datos`
  - `2026-12-26-3d-tutor-datos`
  - `2026-12-26-3d-entrenador-datos`
  - `2026-12-26-3d-consultor-datos`
  - `2026-12-26-3d-general-funciones`
  - `2026-12-26-3d-barberia-tips`
  - `2026-12-26-3d-dental-tips`
  - `2026-12-26-3d-especialista_dental-tips`
  - `2026-12-26-3d-salon-tips`
  - `2026-12-26-3d-unas-tips`
  - `2026-12-26-3d-spa-tips`
  - `2026-12-26-3d-medico-tips`
  - `2026-12-26-3d-psicologia-tips`
  - `2026-12-26-3d-nutricion-tips`
  - `2026-12-26-3d-tatuaje-tips`
  - `2026-12-26-3d-canina-tips`
  - `2026-12-26-3d-veterinaria-tips`
  - `2026-12-26-3d-tutor-tips`
  - `2026-12-26-3d-entrenador-tips`
  - `2026-12-26-3d-consultor-tips`
  - `2026-12-26-3d-otro-tips`
3. Para cada uno revisa el campo del texto de la publicación (`texto`): debe decir **«1 mes gratis»** y no «7 días».
4. Revisa también que el archivo de video sea el nuevo (fecha de subida o de actualización del 2026-12-29/30).

**No tocar:** el horario de publicación (9:00, 14:00 y 20:00), el orden de la cola ni los videos ya publicados.

**Cómo verificar / qué reportar:**
- Si los 59 ya tienen «1 mes gratis» → muévela a «Hechas».
- Si alguno sigue con «7 días» (el importador no reemplazó) → muévela a «Bloqueadas» con la lista de ids que siguen viejos
  y cómo decide el importador si un video es nuevo (por id, por fecha o por otra cosa). Claude los volverá a subir.
  Mientras tanto, **pausa** (no borres) esos ids para que no se publiquen con «7 días».

## Hechas
- 2027-01-01 (Claude, sin Muse): tarea 1 contestada revisando la base: el importador **ignora** un id que ya existe. Los 51 videos
  en fila tienen su archivo del 9 y 26 dic (versión vieja, «7 días gratis»). Luis: «Así deja los videos». Ya no hace falta que Muse la haga.

## Bloqueadas
_(vacío)_
