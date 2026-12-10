# NAUTEMA — Auditoría crítica de la séptima etapa

Fecha: 10 de diciembre de 2026. Ámbito: motor autónomo en local (rama `integracion/quinta-etapa`).
Sin push, sin despliegue, sin merge y sin cambios funcionales. Este informe solo describe lo comprobado; los fallos repetidos se marcan como abiertos.

Evidencia reproducible en `revision/auditoria/`: `reconciliar.mjs`/`.json`, `diagnostico.mjs`, `diagnostico-global.mjs`/`.json`, `fuentes.mjs`/`.json`, `escenarios.mjs`/`.json` y capturas en `capturas/`.

---

## 1. Resumen ejecutivo

El motor existe y se ejecuta: investiga fuentes, descarga PDF, archiva, clasifica, genera, audita y publica en local. La arquitectura es real, no una simulación. Pero **no está listo para integrarse ni publicarse** por cuatro motivos:

1. **El analizador de exámenes está roto.** Cuenta 1.025 preguntas donde hay 615 únicas (403 duplicados internos). Interpreta números del enunciado como inicio de pregunta. Toda la estadística por unidades queda invalidada.
2. **El publicador no verifica por sí mismo.** Una pregunta en cuarentena se publica si se llama a `aplicarPublicacion` fuera del CLI. La única barrera es el orden de llamadas del comando.
3. **El estado no tolera corrupción ni interrupciones.** `leerJson` devuelve un estado vacío en silencio si el JSON está dañado, y las escrituras no son atómicas.
4. **El generador no usa IA.** Es plantillas + reglas deterministas sobre 7 tarjetas revisadas. Genera preguntas correctas pero de una sola familia aritmética; con 5 semillas produjo 40 preguntas, 31 enunciados distintos y solo 9 aprobadas.

No hay ningún modelo de IA en el repositorio. La afirmación de «motor autónomo» es aceptable como pipeline determinista, no como razonamiento.

---

## 2. Arquitectura comprobada

| Módulo | Función | Entradas → salidas | Dependencias | Escribe |
|---|---|---|---|---|
| `engine/fuentes.mjs` | Registro de 19 fuentes oficiales | — → array | Node | — |
| `engine/investigador.mjs` | Descarga índice, extrae enlaces, sigue hasta 5 subpáginas, detecta PDF, descarga y archiva | fuente + estado → fuente actualizada, documentos nuevos, incidencias | `lib/descargar`, `lib/archivos`, `archivo` | `normativa/estado-motor.json`, `normativa/cola-documentos.json`, `normativa/informes/ultima.json` |
| `engine/archivo.mjs` | Clasifica documentos (examen, plantilla, corrección, temario, otro), empareja examen/plantilla y detecta rectificaciones | documentos + estado → archivo | `lib/archivos` | `normativa/archivo-nacional.json` |
| `engine/pdf.mjs` | Extrae texto de PDF con `pdftotext` | buffer → texto | binario del sistema | — |
| `engine/analizador.mjs` | Extrae preguntas numeradas, opciones y claves; estadística por unidad | texto → preguntas, estadísticas | `lib/texto` | — |
| `engine/conocimiento.mjs` | 9 tarjetas de conocimiento, 7 revisadas | — → tarjetas | — | — |
| `engine/generador.mjs` | Construye preguntas desde tarjetas con semilla | tarjeta + semilla → pregunta | `lib/aleatorio` | — |
| `engine/auditor.mjs` | Comprobaciones deterministas y cuarentena | preguntas → aprobadas/cuarentena | `conocimiento`, mapa de conceptos | — |
| `engine/publicador.mjs` | Publica, versiona y revierte | preguntas + datos → operación | `lib/archivos` | `normativa/publicacion.json`, `normativa/publicacion-historial.json`, borrador de `src/data/preguntas/generadas.json` |
| `engine/panel.mjs` | Agrega estado para la UI | estado, archivo, publicación → resumen | — | `src/data/motor.json` |
| `engine/practica.mjs` | Elige preguntas por dominio | preguntas + historial → 10 preguntas | `lib/aleatorio` | — |
| `scripts/motor.mjs` | CLI de 11 comandos y pipeline `todo` | comando → archivos/consola | esbuild (solo banco) | varios |

**Ejecución real:** `npm run motor` sin subcomando **no ejecuta nada** y sale con código 1 (`Comando desconocido: (ninguno)`). El pipeline completo es `npm run motor:todo`, que encadena fuentes → investigar → archivo → analizar → generar → auditar → publicar → panel. El workflow programado usa `motor:todo`. La expectativa de que `npm run motor` haga todo es falsa.

**Errores y fallos:** una fuente caída se marca `inaccesible` y conserva huella y fecha (probado con 404). Un PDF ilegible lanza error, no entra en el archivo y se anota. Un fallo de red no actualiza la huella. Los fallos parciales no bloquean el resto de fuentes.

**Duplicados:** por URL canónica en la cola y en el estado; por identificador estable en documentos; por identificador y por similitud de enunciado (≥ 0,82) en preguntas. Probado: dos enlaces idénticos en una página producen un solo documento.

**Versiones anteriores:** no se conservan. El estado y el archivo guardan la última versión; un documento que desaparece del índice se marca `desaparecido`, no se archiva una copia. Solo la publicación tiene historial y reversión.

**Ejecución interrumpida:** el estado se escribe al final de cada fase, sin escritura atómica ni bloqueo. Si el proceso muere entre `estado-motor.json` y `cola-documentos.json`, los documentos nuevos quedan en el estado pero no en la cola; si muere a mitad de escritura, el JSON queda truncado y la siguiente lectura lo sustituye en silencio por vacío. No hay recuperación.

---

## 3. Generador: qué se ejecuta de verdad

**No hay IA.** No hay SDK, endpoint, clave ni prompt de ningún modelo (búsqueda sin resultados en `engine/`, `scripts/` y `.github/`). El generador es una combinación de:

- **7 tarjetas de conocimiento** escritas a mano (distancia/velocidad/tiempo, milla náutica, RIPA vuelta encontrada, etc.), cada una con fórmula, fuente y conceptos.
- **Plantillas con variantes** de enunciado y opciones.
- **Aleatorio determinista** con semilla (`lib/aleatorio.mjs`) para elegir tarjeta, variante, números y distractor.
- **Reglas de cálculo** que producen la opción correcta y los distractores.

Con la misma semilla se reconstruyen exactamente las 7 preguntas (comprobado en las 7). Eso demuestra reproducibilidad, no razonamiento.

### Las 7 preguntas publicadas en local

| id | Enunciado (resumen) | Correcta | Similitud máx. oficial | Similitud máx. banco |
|---|---|---|---|---|
| `gen-distancia-velocidad-tiempo-sj5bma` | 6 nudos durante 6 h, distancia | 36 millas | 0,143 | 0,667 (`py-teo-03`) |
| `gen-tiempo-en-minutos-b5lu47` | 10 nudos, 5 millas, tiempo | 30 minutos | 0,143 | 0,182 (`tn10-x02`) |
| `gen-milla-nautica-metros-10zpkjn` | 12 millas náuticas a metros | 22 224 m | 0,167 | 0,100 |
| `gen-escala-carta-ofwtds` | Escala 1:50 000, 4 cm | 2 000 m | 0,188 | 0,444 (`c11-x04`) |
| `gen-consumo-combustible-1l32akz` | 7 l/h durante 2 h | 14 litros | 0,100 | 0,091 |
| `gen-rumbo-reciproco-1jbo731` | Rumbo 058°, recíproco | 238° | 0,250 | 0,200 (`tn10-x03`) |
| `gen-velocidad-media-1mqjyfh` | 12 millas en 2 h, velocidad | 6 nudos | 0,214 | 0,273 (`gen-distancia-…`) |

Todas pasan las comprobaciones del auditor: estructura, fuente verificable, recálculo, duplicado y conocimiento revisado. La similitud máxima frente a exámenes oficiales es 0,250. Frente al banco propio, 0,667: `py-teo-03` es «6 nudos durante 2 h 30 min», la misma familia de cálculo con otros números. No es copia, pero tampoco es una idea nueva: es la misma plantilla con datos distintos. Las siete son conversiones y aritmética náutica; no hay ni una de RIPA, balizamiento o seguridad, aunque el temario tenga tarjetas de esos bloques.

**Ejemplo completo:**

> **Una embarcación navega a 6 nudos durante 6 horas. ¿Qué distancia recorre?**
> A) 12 millas · B) 36 millas · C) 42 millas · D) 48 millas
> Correcta: B. «Correcto: 6 nudos × 6 h = 36 millas». Las demás explican por qué falla cada distractor.
> Fuente: conversión de unidades náuticas · 1 nudo = 1 milla náutica por hora.

### Variedad real

5 semillas distintas, hasta 10 preguntas cada una: **40 generadas, 31 enunciados únicos, 9 aprobadas y 31 en cuarentena**. La cuarentena se debe sobre todo a duplicados y enunciados casi iguales entre lotes. El generador no se agota, pero tampoco aporta variedad: al cabo de unos días repetiría familias. No hay detección de huecos temáticos ni generación a partir de los exámenes analizados.

**Conclusión:** generador determinista, correcto y reproducible; originalidad limitada; sin IA; no aprende de los exámenes.

---

## 4. Auditor

Probado con 8 casos defectuosos construidos sobre una pregunta válida (`revision/auditoria/escenarios.mjs`):

| Caso | ¿Bloquea? | Método |
|---|---|---|
| Respuesta correcta alterada | Sí | recálculo numérico |
| Explicación de la correcta marcada como «No es correcto» | Sí | coherencia de marcadores |
| Dos opciones idénticas | Sí | comparación normalizada |
| Duplicado de una pregunta existente | Sí | similitud ≥ 0,82 |
| Fuente insuficiente («Apuntes») | Sí | longitud/patrón de fuente |
| Unidad fuera del temario | Sí | `unidadId` contra mapa |
| Cálculo alterado en una opción | Sí | recálculo |
| **Normativa caducada** (fecha 2015) | **No** | no existe comprobación |

Además: la contradicción se detecta por el prefijo «Correcto/No es correcto», no por el contenido; la ambigüedad solo se detecta si dos opciones son idénticas, no si dos son defendibles; el duplicado es de enunciado/opciones, no semántico; no hay verificación de vigencia normativa ni de correspondencia real con el temario más allá del identificador de unidad. **El auditor no entiende el contenido.** Bloquea errores mecánicos, no errores de conocimiento.

---

## 5. Publicación, cuarentena y reversión

- **«Publicada»** significa: incluida en `normativa/publicacion.json` e incorporada al bundle local `src/data/preguntas/generadas.json` por el CLI. En esta auditoría son 7, visibles en la web local. **No están en GitHub ni en la web pública**, porque no hubo commit, push ni despliegue.
- **Cuarentena:** 1 pregunta bloqueada en la generación real; no entra en el bundle.
- **Ruta alternativa:** `aplicarPublicacion(datos, [preguntaEnCuarentena])` la publica sin auditar. Comprobado. La protección existe solo en `scripts/motor.mjs`, no en el módulo. Cualquier script futuro que llame al publicador se salta la cuarentena.
- **Reversión:** funciona en datos aislados. Publicar dos lotes y revertir el último deja el primero intacto; una segunda reversión no borra más. El historial registra la operación. No hay reversión de archivo ni de estado.
- **Repetición:** publicar dos veces el mismo día no da «ya publicada», da «duplicado» y descarta el lote. El mensaje es engañoso.

---

## 6. Cifras reconciliadas

### Documentos: 386

Estado real del motor: **356 detectados + 27 verificados + 3 descargados = 386**.

El archivo nacional muestra **342 + 27 + 3 + 14 = 386** porque al emparejar exámenes convierte 14 plantillas/correcciones detectadas en «rectificado». Los 17 que faltaban en la suma 369 (342 + 27) son exactamente **3 verificado-metadatos + 14 rectificado**. No se perdió ningún documento; el problema es de nomenclatura.

**Fallo asociado:** esos 14 «rectificados» no tienen PDF (`paginas: null`), no están verificados y no son publicables. La etiqueta «rectificado» los presenta como si lo estuvieran. Debe renombrarse o exigir descarga previa.

- 30 documentos publicables.
- 24 parejas examen/plantilla.
- 3 parejas rectificadas.
- 27 verificados: 6 Andalucía, 4 Galicia, 17 DGMM.

### Preguntas: 1.025 no son 1.025

Al recontar por conjunto normalizado de las 4 opciones (independiente del prefijo del enunciado):

| Examen | Detectadas | Únicas | Repetidas | Nº máx. | Números imposibles |
|---|---|---|---|---|---|
| recreo noviembre 2026 | 234 | 134 | 100 | 983 | 8 |
| recreo junio 2026 | 69 | 48 | 21 | 45 | 0 |
| abril 2026 | 210 | 138 | 72 | 996 | 3 |
| noviembre 2025 | 234 | 143 | 91 | 45 | 0 |
| junio 2025 | 78 | 44 | 34 | 44 | 0 |
| recreo abril 2025 | 200 | 115 | 85 | 45 | 0 |
| **Total** | **1.025** | **622** | **403** | — | **11** |

Únicas globales (descontando además 6 repetidas entre exámenes): **615**.

Causa: `extraerPreguntas` acepta cualquier número seguido de espacio como inicio de pregunta. «14 segundos» o «983 milibares» abren un bloque falso que reutiliza las opciones de la pregunta real. De ahí los números 983 y 996 y los 403 duplicados. **Las estadísticas por unidad del panel (nomenclatura 204, teoría 181, etc.) no son válidas**: usan denominadores inflados y clasifican fragmentos. Hay que corregir el parser y reejecutar todo el análisis antes de usar cualquier porcentaje.

---

## 7. Fuentes: muestra real

14 fuentes comprobadas (`fuentes.json`): 11 responden 200; **Asturias, Cantabria y Melilla fallan** (`fetch failed`, reproducible). PDFs detectados: Galicia 219, Canarias 167, DGMM 92, Euskadi 15, Andalucía 1, Cataluña 1; Murcia, Valencia, Baleares, AEMET y BOE, 0 en el índice.

Murcia, Valencia y Baleares sí tienen 11–45 enlaces internos, pero el rastreador solo sigue **5 subpáginas** y no encuentra PDF directo: su cobertura está sin verificar. No puede afirmarse que el motor descubra todos los exámenes de una administración. La clasificación y el emparejamiento se comprobaron sobre los 24 pares; la detección de rectificaciones, sobre 3. Los límites (profundidad, 6 PDF por fuente, 20 MB) están en el código y se respetan.

---

## 8. Ejecuciones de prueba

Sobre datos simulados, sin tocar el banco (`escenarios.json`, 12/16):

| Escenario | Resultado |
|---|---|
| Ejecución normal | 2 documentos nuevos |
| Segunda sin cambios | 0 nuevos, sin duplicar ✔ |
| Fuente 404 | estado conservado y marcado `inaccesible` ✔ |
| Documento repetido | deduplicado ✔ |
| PDF nuevo en la misma URL | **no detectado**: conserva huella y bytes antiguos ✘ |
| 8 defectos del auditor | 7 bloqueados; normativa caducada no ✘ |
| Publicar cuarentena por ruta directa | **se publica** ✘ |
| Reversión y doble reversión | correctas ✔ |
| Estado corrupto | **se sustituye por vacío en silencio** ✘ |

No se ejecutó el pipeline completo `todo` contra las 19 fuentes en esta auditoría (habría requerido varios minutos y escrituras reales); sí se ejecutaron sus fases por separado y las pruebas anteriores. El workflow de GitHub no se puede ejecutar sin push: solo se auditó por inspección.

---

## 9. Seguridad y automatización

- **Permisos:** `motor.yml` usa `contents: read` e `issues: write`, pero no abre incidencias. Permiso sobrante. Los workflows antiguos usan `GITHUB_TOKEN` solo para incidencias.
- **Secretos:** ninguno en `engine/`, `scripts/` ni frontend; ninguna clave de IA. Correcto.
- **Frontend:** no lee variables de entorno salvo `import.meta.env.PROD` para el service worker. Sin claves expuestas.
- **URLs:** la descarga acepta cualquier `http(s)` enlazado desde una fuente (sin lista de dominios); el archivo solo admite dominios oficiales. Riesgo bajo en runners públicos, pero conviene limitar también la descarga.
- **Límites:** 20 MB por página/PDF, 6 PDF por fuente, 5 subpáginas, timeout 15 s, 2 reintentos con espera. Sin límite de duración total distinto del timeout del workflow (30 min).
- **Concurrencia:** el workflow tiene grupo de concurrencia; en local no hay bloqueo: dos ejecuciones simultáneas pueden pisar el estado.
- **Reversión:** solo de publicación, en local. No hay reversión automática si una actualización defectuosa entra en el banco.
- **Cache:** el workflow restaura el estado desde caché; una entrada más antigua que el repositorio puede retroceder el estado. No se validó contra el commit.
- **Programación:** `motor.yml` es diario y manual (`workflow_dispatch`), pero **no commitea ni publica**. El workflow semanal antiguo sigue siendo el único activo en `main`.
- **Escrituras:** no atómicas y sin copia de seguridad. El riesgo de corrupción es real.
- **Riesgo de actualización defectuosa:** alto mientras el publicador no verifique y el parser siga roto; el pipeline puede publicar preguntas mecánicamente válidas pero educativamente pobres.

---

## 10. Interfaz

Revisada en el navegador cloud real (no solo TypeScript/Vite), a 432 px de ancho:

- **`/inteligencia`**: carga, 4 tablas, cifras y estados; 0 violaciones axe WCAG A/AA; sin desbordamiento de página. La barra de navegación mide 1.224 px y requiere desplazamiento horizontal (último enlace «Mi progreso» fuera de pantalla al inicio). Es usable con scroll, pero no hay indicación visual.
- **`/adaptativo`**: estado vacío correcto («Todavía no hay datos»), diagnóstico de 11 unidades, botón visible. Al pulsar «Empezar práctica adaptativa» se abre configuración y, tras «Empezar el test», **10 preguntas reales** («Pregunta 1 de 10»), con opciones, comprobar, saltar, marcar y favoritos. 0 violaciones axe; sin desbordamiento.
- **No comprobado:** 375 px exactos, dispositivo móvil físico, lector de pantalla, modo oscuro en ambas páginas y flujo completo de 10 respuestas con guardado de progreso. El navegador disponible fija 432 px y no permite cambiar el viewport; no se hicieron capturas a 375.

Capturas: `capturas/panel-escritorio.png`, `capturas/adaptativo-quiz.png`.

---

## 11. Estado por capacidad

| Capacidad | Estado | Nota |
|---|---|---|
| Registro de fuentes | Verificada | 19 fuentes; 3 inaccesibles desde esta red |
| Investigación y descarga | Verificada con límites | profundidad 5; sin PDF en 3 webs |
| PDF y archivo | Verificada | extracción y clasificación reales |
| Emparejamiento y rectificaciones | Parcial | 24 pares, 3 rectificaciones; etiqueta engañosa |
| Analizador de exámenes | **Fallida** | 1.025 vs 615 únicas; parser a corregir |
| Estadística por unidades | **No válida** | depende del parser |
| Generador | Verificada como plantillas | sin IA; variedad baja |
| Originalidad | Parcial | sin copia oficial; misma familia que el banco |
| Auditor mecánico | Verificada | 7/8 defectos |
| Auditor semántico/normativo | **Pendiente** | no existe |
| Publicación | Parcial | ruta alternativa salta la cuarentena |
| Reversión | Verificada en aislado | no cubre estado/archivo |
| Interfaz | Parcialmente verificada | 432 px; falta 375 y flujo completo |
| GitHub Actions | Pendiente | no ejecutable sin push |
| Despliegue público | No realizado | 7 preguntas solo en local |

---

## 12. Fallos abiertos y prioridad antes de integrar

1. **Corregir `extraerPreguntas`** (números dentro del enunciado) y recontar; bloquear estadísticas hasta entonces.
2. **Hacer que el publicador audite** o impedir publicar sin un informe aprobado; probar la ruta alternativa.
3. **Escritura atómica + detección de JSON corrupto** (fallar en voz alta, no devolver vacío); bloqueo de ejecución.
4. **Detectar PDF reemplazado en la misma URL** (comparar bytes/huella al descargar, no solo la URL).
5. **No etiquetar como «rectificado»** un documento sin PDF; separar estado documental de emparejamiento.
6. **Quitar `issues: write`** o usarlo; revisar caché de estado contra el commit.
7. **Añadir comprobación de vigencia normativa** y revisión semántica antes de llamar «auditor» a esto.
8. **Ampliar variedad del generador** o limitar la publicación diaria; hoy 9 de 40 pasan.
9. **Corregir la navegación a 375 px** (scroll horizontal visible o menú).
10. Decidir qué significa «publicada» en el flujo remoto y separar generar / validar / integrar / desplegar.

---

## 13. Estado del repositorio

- Rama: `integracion/quinta-etapa`.
- HEAD: `0535110` (séptima etapa).
- `origin/main`: `4039a4b`.
- Diferencia: 32 commits por delante, 0 por detrás (sin push).
- Árbol: limpio salvo la evidencia de auditoría (`revision/auditoria/`), que se commitea aparte.
- Comprobaciones previas de la tanda: 213 tests en 21 archivos, `tsc` limpio, `vite build` correcto. En esta auditoría no se modificó código funcional.

**Recomendación:** no integrar todavía. La séptima etapa es una base real, pero primero deben cerrarse los puntos 1–5; sin ellos el motor puede publicar datos inflados o preguntas no auditadas. La rama independiente propuesta es el siguiente paso correcto una vez corregidos.
