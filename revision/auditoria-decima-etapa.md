# NAUTEMA — Décima tanda: descargas seguras, conocimiento verificado e IA conectada

Fecha: 16 de diciembre de 2026. Rama `integracion/quinta-etapa`.
Base de salida: `80bfc23`. Sin merge a `main`, sin despliegue y con la publicación
automática desactivada.

Cada apartado indica **verificado**, **parcialmente verificado** o **pendiente**. Solo se declara
verificado lo que se ha ejecutado y comprobado en esta máquina. Los artefactos de la pasada real
están en `revision/motor/`.

---

## 1. Resumen

- Lista blanca de descargas corregida: ninguna IP literal (IPv4 o IPv6) se acepta saltándose la
  política; `comandoAnalizar` hereda la política de su fuente: **verificado** con 18 pruebas y la
  pasada real.
- Verificación en línea de fuentes: **verificado**. La pasada real descargó 6 documentos oficiales
  y comprobó los 50 hechos (50/50); 0 fallidos, 0 modificados.
- Base de conocimiento ampliada: **verificado**. 50 hechos (47 literales y 3 derivados) frente a 7
  de la novena tanda, con huella del documento y huella del fragmento separadas.
- Mapa nacional: **verificado** como matriz de 5 titulaciones y 26 unidades; la cobertura es léxica
  y parcial (69/182 conceptos, 23/26 unidades con algún hecho), nunca completa.
- IA dentro del pipeline: **parcialmente verificado**. Las cinco tareas se ejecutan desde
  `comandoConocimiento` cuando hay proveedor y están probadas con cliente simulado; en la pasada
  real no había proveedor y el estado fue `desactivada`. No se ha probado contra una API real ni
  se ha medido coste.
- Generador determinista: **verificado**. 12 candidatas, 12 aprobadas por el verificador, niveles
  A/B/C 2/2/8, 0 asistidas por IA en la pasada real.
- Verificador: **verificado** con recálculo independiente y rechazo de hechos no vigentes, fuentes
  no oficiales, cálculos erróneos, contradicciones y preguntas de IA no recalculables.
- Panel de inteligencia: **parcialmente verificado**. TypeScript y build pasan; no se ha visto en
  navegador porque falta `libglib-2.0.so.0` en esta máquina.
- Pruebas: **verificado**. 365 pruebas en 32 archivos, `npx tsc --noEmit` sin errores, `npm run
  build` correcto y `npm run motor` completo con salida 0.
- Actions desde la rama: **verificado**. Se añadió `integracion/quinta-etapa` a `on.push` de
  `.github/workflows/ci.yml`. La ejecución 49837423976 (commit `eec34d2`) pasó `check` y `e2e`
  con 41 pruebas de navegador correctas.

---

## 2. Fase 1. Red y descargas — verificado

Problema corregido: `motivoDeBloqueo` devolvía autorización inmediata al encontrar una IPv6
pública literal antes de comprobar la lista blanca. Ahora cualquier IP literal se rechaza salvo
autorización exacta en la política de la fuente.

`engine/lib/red.mjs`:

- Normaliza IPv4 alternativas (decimal, octal, hexadecimal, partes abreviadas) e IPv6 (zona,
  `::`, IPv4 incrustada/mapeada).
- Bloquea localhost, privadas, reservadas, multicast, link-local, única local y metadatos
  (`169.254.169.254` y equivalentes), tanto IPv4 como IPv6.
- Lista blanca de dominios exactos, sin comodines; un dominio autorizado no cubre subdominios de
  otro dominio ni hosts que solo lo contengan como sufijo.
- Valida cada salto de redirección (máximo 5), prohíbe credenciales y cambios de protocolo que no
  sean HTTP→HTTPS.
- Resuelve el DNS antes de cada petición con red real y rechaza si alguna dirección es privada,
  local o reservada.
- Mantiene el límite de tamaño por cabecera y en flujo, y registra cada rechazo.

`engine/descargas.mjs` añade `politicaParaDocumento` y `descargarDocumentoAnalisis`. Si no se puede
determinar la fuente o su política, no se descarga. `comandoAnalizar` usa esa vía para su segunda
descarga de PDF; ya no queda una descarga externa directa en esa ruta.

Pruebas nuevas en `engine/red-descargas.test.mjs` (18 casos): IPv4 pública no autorizada, IPv6
pública no autorizada, IPv4 privada, IPv6 local y link-local, IP decimal y formatos alternativos,
dominio autorizado, subdominio no autorizado, redirección a host externo, redirección a IP privada,
DNS con resolución privada, fuente sin política y segunda descarga del analizador.

**Límite documentado (DNS rebinding):** la comprobación DNS y `fetch` son operaciones distintas y
`fetch` no permite fijar la IP validada. Queda una ventana teórica entre resolución y conexión. Se
mitiga resolviendo en cada salto y bloqueando IP literales; cerrarla del todo exige un cliente HTTP
que conecte a la IP validada con el SNI del host. Está explicado en `docs/MOTOR.md`.

---

## 3. Fase 2. Verificación real de fuentes — verificado

`normativa/conocimiento/hechos.json` usa el esquema versión 2. Cada hecho separa:

- `huellaDocumento`: SHA-256 del texto normalizado del documento oficial completo (`#textoxslt` en
  el BOE, `.texto_normal` en AEMET).
- `huellaFragmento`: SHA-256 del fragmento citado (`evidencia`).
- URL oficial, referencia exacta, `fechaDescarga`, `fechaConsulta`, `fechaRevision`,
  `fechaConsolidacion`, versión, `estadoVigencia` y `metodoExtraccion`.

`engine/verificacion-fuentes.mjs` descarga el documento oficial y comprueba que:

- la URL pertenece a una fuente oficial autorizada (`www.boe.es`, `boe.es`, `www.aemet.es`);
- el documento se descarga y se extrae;
- la fecha de consolidación y la huella del documento coinciden (si cambian, el hecho queda
  pendiente y se registra como modificado);
- la norma no aparece derogada o sustituida;
- la referencia se localiza en el texto;
- el fragmento aparece literalmente en el documento.

Un hecho que falla se degrada a `pendiente` en memoria y no se usa para generar. La huella del
fragmento por sí sola ya no basta para declarar procedencia: la prueba de integridad verifica el
documento descargado y la extracción. Las fuentes y sus resultados quedan en
`revision/motor/conocimiento.json` y el panel las muestra con enlace, fechas, huellas, evidencia y
motivos.

### Hechos derivados

Se mantiene la diferencia entre `norma` (37), `definicion` (10), `formula-derivada` (3) y
`calculo`. Los 3 derivados son:

- `distancia-velocidad-tiempo`: `d = v × t` en millas náuticas.
- `tiempo-distancia-velocidad`: `t = d ÷ v` en horas.
- `velocidad-media`: `v = d ÷ t` en nudos.

No llevan cita literal; llevan `dependeDe` y `derivacion`, y el verificador exige que sus
dependencias estén comprobadas y vigentes.

### Resultado de la pasada real

- 50/50 hechos comprobados; 6 documentos oficiales verificados; 0 documentos fallidos; 0
  modificados.
- Verificación ejecutada el 2026-12-16.

---

## 4. Fase 3. Mapa nacional — verificado

`normativa/conocimiento/mapa-titulaciones.json` y `engine/mapa-conocimiento.mjs` construyen la
matriz de 5 titulaciones y 26 unidades a partir del temario del anexo II del RD 875/2014:

| Titulación | Unidades | Con hechos | Conceptos (estimación léxica) |
| --- | ---: | ---: | ---: |
| Licencia de Navegación (LN) | 1 | 1 | 2/7 |
| PNB | 6 | 6 | 28/45 |
| PER | 11 | 10 | 31/83 |
| Patrón de Yate (PY) | 4 | 4 | 6/26 |
| Capitán de Yate (CY) | 4 | 2 | 2/21 |
| **Total** | **26** | **23** | **69/182 (37,9 %)** |

Cada unidad declara conceptos, hechos que la cubren, fuentes oficiales necesarias, riesgo,
lagunas y nivel (`sin-hechos`, `inicial`, `parcial`). `completa` es siempre `false`: la cobertura
es una coincidencia léxica y no acredita dominio de la unidad. No se mezclan unidades con
atribuciones o temarios distintos.

Lagunas principales:

- Sin hechos: PER `emergencias` (0/8 conceptos), CY `teoria-navegacion` (0/6) y CY `ingles` (0/4).
- Con algún hecho pero 0 conceptos cubiertos: PER `maniobra` (1 hecho, 0/7), PY `nav-teoria`
  (6 hechos, 0/6) y CY `nav-calculo` (3 hechos, 0/5).
- Las unidades RIPA tienen 10/10 conceptos por coincidencia léxica, pero siguen marcadas riesgo
  alto y nivel `parcial`: tener hechos no equivale a cobertura completa.

---

## 5. Fase 4. Ampliación del conocimiento — verificado

La base pasa de 7 a **50 hechos**, todos comprobados en línea el 2026-12-16:

| Documento oficial | Hechos |
| --- | ---: |
| Real Decreto 2032/2009 (unidades legales; BOE-A-2010-927, consolidación 2020-04-29) | 6 |
| RIPA (BOE-A-1977-15605, consolidación 2017-01-13) | 13 |
| Real Decreto 875/2014 (BOE-A-2014-10344, consolidación 2025-12-30) | 13 |
| Real Decreto 339/2021 (BOE-A-2021-8268, consolidación 2022-07-20) | 10 |
| Real Decreto 1835/1983 (balizamiento AISM; BOE-A-1983-18385, consolidación 1983-07-04) | 6 |
| AEMET, Interpretación de la predicción marítima | 2 |

Materias: nomenclatura y definiciones (eslora, embarcación, unidades), RIPA (reglas 5, 6, 7, 8,
13, 14, 15, 16, 17, 18, 34, 35 y 36), titulaciones y atribuciones (RD 875/2014), examen PNB y VHF,
zonas de navegación, seguridad y material (chalecos, aros, bengalas, extintores), amarre y fondeo
(5 × eslora, cadena), balizamiento lateral de la Región A, meteorología (Beaufort y avisos AEMET) y
teoría de navegación (triángulo de velocidades, distancia, tiempo y velocidad media).

Por origen: 37 `norma`, 10 `definicion`, 3 `formula-derivada`. Por riesgo: 7 bajo, 7 medio y 36
alto. Un hecho puede aplicar a varias titulaciones; no se ha usado un mínimo artificial de hechos.

No se usó el Instituto Hidrográfico como fuente: `www.armada.mde.es` falla por TLS en esta máquina.

---

## 6. Fase 5. IA conectada al pipeline — parcialmente verificado

`engine/ia/motor-ia.mjs` se importa y se ejecuta desde `comandoConocimiento` en
`scripts/motor.mjs`. Las cinco tareas son:

1. **Generación de preguntas** desde hechos comprobados (`origenGeneracion: "ia"`,
   `tipoGeneracion: "ia-asistida"`, `modeloIA` registrado).
2. **Clasificación** de documentos y fragmentos en unidades del temario.
3. **Revisión semántica** de las candidatas (las de IA primero; las deterministas se copian sin
   modificar).
4. **Detección de contradicciones** frente a hechos pendientes o propuestos.
5. **Evaluación de originalidad** de las preguntas asistidas por IA.

Funcionamiento comprobado con cliente simulado:

- Sin proveedor: estado `desactivada`; todas las tareas se omiten y el motor sigue determinista.
- Con proveedor: se ejecutan las tareas permitidas y se registra modelo, proveedor, host, límites,
  consumo y errores.
- Fallo del proveedor (401, 429, timeout, red, respuesta inválida): se registra, se descarta la
  respuesta y el pipeline sigue por la vía determinista.
- Respuesta que no cumple el contrato o inventa hechos/fuentes: se descarta o se bloquea.
- La IA no añade hechos verificados: contradicciones y hechos nuevos quedan en `propuestasIA`,
  separados de la base.
- Una pregunta de IA nunca es nivel A; si incluye opciones numéricas sin recálculo verificable va a
  cuarentena. Una revisión de IA negativa también va a cuarentena.

Seguridad y presupuesto:

- `baseUrl` validada: `openai` solo `api.openai.com`; `compatible` solo HTTPS con dominio público
  (sin IP literales, localhost, `.local`, `.internal`, credenciales ni query); `local` solo
  loopback.
- Redirecciones bloqueadas (`redirect: 'error'`) y comprobación de que la respuesta viene del mismo
  origen; la clave nunca se envía a otro destino ni aparece en el estado público, informes o panel.
- Límites: peticiones por ejecución, tokens por respuesta y totales, tamaño de respuesta y timeout.
- El contenido externo se envuelve en `<externo>` y se neutralizan etiquetas de cierre o de rol
  maliciosas (prompt injection).
- Estados del panel: `desactivada`, `disponible`, `limitada` (cuota, tokens, tamaño o tiempo) y
  `fallida` (clave incorrecta, red, contrato inválido).

**Pasada real:** `IA: desactivada`, motivo «sin proveedor configurado», 0 peticiones y 0 tokens.
Las 12 preguntas de la pasada real son **deterministas**; las tareas de IA están integradas y
probadas con dobles, pero no se ha llamado a un proveedor real.

Variables: `NAUTEMA_IA_PROVEEDOR`, `NAUTEMA_IA_BASE_URL`, `NAUTEMA_IA_MODELO`,
`NAUTEMA_IA_CLAVE`, `NAUTEMA_IA_TIMEOUT_MS`, `NAUTEMA_IA_MAX_TOKENS`,
`NAUTEMA_IA_MAX_TOKENS_TOTALES`, `NAUTEMA_IA_MAX_PETICIONES`,
`NAUTEMA_IA_MAX_RESPUESTA_BYTES` y `NAUTEMA_IA_TEMPERATURA`.

Coste real: **pendiente**. No hay proveedor configurado ni factura medida; no se supone que una API
gratuita sea ilimitada. El registro `normativa/conocimiento/proveedores-ia.json` no copia precios.

---

## 7. Fase 6. Calidad de preguntas — verificado (variedad todavía limitada)

`engine/generador-conocimiento.mjs` v3.0.0 tiene 55 plantillas para los 50 hechos, con hasta dos
preguntas por hecho y contextos, opciones y explicaciones por opción distintas. Los tipos son
conceptual, cálculo y aplicación de regla. El cálculo se hace con código. Cada pregunta conserva
hechos, fuente, referencia, fecha de verificación, `origenGeneracion`, `tipoGeneracion`, `modeloIA`
(`null` en las deterministas), resultado de auditoría y riesgo.

Pasada real: **12 candidatas deterministas**, 12 aprobadas por el verificador, 0 rechazadas, 0 de
IA. Niveles: **A 2, B 2, C 8**.

La variedad sigue siendo limitada por el tamaño de la base y porque las plantillas son fijas. No se
generaron cien variantes cambiando solo los números. Las preguntas de IA se distinguen en el panel
y en los datos por `origenGeneracion` y `tipoGeneracion`.

---

## 8. Fase 7. Revisión independiente — verificado

`engine/verificador.mjs` recalcula por su cuenta:

- conversiones de millas, nudos y horas;
- distancia, tiempo y velocidad media;
- fondeo 5 × eslora, cadena, bengalas por zona, extintores por eslora;
- zonas de navegación, examen PNB y canal VHF 16.

También valida fuente oficial, hashes de documento y fragmento, referencia, vigencia,
dependencias de hechos derivados, coherencia de la explicación por opción, distractores, ambigüedad
y duplicados semánticos. Una pregunta de IA con cálculo numérico no recalculable, una revisión de
IA negativa, una discrepancia modelo/hechos o una pregunta de seguridad/normativa sin evidencia
sólida va a cuarentena. La IA no se autoaprueba.

---

## 9. Fase 8. Panel de inteligencia — parcialmente verificado

`src/pages/Inteligencia.tsx` muestra:

- cobertura por titulación y unidad, conceptos cubiertos/total, nivel, riesgo y lagunas;
- hechos nuevos y sustituidos (50 nuevos, 0 sustituidos en esta pasada);
- fuentes consultables con enlace, referencia, fechas, huellas, evidencia y motivos;
- preguntas generadas, deterministas, asistidas por IA, aprobadas, descartadas y en cuarentena;
- niveles A/B/C y motivos de cuarentena;
- estado de IA (`desactivada`/`disponible`/`limitada`/`fallida`), proveedor, modelo, límites y
  consumo;
- tamaño de las muestras históricas (`bancoConsultado: 282`, 50 hechos, 12 deterministas, 0 IA).

El panel avisa de que los recuentos de exámenes no son probabilidades y de que las propuestas de
IA no son hechos verificados. Se regeneró `src/data/motor-resumen.json` con la pasada real.

Verificación: `npx tsc --noEmit` sin errores, `npm run build` correcto y el job `e2e` de CI
(Chromium en Ubuntu) pasó 41 pruebas, incluidas las de `/inteligencia` sin desbordamiento de 320 a
1440 px. En esta VM `npx playwright test` no arranca porque falta `libglib-2.0.so.0`; por eso la
revisión visual manual sigue **pendiente**.

---

## 10. Fase 9. Pruebas completas

- `npx tsc --noEmit`: **0 errores**.
- `npx vitest run`: **365 pruebas en 32 archivos, todas correctas**.
- `npm run build`: **correcto** (TypeScript, pruebas y `vite build`).
- `npm run motor`: **salida 0 en 158,8 s**, sin publicación automática.
- `npx playwright test` en la VM: **fallido por entorno** (falta `libglib-2.0.so.0`).
- CI de GitHub Actions en la rama (run 49837423976, commit `eec34d2`): **check y e2e
  correctos**, con 41 pruebas de Playwright en Chromium. La primera ejecución en la rama (`b2f7193`)
  falló en `e2e` y destapó dos problemas corregidos después: recarga de la página en la primera
  visita del service worker (`src/main.tsx`) y dos expectativas antiguas en `e2e/nautema.spec.ts`.

Nuevas pruebas de esta tanda:

- `engine/red-descargas.test.mjs`: 18 casos de red, redirecciones, DNS, fuente sin política y
  segunda descarga del analizador.
- `engine/verificacion-fuentes.test.mjs`: 15 casos de integridad de fuentes, modificaciones,
  fuentes inexistentes, hechos sustituidos, referencias y fragmentos.
- `engine/mapa-conocimiento.test.mjs`: 6 casos de matriz, cobertura y lagunas.
- `engine/ia/motor-ia.test.mjs` (9 casos): IA desactivada, ejecución real de las cinco tareas con
  proveedor simulado, revisión de deterministas sin modificar, respuesta inválida, hecho inventado
  bloqueado, cuota agotada, clave incorrecta, fallo de red y recuperación del pipeline sin romperlo.
- `engine/ia/proveedor.test.mjs` (27 casos): clave incorrecta, cuota, timeout, respuesta mal
  formada, prompt injection, etiquetas de cierre maliciosas, `baseUrl` no autorizada, redirecciones,
  tamaño de respuesta y límites de peticiones y tokens.
- `engine/verificador.test.mjs` (24 casos): cálculo alterado, fuente falsa, hecho sustituido o
  contradictorio, duplicado semántico, explicación incoherente, pregunta de IA nunca nivel A,
  discrepancia con la revisión de IA y respuesta numérica de IA sin recálculo.
- Ampliadas: `engine/conocimiento-verificado.test.mjs` (11) y `engine/agente.test.mjs`.

Pasada real del pipeline:

- Investigación: 13/19 fuentes correctas, 753 documentos catalogados, 59 verificados.
- Errores de red: Asturias, Cantabria, Melilla, Salvamento Marítimo e IHM (`fetch failed`) y
  `dgmm-titulaciones` (HTTP 404).
- Archivo: 753 documentos, 59 publicables, 28 parejas.
- Análisis: 6 documentos, 1089 preguntas.
- Conocimiento: 50/50 hechos comprobados, 6 documentos oficiales, 12 candidatas deterministas y 0 de
  IA, 12 verificadas, 0 rechazadas, A/B/C 2/2/8, IA desactivada.
- Agente: 98 hallazgos, 2 propuestas.
- Generación de tarjetas (legado): 2 candidatas, 1 aprobada, 1 en cuarentena; el banco publicado
  sigue con 7 preguntas del motor porque no se ejecutó `motor:publicar`.

---

## 11. Fase 10. Cierre y pendientes

### Qué queda comprobado

- 50 hechos comprobados en línea contra 6 documentos oficiales (47 literales y 3 derivados).
- 23 de 26 unidades con algún hecho; 69 de 182 conceptos por coincidencia léxica.
- 6 fuentes oficiales verificadas: RD 2032/2009, RIPA, RD 875/2014, RD 339/2021, RD 1835/1983 y
  AEMET.
- Ninguna IP literal puede saltarse la lista blanca; toda descarga externa de documentos hereda la
  política de su fuente.
- La IA está conectada al pipeline, desactivada por defecto, con límites, validación de destino,
  bloqueo de redirecciones, propuestas separadas y revisión determinista como autoridad.

### Pendiente

1. **Cobertura náutica**: 3 unidades sin hechos (PER emergencias, CY teoría de navegación, CY
   inglés) y varias con cobertura léxica nula o muy baja. Faltan maniobra, emergencias,
   meteorología avanzada, navegación astronómica, carta y materias de PY/CY.
2. **IA real**: integrada y probada con cliente simulado, pero sin clave ni llamada real; coste y
   latencia sin medir. La ejecución real de la pasada fue 100 % determinista.
3. **DNS rebinding**: ventana teórica documentada entre resolución DNS y conexión; no eliminada.
4. **Fuentes**: IHM falla por TLS y no se usa; Asturias, Cantabria, Melilla, Salvamento y
   `dgmm-titulaciones` siguen con error de red o 404.
5. **Revisión visual manual**: Playwright pasa en CI, pero no se ha podido revisar el panel a ojo
   en esta VM por falta de bibliotecas del sistema (`libglib-2.0.so.0`).
6. **Motor programado**: `motor.yml` sigue dependiendo de `schedule`/`workflow_dispatch`, que
   GitHub solo permite desde la rama predeterminada mientras el archivo no esté en `main`. El CI
   de cambios (`ci.yml`) ya se ejecuta en `integracion/quinta-etapa`.
7. **Publicación**: sigue desactivada; ninguna pregunta nueva se ha publicado automáticamente.

### Respuestas a los criterios de cierre

- **Hechos realmente comprobados:** 50 de 50; 6 documentos oficiales descargados y contrastados.
- **Unidades con cobertura:** 23 de 26 con al menos un hecho; 69/182 conceptos (estimación léxica,
  no dominio completo).
- **Preguntas generadas y aprobadas:** 12 candidatas deterministas, 12 aprobadas por el
  verificador, niveles A 2 / B 2 / C 8; 0 preguntas de IA en la pasada real.
- **Tareas de IA que se ejecutan:** las cinco están integradas en `engine/ia/motor-ia.mjs` y se
  invocan desde `comandoConocimiento`; con proveedor configurado se ejecutan según los límites y
  los estados registrados. Sin proveedor, todas se omiten.
- **Qué ocurre si la IA se desconecta o falla:** se registra el error, se descarta la respuesta
  inválida y el pipeline sigue por la vía determinista con las candidatas verificables.
- **Problemas de seguridad corregidos:** bypass de lista blanca por IPv6 literal; descarga del
  analizador sin política de fuente; mezcla de huella de fragmento con huella de documento;
  aceptación de hechos por huella local sin comprobar el documento; validación de `baseUrl` y
  bloqueo de redirecciones en el proveedor de IA; neutralización de etiquetas externas; claves
  fuera de informes y panel.
- **Costes o límites de IA:** límites locales de peticiones, tokens, tamaño, timeout y proveedor
  validado; coste real pendiente de medir con un proveedor.
- **Publicación automática:** desactivada.

## 12. Estado del repositorio

- Rama `integracion/quinta-etapa`, base `80bfc23`.
- `main` intacta; sin merge y sin despliegue.
- Commits de la tanda: ver `git log 80bfc23..HEAD` y el mensaje final.
- CI en verde sobre `eec34d2` (run 49837423976); los commits posteriores solo tocan pruebas y
  documentación.
- Publicación automática: desactivada.
