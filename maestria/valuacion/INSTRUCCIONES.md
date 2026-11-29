# Desafíos Valuación → versión "tipo Duolingo": instrucciones para Claude Code

## 0. Cómo usar este documento
1. Descomprimí el zip y abrí Claude Code en la carpeta `dv/`.
2. Pegá como primer mensaje: «Leé INSTRUCCIONES.md completo y ejecutá las fases en orden. Después de cada fase corré build, test.js y los tests de Playwright, y mostrame un resumen antes de seguir.»
3. `out.html` es el artefacto publicado hoy (versión 1795820398-a468). Las fuentes son `gens.js`, `app.js` y `shell.html`.

## 1. Qué es el proyecto
Página web de un solo archivo (HTML + CSS + JS, sin dependencias ni build tool) para practicar Valuación de Empresas (UTDT, MFIN). Se publica como artefacto de Claude (slug `cfe1964a-11eb-48ca-bf75-2cdaf68f587e`). Usuario: Matias, español rioplatense; prefiere respuestas directas y técnicamente densas.

### Archivos
- `gens.js`: contenido y lógica pura. Contiene:
  - utilidades: `R, RI, RS, P, f, fi, pct, r2, num, closeTo, shuffle`;
  - generadores paramétricos `G[k].gen()` que devuelven `{ctx, q, steps:[{l,a,h,u}], exp, x}`;
  - `MCB[k]()` (opción múltiple con distractores clasificados, vía `mcNum`);
  - bancos fijos `B, W, E, RQL, TEO, C6, APPLE5, FINAL20, QT, PC2MC`;
  - `buildExam`, `buildFinal`.
- `app.js`: motor y UI. Contiene:
  - `SEASON`, `TH(n)=round(150·n^1.9)`, `ERRN` (taxonomía de errores), `TOPICS`;
  - `award(o)` (XP), `save(rec)`, `logs`, `today()`;
  - misiones `MIS`, logros `ACH`, `LES` (13 lecciones), `rLearn`, `startLesson`, `mkChecks`, `calcFlow`, `mcFlow`, `trainSave`;
  - modos: `rCalc, rBuild, rWords, rFlow, rErr, rRapid, rTeo, rCase, rExam, rFinal, rQuick, rPc2, rProg`;
  - arranque que conecta la base de datos.
- `shell.html`: `<head>`, CSS, cabecera, pestañas, calculadora flotante; termina en `<script>`.
- `build.sh`: `cat gens.js app.js > all.js` y `out.html = shell.html + all.js + </script></body></html>`.
- `test.js`: prueba de estrés en Node (generadores, MCB, exámenes). Debe terminar en `TODO OK`.
- `pw*.py`: recorridos con Playwright (`pip install playwright && playwright install chromium`), a 390 y 1000 px. Se corren desde esta carpeta, después de `./build.sh`. `pwl.py` = lecciones, `pwp.py` = persistencia, `pwf.py` = Final, `pwq.py` = Quick, `pwr.py` = Práctica II.

## 2. Restricciones del entorno de artefactos (no negociables)
- **Un solo archivo HTML.** Sin CDN, sin imports externos, sin build tools.
- **Persistencia = base del artefacto:**
  - `const db = await claude.use("db"); const col = db.collection("game");`
  - Escribir con `col.doc(id).set(rec)`. Leer con `col.onSnapshot(cb, err)`.
  - **El snapshot NO tiene `forEach`.** Su forma es `{docs, size, empty, docChanges()}`. Cada doc tiene `.id`, `.exists`, `.data()`. Usar siempre `(s.docs||[]).forEach(...)`. Esto ya causó un bug real de "no guarda el historial".
  - Capacidades declaradas: `db rules [{path:"game", read:"view", write:"owner"}]` y `sample:{}` (corrector de Claude). Si agregás colecciones nuevas, hay que volver a declarar las capacidades al publicar.
  - Todo debe seguir funcionando si `claude` o la base no existen (modo sin conexión: estado en memoria). Envolver `localStorage` en try/catch y usarlo solo para comodidades.
- **Todo el estado se deriva de `logs`** (registros inmutables, `cid` único). No introducir un segundo estado que pueda desincronizarse. Cada registro: `{cid, kind, topic, title, correct, firstTry, answer, xp, at, conf?, errs?, score?, miss?, cal?, seq?}`.
- El XP total es la suma de los registros de la temporada (`SEASON`). Mantener ese principio.
- Mobile first: 390 px sin scroll horizontal, botones táctiles ≥44 px, calculadora usable con lápiz. Respetar `prefers-reduced-motion`. Estados con color **y** texto.
- Idioma de la UI: español rioplatense. Números con coma decimal (`f()`).
- Publicación: Claude Code no necesita publicar. Entregar `out.html` y el usuario lo sube desde Claude (herramienta de artefactos, mismo slug, `base_version` = versión viva). Si tu sesión tiene la herramienta de artefactos, publicá con `publish_files`.

## 3. Cómo trabajar cada fase
1. Planificá los cambios en 5 líneas y recién después editá.
2. Editá `gens.js`, `app.js` y `shell.html`. Nunca `out.html` directamente.
3. Corré `./build.sh && node test.js` y los `pw*.py` relevantes más `pwp.py` (persistencia). Ninguna fase se da por terminada con tests en rojo.
4. Extendé `test.js` con lo que agregues. Los generadores nuevos deben pasar 1.500 iteraciones sin `NaN`, `Infinity` ni `undefined` en texto.
5. Un commit por fase (git init si no hay repo).

## 4. Fase 1 — Racha diaria y meta diaria (valor alto, esfuerzo bajo)
**Qué falta:** hoy `streak/bestStreak` cuentan aciertos seguidos dentro de la sesión. Duolingo cuenta **días** seguidos con práctica.

**Especificación**
- Día de práctica = día calendario local (`today()`) con al menos un registro real (`real()`: todo menos `mission`, `ach`, `why`) que haya sumado la **meta diaria** de XP.
- Meta diaria elegible: 20 / 40 / 80 XP (por defecto 40). Guardarla como registro `{kind:"cfg", cid:"cfg:goal", answer:"40"}`, con `cid` fijo para poder sobrescribirla, y no contarlo en `real()`.
- Racha en días = cantidad de días consecutivos hasta hoy (o hasta ayer si hoy todavía no cumplió la meta) con meta cumplida. Calcularla siempre desde `logs`.
- **Congelador de racha:** 1 por semana (se "gana" al cumplir 5 de 7 días). Si falta un día aislado y hay congelador disponible, el día cuenta como cubierto. Persistir el uso con un registro `{kind:"freeze", cid:"fz:YYYY-M-D"}`.
- UI: en la cabecera, 🔥 + número de días y un anillo/barra de progreso de la meta de hoy. Al cumplir la meta: toast + confeti + mensaje. Si hoy no cumplió y es tarde (>20 h), un aviso discreto dentro de la página.
- Logros nuevos: racha de 3, 7 y 30 días; "7 días de meta cumplida".
- Misiones diarias: dejarlas como están.

**Aceptación:** con registros simulados en 5 días consecutivos la racha muestra 5; salteando un día con congelador sigue en 5; sin congelador vuelve a 0 o 1. Test unitario de la función `daysStreak(logs, now)` (pura, en `gens.js` o al inicio de `app.js`) con casos de borde: cambio de mes, día sin práctica, múltiples registros por día, huso horario Argentina (UTC−3).

## 5. Fase 2 — Repaso espaciado y "fuerza" por tema (valor alto, esfuerzo medio)
**Qué falta:** el calentamiento diario es aleatorio y no hay noción de olvido.

**Especificación**
- Cada tema de `TOPICS` y cada lección (`LES[i].id`) tiene una **fuerza** 0–100 calculada desde `logs`:
  - base = acierto ponderado de los últimos 10 registros reales del tema (más peso a los recientes);
  - decaimiento = −10 puntos por cada 3 días sin práctica, con piso en 20 si alguna vez hubo ≥80%.
- **Cola de repaso:** cada pregunta fallada (`correct:false`) entra a una cola con fecha de próxima revisión a +1 día; si se acierta, el intervalo pasa a 3, 7 y 14 días; si se vuelve a fallar, vuelve a 1 día. Guardar el estado **derivándolo de `logs`** (clave: `topic+title`). No crear un store aparte.
  - Para repetir una pregunta fallada, usar `answer`/`title` solo como clave; la pregunta se regenera con el generador del tema (números nuevos) o, si es banco fijo, la misma.
- **Calentamiento diario nuevo:** 5 preguntas = hasta 3 de la cola vencida + el resto de los temas con menor fuerza. Mismo `cid` (`"w:"+today()`) y +40 XP.
- Botón nuevo en Aprender: **"Repasar mis errores"** (sesión de 10 preguntas de la cola, +6 XP por acierto).
- Camino de lecciones: cada nodo muestra su fuerza (anillo o barra). Si baja de 50, el nodo muestra "se está oxidando" y la lección sube de prioridad en el calentamiento.
- Progreso: nueva tarjeta "Para repasar hoy: N preguntas" y mapa de fuerza por tema.

**Aceptación:** una pregunta fallada hoy aparece en el calentamiento de mañana (simular con `at` desplazado); tras acertarla, no vuelve hasta +3 días; la fuerza decae sin práctica. Tests unitarios de `dueQueue(logs, now)` y `strengthOf(topic, logs, now)`.

## 6. Fase 3 — Camino unificado con niveles por lección (valor alto, esfuerzo alto)
**Qué falta:** las 13 lecciones no incluyen el contenido nuevo (Bancos y dividendos, Quick Tests, Práctica II, Final 2020) y cada modo vive aparte.

**Especificación**
- Reemplazar la lista plana `LES` por **unidades → lecciones → niveles 1–5**:
  - Unidades: Matemática financiera y flujo de fondos · Costo de capital · Valor terminal y múltiplos · APV y estructura de capital · Moneda y país · Bancos y dividendos.
  - Cada lección conserva su estructura actual (concepto, ejemplo resuelto, 3 guiados, 3 chequeos) como **nivel 1**.
  - Niveles 2–5 son sesiones de 8–10 ejercicios que mezclan: generadores del tema (`G`), MCB, preguntas fijas (`FINAL20`, `QT`, `PC2MC`) y, desde el nivel 3, ejercicios de los exámenes reales (`G` con `pr:true` y `QT[].qs`). Dificultad creciente: menos pistas, tolerancia menor, más pasos.
  - Cada nivel completado da una "corona" (nivel 5 = lección dominada). Estrellas actuales = coronas.
- Desbloqueo: la siguiente lección se abre con ≥1 corona en la anterior; las unidades se abren con ≥3 coronas en la anterior (o con la prueba de nivel, Fase 4).
- Nuevas lecciones a crear (con `intro`, `pts`, `fm`, `trap`, `ex`, igual que las existentes): "Bancos: payout, g = ROE·(1 − payout) y P/BV", "Múltiplos con comparables y deuda neta", "Quick Test: tipos de ejercicio", "Estimación de β con comparables", "Moneda y riesgo país (Damodaran y Godfrey–Espinosa)".
- Mantener las pestañas viejas (Cálculo, Ecuación, etc.) como "Gimnasio libre"; el camino pasa a ser la entrada principal.
- Migración: los registros existentes (`kind:"lesson"`, `cid:"l:<id>:<n>"`) siguen siendo válidos. El nivel 1 de cada lección existente toma las estrellas ya ganadas.

**Aceptación:** `pwl.py` actualizado recorre una lección nueva hasta el nivel 2; los generadores usados pasan el stress test; el historial previo se conserva; mobile sin scroll horizontal.

## 7. Fase 4 — Sesiones cerradas, prueba de nivel y feedback (valor medio, esfuerzo medio)
- **Sesión estándar:** toda práctica del camino dura 10 preguntas con barra de progreso arriba y pantalla de cierre con: XP ganado, precisión, tiempo, racha del día, errores por tipo (`ERRN`) y botón "Seguir" / "Repasar errores".
- **Prueba de nivel:** 10 preguntas diagnósticas (1–2 por unidad). Resultado: desbloquea lecciones hasta el nivel demostrado y deja el resto marcado como "oxidado" para el calentamiento. Disponible una vez, y luego como "Volver a evaluarme".
- **Variedad de ejercicios:** agregar dos formatos:
  - unir pares (fórmula ↔ concepto, 4–5 pares, toque-toque);
  - ordenar pasos (reordenar los pasos de un cálculo; reutilizar `steps[].l` de los generadores).
  - Ambos con `kind` propio, registrando `errs` con las claves de `ERRN`.
- **Feedback con personalidad:** mensajes breves según contexto, a partir de `errs` recientes ("3 errores de signo de capital de trabajo esta semana: repasá la lección Capital de trabajo"). Una mascota simple en SVG (un ícono, no un personaje con propiedad intelectual de terceros) con 3 estados: neutral, contento, preocupado. Textos en un diccionario único para poder editarlos.
- **Vidas (opcional, apagadas por defecto):** modo "Examen" con 5 vidas; cada error resta una; sin vidas la sesión termina y se manda a repasar. No activar en el modo normal.

**Aceptación:** una sesión completa de 10 preguntas, cierre con resumen, y registros correctos en `logs`; la prueba de nivel desbloquea lecciones coherentes; los formatos nuevos funcionan con teclado y con toque.

## 8. Lo que NO se hace
- Notificaciones push (un artefacto no puede enviarlas).
- Ligas o ranking (es de uso individual).
- Sonido o vibración como funcionalidad principal (si se agrega, que sea opcional y apagado por defecto).
- Cambiar el esquema de los registros existentes de forma que invalide el historial.

## 9. Cierre
Al terminar cada fase: `./build.sh`, `node test.js` (`TODO OK`), `pw*.py` en verde a 390 y 1000 px, y entregá `out.html` con un resumen de 5 líneas (qué cambió, qué probaste, qué supuestos tomaste). Los supuestos sobre el contenido financiero (convenciones de β, riesgo país, etc.) deben quedar en las explicaciones (`exp`) de cada ejercicio, como están hoy.
