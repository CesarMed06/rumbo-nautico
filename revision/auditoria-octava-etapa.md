# NAUTEMA — Octava tanda: reparación e integridad

Fecha: 10 de diciembre de 2026. Rama `integracion/quinta-etapa`, base `62941a7`.
Sin push, sin merge y sin despliegue. La publicación autónoma sigue desactivada.

Este informe sigue el encargo de reparación. Cada apartado indica si está **verificado**, **parcialmente verificado** o **pendiente**. No se declara resuelto nada que no se haya vuelto a probar.

---

## 1. Defectos corregidos

### 1.1 Analizador (crítico) — verificado

El fallo no estaba solo en la expresión regular: el lector de PDF unía todo el texto en una sola línea, así que cualquier número podía parecer un número de pregunta. Se corrigieron las dos capas:

- `engine/lib/pdf.mjs` reconstruye líneas reales leyendo las coordenadas `Tm`, `Td`, `TD` y `T*`. Conserva separación de páginas con `\f`.
- `engine/analizador.mjs` trabaja por líneas:
  - Solo acepta un número de pregunta al inicio de línea, entre 1 y 60 y seguido de texto con mayúscula, `¿` o comilla.
  - Rechaza cifras seguidas de minúscula o de otro número (`22 3 54, ...`).
  - Exige cuatro opciones y numeración consecutiva o reiniciada en 1.
  - Un salto de 2 o 3 números baja la confianza; un salto mayor descarta el candidato.
  - Los bloques de menos de 5 preguntas quedan fuera de las estadísticas (`confianza: baja`).
  - Cada pregunta guarda número, página, posición, secuencia y confianza.
- El resultado distingue: extraídas, válidas, únicas por opciones, duplicadas internas y dudosas.

Pruebas nuevas: cifras dentro del enunciado, artículo 12, pregunta partida entre páginas, numeración reiniciada, bloque corto y documento escaneado vacío.

### 1.2 Publicación insegura (crítico) — verificado

`aplicarPublicacion` ahora:

- Exige `mapa`; sin mapa rechaza el lote.
- Vuelve a ejecutar `auditarPregunta` sobre cada pregunta antes de escribir.
- Rechaza `estado: cuarentena` o `auditoria.aprobada: false`.
- Rechaza el lote completo si una sola pregunta falla.
- No deja ruta alternativa: el CLI, un script o un módulo externo pasan por la misma comprobación.

Probado con respuesta alterada, opciones repetidas, pregunta en cuarentena y lote mixto. Todas las rutas lanzan `ErrorPublicacion` y no escriben.

### 1.3 Estado corrupto y escritura (crítico) — verificado

`engine/lib/archivos.mjs`:

- Un archivo ausente usa el valor por defecto.
- Un JSON dañado **lanza `ErrorIntegridad`**, guarda una copia `*.corrupto-<fecha>` y no se sobrescribe.
- `leerJsonValidado` comprueba versión y esquema del estado.
- `escribirJson` escribe en temporal, hace `fsync`, valida el JSON, copia el anterior a `.bak` y sustituye con `rename`.
- `conBloqueo` impide dos escritores. Los bloqueos de más de 10 minutos se consideran abandonados.

Pruebas: corrupción, versión incorrecta, copia de seguridad, ausencia de temporales, dos procesos simultáneos y bloqueo abandonado.

### 1.4 PDF reemplazado en la misma URL (alto) — verificado

- Se revalida por contenido, no solo por URL o cabeceras.
- Se calcula SHA-256 de los bytes descargados.
- Si cambia, sube `version`, marca `reemplazado`, conserva hasta 5 versiones anteriores y registra el cambio con fecha y huellas.
- Si la descarga falla, se conserva la versión y la huella anteriores.
- Se guardan `ETag` y `Last-Modified` como información, sin sustituir la comparación de bytes.

Prueba: dos PDF distintos en la misma URL → versión 2, un cambio, versión anterior conservada.

### 1.5 Estados documentales (alto) — verificado

Cada documento separa ahora:

- `tipo` (cuestionario, plantilla, corrección…).
- `estadoVerificacion`: sin verificar, metadatos o contenido.
- `estadoDisponibilidad`: disponible, inaccesible o desaparecido.
- `estadoRevision`: pendiente, emparejado o rectificado.
- `estadoPublicacion`: publicable o no publicable.
- `parejaId`, `version`, `versiones`, `cambios`.

Una corrección solo marca «rectificado» si cuestionario, plantilla y corrección tienen contenido verificado. Si solo hay un enlace, queda `rectificacionPendiente`.

Resultado real: **0 parejas rectificadas y 3 pendientes**. Los 14 «rectificados» anteriores eran plantillas detectadas sin PDF: la etiqueta era falsa. No se perdió ningún documento.

### 1.6 Comando único (medio) — verificado

- `npm run motor` ejecuta ahora el pipeline completo: investigar → archivo → analizar → generar → auditar → panel.
- `motor:todo` se conserva como alias.
- Si una fase crítica falla, el pipeline se detiene y escribe `revision/motor/informe-general.md` con la fase y el error.
- No publica. La publicación sigue siendo manual y auditada.

Ejecución real: 746 documentos, 13 fuentes accesibles, 126 s, salida 0.

### 1.7 Navegación móvil (medio) — parcialmente verificado

Se sustituyó el desplazamiento horizontal por varias filas de navegación. A 432 px reales:

- 10 enlaces visibles, ninguno fuera de la ventana.
- `nav.scrollWidth = 379`, `clientWidth = 379`.
- Sin desbordamiento de página y 0 violaciones axe A/AA.

Se añadió `e2e/responsive.spec.ts` para 320, 360, 375, 390, 432, 768, 1024 y 1440 px, con comprobación de enlaces y axe a 375 px. **No se pudo ejecutar en esta VM**: Chromium no arranca por bibliotecas del sistema ausentes (`libglib-2.0.so.0`, `libnss3`, `libgbm`, etc.) y no hay permisos para instalarlas. El CI ya instala Chromium con `--with-deps` y ejecutará la prueba en cada PR.

---

## 2. Estadísticas del parser

Se descargaron de nuevo los seis PDF y se contaron por documento. El anterior 1.025 era falso: mezclaba cifras del texto y perdía preguntas reales.

| Documento | Páginas | Extraídas | Únicas | Duplicadas internas | Modelos | Nº máx. | Sin clasificar |
|---|---:|---:|---:|---:|---:|---:|---:|
| recreo noviembre 2026 | 168 | 392 | 227 | 165 | 10 | 45 | 23 |
| recreo junio 2026 | 54 | 142 | 98 | 44 | 4 | 45 | 7 |
| abril 2026 | 147 | 394 | 234 | 160 | 10 | 45 | 26 |
| noviembre 2025 | 136 | 392 | 226 | 166 | 10 | 45 | 24 |
| junio 2025 | 46 | 132 | 87 | 45 | 4 | 45 | 7 |
| recreo abril 2025 | 128 | 386 | 217 | 169 | 10 | 45 | 26 |
| **Total** | — | **1.838** | **1.089** | **749** | — | — | **113** |

- **Únicas globales** (descontando también las repetidas entre documentos): **1.070**. Solo hay 19 repetidas entre documentos.
- Ningún número supera 45. Antes aparecían 983 y 996.
- Los documentos mezclan varios modelos o titulaciones en el mismo PDF; por eso hay 1.838 apariciones y 1.089 preguntas distintas.
- Las estadísticas usan solo preguntas válidas y únicas. Un 10,4 % queda sin clasificar; no se fuerza una unidad.
- Tendencias recalculadas sobre 6 documentos y 1.089 preguntas: nomenclatura 183 (16,8 %), teoría de navegación 180 (16,5 %), RIPA 114 (10,5 %), maniobra 85 (7,8 %), balizamiento 80 (7,3 %).
- La referencia de cada documento es la numeración secuencial reconstruida y el recuento independiente por conjunto de opciones. No se inventó un total para hacer pasar la prueba.

---

## 3. Documentos y estados tras la reparación

Ejecución completa real (19 fuentes):

- **746 documentos catalogados** (antes 386, porque ahora responden más fuentes).
- **704 detectados**, **44 verificado-contenido**, **10 verificado-metadatos**.
- **44 publicables**, **28 parejas**, **0 rectificadas**, **3 rectificaciones pendientes**, **0 reemplazados** en esta pasada.
- 500 documentos en cola (límite), todos con URL única.
- 13 fuentes accesibles. Fallan Asturias, Cantabria, Melilla, salvamento, IHM y `dgmm-titulaciones` (404).

La segunda ejecución completa dejó **746 documentos** otra vez, **0 URLs duplicadas** y la misma cola única. Los publicables subieron de 36 a 44 porque la revalidación por contenido revisó documentos que antes no se habían descargado; no es un duplicado.

---

## 4. Pruebas de publicación, cuarentena e integridad

| Prueba | Resultado |
|---|---|
| Publicar pregunta en cuarentena por función directa | Bloqueada y lote sin escribir ✔ |
| Publicar pregunta con respuesta alterada | Bloqueada por recálculo ✔ |
| Publicar lote con una defectuosa | Se rechaza el lote completo ✔ |
| Publicar sin mapa de auditoría | Rechazado ✔ |
| Reversión de la última publicación | Correcta; no borra las anteriores ✔ |
| Doble reversión | No elimina más preguntas ✔ |
| JSON corrupto | Error explícito, copia conservada, sin estado vacío ✔ |
| Dos procesos a la vez | Serializados por bloqueo ✔ |
| Bloqueo abandonado | Se retira tras caducidad ✔ |
| Segunda ejecución | Sin duplicar documentos ni preguntas ✔ |
| Fuente caída | Se anota y el resto continúa ✔ |
| PDF sustituido en la misma URL | Versión nueva y anterior conservada ✔ |
| Reconstrucción de estadísticas | 1.089 preguntas únicas, sin cifras imposibles ✔ |

Escenarios reproducibles: `revision/auditoria/escenarios.mjs` → **18/18**. Incluye fuente inaccesible, PDF sustituido, estado corrupto, bloqueo, publicación insegura y normativa con fecha de comprobación antigua.

---

## 5. Generación: límite real

El motor sigue sin IA. Es plantillas y reglas deterministas. En la pasada real:

- 1 candidata nueva.
- 0 aprobadas.
- 1 en cuarentena.
- 7 descartadas por ser copia exacta de preguntas ya publicadas.

No es un fallo de esta tanda, pero demuestra el límite: con 7 tarjetas, el generador se agota. No hay preguntas nuevas que publicar hasta ampliar conocimiento o variedad. No se tocó para no mezclar reparación con funcionalidad.

---

## 6. Seguridad y automatización

- `motor.yml` ya no pide `issues: write`; solo `contents: read`.
- No hay secretos ni claves en `engine/`, `scripts/` ni frontend.
- Descargas: 20 MB por archivo, 6 PDF por fuente, 5 subpáginas, timeout 30 s, 2 reintentos.
- La descarga sigue aceptando cualquier host enlazado desde una fuente oficial; el archivo solo publica dominios oficiales. **Pendiente**: lista blanca también en descarga.
- El workflow diario no publica ni hace commit. La caché de estado puede restaurar una versión anterior; **pendiente** ligar la caché al commit.
- La publicación no se activa sola: exige `--confirmar` y auditoría interna.

---

## 7. Pruebas ejecutadas

- `npx tsc --noEmit`: **0 errores**.
- `npx vitest run`: **234 pruebas en 22 archivos, todas correctas** (116 del motor, incluidas las nuevas de integridad, versiones y publicación).
- `node revision/auditoria/escenarios.mjs`: **18/18**.
- `npm run motor`: ejecución completa real en 126 s, 746 documentos, salida 0.
- Interfaz a 432 px reales: panel y adaptativa, 0 violaciones axe, sin desbordamiento.
- 320/360/375/390/768/1024/1440 px: **no ejecutado en la VM**; prueba preparada para el CI.

---

## 8. Limitaciones que siguen abiertas

1. **Auditor semántico**: sigue sin entender el contenido. Detecta errores mecánicos, no una explicación falsa bien redactada.
2. **Normativa caducada**: hay comprobación por fecha, pero no lectura de la norma vigente.
3. **Generador**: sin IA y con pocas tarjetas; hoy no produce preguntas nuevas.
4. **Caché de Actions**: puede retroceder el estado.
5. **Descarga**: sin lista blanca de dominios.
6. **Cobertura de fuentes**: 6 fallan y el rastreador solo baja 5 subpáginas; no puede afirmarse cobertura total.
7. **Estadísticas**: 113 preguntas (10,4 %) sin clasificar; no se corrigen a mano.
8. **Móvil**: solo 432 px verificados en local; el resto queda para CI.
9. **Referencia oficial**: el recuento se apoya en la numeración de los PDF, no en un listado publicado por la DGMM.

---

## 9. Estado del repositorio

- Rama: `integracion/quinta-etapa`.
- Base de la tanda: `62941a7`.
- `origin/main`: `4039a4b`.
- Commits de esta tanda: ver el mensaje final y `git log`.
- Sin push, sin merge, sin despliegue.
- Árbol de trabajo: se detalla al final; los archivos de estado y análisis se regeneraron con las pruebas reales.

**Valoración:** el motor ya no cuenta números como preguntas, no publica cuarentena por una ruta alternativa y no convierte un JSON dañado en un banco vacío. Es una base más segura. Todavía no es autónomo en el sentido fuerte: no razona, no lee normativa vigente y no genera variedad suficiente. La siguiente tanda debe ser la inteligencia, no más automatización.
