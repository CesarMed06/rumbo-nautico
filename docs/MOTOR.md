# Motor autónomo de NAUTEMA

Documentación de la octava tanda. El motor investiga fuentes oficiales, mantiene el archivo,
analiza exámenes, genera preguntas originales y publica solo lo que supera un auditor.

El comando principal es `npm run motor`: ejecuta el pipeline completo sin publicar. La
publicación sigue siendo manual (`npm run motor:publicar`) y exige auditoría dentro de la
propia operación. El estado se escribe de forma atómica, con copia de seguridad y bloqueo.

## Principios

1. **No inventar.** Sin fuente verificable no hay pregunta publicada. Si falta un dato, se dice.
2. **Dos vías.** Lo verificado se publica; lo dudoso va a cuarentena y no se muestra.
3. **Sin claves en el navegador.** Todo el motor se ejecuta en Node o en GitHub Actions.
4. **Sin servicios de pago obligatorios.** El motor funciona con Node 20 y los paquetes del proyecto.
5. **Trazabilidad.** Cada documento, ejecución y publicación queda registrada con fecha y huella.
6. **Derechos.** De los documentos oficiales se guardan enlaces, metadatos y agregados. No se copia
   el contenido de los exámenes a la web.

## Arquitectura

```
registro de fuentes (19) ──► lista blanca por fuente y CDN autorizado
        │
        ▼
investigador ──► estado + cola de documentos + informe de rechazos
        │
        ▼
archivo nacional ──► estados, parejas cuestionario/plantilla, publicables
        │
        ▼
analizador ──► frecuencias, muestra, repetición y cobertura
        │
        ▼
base de conocimiento ──► hechos con fuente, referencia y evidencia
        │
        ▼
agente investigador ──► lagunas, cambios y propuestas con evidencia
        │
        ▼
generador ──► preguntas desde hechos comprobados
        │
        ▼
verificador ──► cálculo independiente, fuente, coherencia y duplicados
        │
        ▼
riesgo A/B/C ──► publicación automática desactivada
        │
        ▼
auditor (tarjetas antiguas) ──► aprobadas / cuarentena
        │
        ▼
publicador ──► banco publicado + historial reversible
        │
        ▼
panel /inteligencia y práctica adaptativa
```

## Módulos

| Archivo | Función |
| --- | --- |
| `engine/fuentes.mjs` | Valida el registro central y resume estados. |
| `engine/lib/red.mjs` | Descargas con lista blanca, bloqueo de destinos internos, control de redirecciones y límite de tamaño en flujo. |
| `engine/lib/cache-estado.mjs` | Valida y compara el estado del repositorio con el restaurado de la caché. |
| `engine/lib/pdf.mjs` | Lector de PDF sin dependencias: texto, páginas y metadatos. |
| `engine/lib/nombres.mjs` | Clasifica documentos por nombre y URL. |
| `engine/investigador.mjs` | Descubre PDF, descarga, compara y registra ejecuciones. |
| `engine/archivo.mjs` | Estados documentales, parejas y publicabilidad. |
| `engine/analizador.mjs` | Extrae preguntas para estadísticas internas y calcula tendencias. |
| `engine/conocimiento.mjs` | Tarjetas antiguas de conocimiento revisado. |
| `engine/conocimiento-verificado.mjs` | Base de hechos con fuente, referencia, evidencia y estados. |
| `engine/agente.mjs` | Agente que detecta lagunas y cambios, y propone con evidencia. |
| `engine/generador-conocimiento.mjs` | Genera preguntas desde hechos comprobados. |
| `engine/verificador.mjs` | Revisión semántica independiente de la pregunta. |
| `engine/riesgo.mjs` | Niveles A, B y C. Publicación automática desactivada. |
| `engine/ia/proveedor.mjs` | Proveedor compatible con OpenAI, desactivado por defecto. |
| `engine/ia/tareas.mjs` | Cinco tareas de IA con contrato de salida validado. |
| `engine/generador.mjs` | Genera preguntas originales con semilla reproducible. |
| `engine/auditor.mjs` | Comprobaciones deterministas y recálculo. |
| `engine/publicador.mjs` | Publicación, límite, huellas, historial y reversión. |
| `scripts/motor.mjs` | Interfaz de línea de comandos. |

## Comandos

```bash
npm run motor                        # pipeline completo: investigar, archivo, analizar, generar, auditar y panel
npm run motor:publicar               # publica lo aprobado, con auditoría interna y --confirmar
npm run motor:estado                 # resumen sin escribir nada
```

Para una fase suelta se puede llamar al CLI; `motor:todo` se conserva como alias:

```bash
node scripts/motor.mjs investigar --fuente dgmm-examenes --max 2
node scripts/motor.mjs archivo
node scripts/motor.mjs analizar
node scripts/motor.mjs conocimiento
node scripts/motor.mjs agente
node scripts/motor.mjs generar
node scripts/motor.mjs auditar
node scripts/motor.mjs estado-cache
node scripts/motor.mjs publicar --confirmar
node scripts/motor.mjs revertir --confirmar
node scripts/motor.mjs panel
```

Opciones: `--fuente id` (repetible), `--max N` y `--sin-descargas`.

## Descargas seguras

Cada URL pasa por `motivoDeBloqueo` antes de descargarse, y también cada salto de redirección.
Se bloquean `localhost`, dominios `.local`, IPv4 privadas, link-local, reservadas, multicast y la
dirección de metadatos `169.254.169.254`, incluida la forma decimal de una IPv4. No se aceptan
credenciales en la URL ni cambios de protocolo que no sean de HTTP a HTTPS.

Cada fuente autoriza su propio host y sus URL alternativas. Un CDN externo solo se acepta si la
fuente lo declara en `dominiosCdn`; hoy ocurre con `boe.es` y `ceuta.es`. El tamaño se comprueba por
la cabecera y mientras llega el cuerpo, y se corta al superar el límite. Cada rechazo se anota en el
informe de la pasada.

## Caché de estado

La caché de Actions es una optimización. Antes de usarla, el flujo copia el estado del repositorio,
compara fechas y esquema, y descarta la caché si es más antigua o si su última ejecución falló. Si
el pipeline se rompe, se recupera el estado anterior y se escribe `revision/motor/ultima-ejecucion.json`
con estado `fallida`. Nada de una pasada rota se guarda como válido.

## Conocimiento verificado

`normativa/conocimiento/hechos.json` contiene hechos, no tarjetas. Cada hecho declara unidad,
titulaciones, concepto, enunciado, valor o regla, organismo, título, referencia exacta, URL, páginas,
fragmento de evidencia, huella del fragmento, fechas de consulta y revisión, territorio, jurisdicción,
estado y riesgo.

Estados: `comprobado`, `pendiente`, `historico`, `sustituido` y `contradictorio`. Solo los
comprobados se usan para generar. La huella es la del fragmento citado, no la del PDF completo, y la
validación falla si la evidencia no coincide con la huella.

Los primeros hechos vienen del anexo del Real Decreto 2032/2009 (milla náutica y nudo) y de la regla
14 del RIPA publicado en el BOE. El RIPA queda marcado como riesgo alto.

## Proveedores de IA

La IA está desactivada por defecto. Se configura solo con variables de entorno:
`NAUTEMA_IA_PROVEEDOR`, `NAUTEMA_IA_BASE_URL`, `NAUTEMA_IA_MODELO`, `NAUTEMA_IA_CLAVE`,
`NAUTEMA_IA_TIMEOUT_MS`, `NAUTEMA_IA_MAX_TOKENS`, `NAUTEMA_IA_MAX_PETICIONES` y
`NAUTEMA_IA_TEMPERATURA`.

Proveedores admitidos: `openai`, `compatible` (cualquier API compatible con OpenAI) y `local` para
desarrollo. En GitHub Actions no se usa el modo local: depende de un equipo encendido. La clave
nunca se escribe en un informe ni se envía al navegador. El registro
`normativa/conocimiento/proveedores-ia.json` no copia precios: obliga a confirmarlos con el
proveedor.

Las cinco tareas (generar, clasificar, revisar, contradicciones y originalidad) devuelven JSON con
forma fija y se validan. Si no hay proveedor, fallan con un motivo y el motor sigue por la vía
determinista. El contenido externo se envuelve entre etiquetas y se trata como dato, nunca como
orden.

## Agente investigador

`engine/agente.mjs` compara el archivo, el temario y los hechos. Detecta unidades sin cobertura,
documentos que cambian de versión, ruido documental y contenido de riesgo alto. Cada propuesta
incluye la evidencia que la justifica y marca si necesita revisión humana.

## Registro de fuentes

`normativa/registro-fuentes.json` contiene 19 fuentes: DGMM, las 17 comunidades, Ceuta, Melilla,
BOE, AEMET, Salvamento Marítimo, Puertos del Estado e Instituto Hidrográfico.

Cada fuente declara organismo, territorio, categorías, titulaciones, URL principal y alternativas,
método, frecuencia, estado, fiabilidad, huella y `analisisTexto`. **Una fuente localizada no es un
documento verificado.** El estado real lo escribe el investigador en `normativa/motor-estado.json`.

`analisisTexto` solo está activo en la DGMM y significa: usar el texto para estadísticas internas,
sin reproducir enunciados. El resto de fuentes queda en `false` hasta revisar sus condiciones.

## Estados

- Documento: `detectado`, `descargado`, `verificado`, `inaccesible`, `desaparecido`.
- Archivo: `detectado`, `verificado-contenido`, `verificado-metadatos`, `emparejado`, `rectificado`,
  `provisional`, `pendiente`, `inaccesible`, `desaparecido`.

Un fallo de red no actualiza la huella ni la fecha de última comprobación correcta. Un documento que
deja de aparecer se conserva como `desaparecido` hasta que una persona confirme la retirada.

## Emparejamiento

Dos documentos se emparejan si coinciden año, mes (cuando existe), titulación, módulo y modelo,
deducidos del nombre y la ruta. Si hay una corrección en el grupo, la plantilla se marca
`rectificado`. Una plantilla puede ser común a dos módulos, como ocurre en Galicia con Patrón de
Yate.

## Analizador

`analisis/mapa-conceptos.json` asigna patrones a cada unidad. El analizador:

1. Extrae preguntas numeradas con cuatro opciones del texto del PDF.
2. Clasifica cada pregunta por la unidad con más coincidencias ponderadas.
3. Publica solo agregados: recuentos, cobertura, antigüedad y confianza.

Fórmula de confianza (0–100):

```
0,5 × presencia en documentos
+ 0,3 × min(1, apariciones / 10)
+ 0,2 × frescura (1 si ≤ 18 meses; 0,6 si ≤ 36; 0,3 si más)
```

Nivel `alta` exige confianza ≥ 70 y al menos 6 documentos. Con menos de 4 documentos o menos de
20 preguntas, el informe declara **datos insuficientes** y no presenta tendencias.

Los huecos comparan la cuota de una unidad en los exámenes con su cuota en el banco propio. Una
frecuencia no es una predicción y la web lo dice junto a cada tabla.

## Muestra y repetición

`analisis/tendencias.json` incluye ahora `muestra` (documentos, modelos, convocatorias y territorios)
y `repeticion`. La repetición literal cuenta preguntas idénticas entre documentos; la de valores
cuenta las que comparten las mismas cifras. No se guarda ningún enunciado: solo huellas cortas.

El archivo declara `esProbabilidad: false` y una advertencia. Un recuento de seis documentos no es
una probabilidad para toda España, y el panel lo dice con esas palabras.

## Generador desde hechos

`engine/generador-conocimiento.mjs` construye cada pregunta a partir de un hecho comprobado. El
cálculo se hace con código; la pregunta guarda los identificadores de los hechos, la referencia y la
URL de la fuente. Los tipos son conceptual, cálculo y aplicación de regla. Se genera una pregunta por
hecho y plantilla, con cifras y contexto distintos.

Se descarta una pregunta si se parece demasiado al banco (≥ 0,82) o si repite la misma estructura y
las mismas cifras que otra del lote.

## Generador de tarjetas (legado)

Cada tarjeta de `engine/conocimiento.mjs` declara unidad, titulaciones, conceptos, dificultad,
fuente, referencia y una función `generar(rng)` que **calcula** la respuesta. La semilla se deriva
del día y de la tarjeta, así que la misma ejecución produce la misma pregunta.

Solo las tarjetas con `revisado: true` pueden publicarse. En esta tanda son siete tarjetas de
cálculo y conversión (distancia, tiempo, millas, escala, consumo, rumbo recíproco y velocidad
media). La tarjeta de vuelta encontrada del RIPA está sin revisar y va siempre a cuarentena: afecta
a seguridad y debe contrastarse con el texto vigente.

Tope: 2 preguntas por tarjeta y 10 por ejecución. El generador descarta enunciados con similitud
≥ 0,82 frente al banco.

## Auditor

Comprueba, sin usar la confianza que declara el generador:

- cuatro opciones distintas, sin cifras repetidas y sin trampas del tipo «todas las anteriores»;
- una sola explicación marcada «Correcto», en la posición correcta;
- fuente verificable y explicación general suficiente;
- **recálculo**: regenera la pregunta con su semilla y compara enunciado, opciones, respuesta y fuente;
- unidad existente en el mapa de conceptos;
- duplicados semánticos frente al banco;
- tarjeta revisada; si no, cuarentena.

Cualquier error bloquea la publicación. Los avisos no bloquean, pero se revisan.

## Verificador

`engine/verificador.mjs` no confía en el generador. Recalcula por su cuenta cada cifra, comprueba que
la respuesta marcada coincide con el hecho citado, que la URL y la referencia existen en la base,
que la evidencia no está manipulada, que la normativa sigue vigente y que no hay ambigüedad,
distractores absurdos ni duplicados semánticos. Un cálculo que no se puede comprobar va a cuarentena.

## Niveles de riesgo

- **A**: cálculo o concepto con un hecho comprobado de riesgo bajo. Podría publicarse solo cuando el
  sistema lo demuestre, pero la publicación automática está desactivada.
- **B**: contenido correcto que necesita revisión humana.
- **C**: cuarentena por seguridad, contradicción, ambigüedad o evidencia insuficiente.

`puedePublicarAutomaticamente` devuelve siempre `permitido: false` en esta tanda, con el motivo.

## Publicación

`publicar` simula por defecto. Con `--confirmar`:

1. vuelve a auditar las candidatas;
2. omite las ya publicadas y respeta el límite de 400;
3. escribe `src/data/preguntas/generadas.json`;
4. añade una operación a `publicacion/historial.json` con totales y huellas antes/después;
5. actualiza el resumen del panel.

`revertir --confirmar` quita las preguntas de la última publicación y deja otra operación en el
historial. La app carga el banco generado desde JSON: no hay que recompilar las preguntas escritas a
mano.

**No hay publicación real en `main` ni despliegue en esta tanda.** El flujo de GitHub Actions
ejecuta el motor, guarda artefactos y no hace commit. Para activarlo hace falta autorización
expresa y un paso de commit protegido.

## Adaptación al estudiante

`src/services/adaptativo.ts` calcula el dominio por unidad con el historial local:

```
dominio = (aciertos − 0,25 × respuestas) / (0,75 × respuestas)
```

Necesita 5 respuestas para dar nivel y 12 para confianza alta. La selección pondera más las
unidades débiles, las preguntas falladas y las no vistas recientemente. Todo ocurre en el navegador;
no se envía nada.

## Automatización y coste

`.github/workflows/motor.yml` se ejecuta a diario: investiga, archiva, analiza, genera, audita y
sube informes como artefacto. No publica ni modifica el repositorio.

- **GitHub Actions:** incluido en el plan gratuito; en repositorios públicos, los minutos de
  ejecución estándar no se cobran. El trabajo tiene un límite de 30 minutos y usa caché para el
  estado.
- **Vercel:** el plan gratuito sirve un sitio estático con límites de ancho de banda y builds. Esta
  tanda no despliega.
- **APIs de IA:** desactivadas por defecto. Si se configuran, el gasto depende del proveedor y del
  plan; no se supone uso gratuito ilimitado y el registro obliga a confirmar precios y límites. El
  motor funciona sin ninguna clave.
- **Dependencias nuevas:** ninguna. El lector de PDF usa `node:zlib`.
- **Caché:** optimización con validación de esquema, fecha y huella. Nunca sustituye al estado del
  repositorio si es más antiguo o si viene de una pasada fallida.

## Límites actuales

- El análisis de texto solo está activo en la DGMM. Las comunidades quedan como metadatos hasta
  revisar sus condiciones.
- La clasificación llega a unidad, no a concepto fino. Las preguntas mezcladas de la DGMM no se
  separan por titulación en las estadísticas.
- Tres fuentes siguen inaccesibles desde la red del proyecto: Asturias, Cantabria y Melilla.
- La base de conocimiento tiene siete hechos comprobados y una plantilla por hecho. La variedad es
  limitada: ampliarla exige más hechos con fuente, no más plantillas sobre los mismos datos.
- La IA no se ha probado contra un proveedor real en esta tanda: no hay clave. Las pruebas usan un
  servidor simulado.
- El clasificador y el detector de contradicciones con IA existen como tarea, pero no se ejecutan en
  el pipeline diario porque no hay proveedor configurado.
- Playwright no se pudo ejecutar en la máquina de desarrollo de esta tanda.

## Cómo añadir una fuente

1. Añádela a `normativa/registro-fuentes.json` con todos los campos.
2. Ejecuta `node scripts/motor.mjs fuentes`.
3. Ejecuta `node scripts/motor.mjs investigar --fuente nueva`.
4. Revisa `revision/motor/informe.md` y la cola.
5. No actives `analisisTexto` sin comprobar las condiciones de uso.

## Cómo añadir un hecho verificado

1. Localiza la norma o el documento oficial y el artículo exacto.
2. Copia el fragmento que demuestra el hecho en `evidencia`.
3. Rellena `normativa/conocimiento/hechos.json` con todos los campos y calcula `huellaDocumento` con
   `huellaEvidencia` (SHA-256 del fragmento).
4. Deja `estadoVerificacion: "pendiente"` hasta que una persona contraste el fragmento.
5. Si el hecho alimenta preguntas, añade una plantilla en `engine/generador-conocimiento.mjs` y
   ejecuta `node scripts/motor.mjs conocimiento`.
6. Revisa `revision/motor/conocimiento.md`: candidatas, niveles y motivos de rechazo.

## Cómo añadir una tarjeta de conocimiento (legado)

1. Copia una tarjeta de `engine/conocimiento.mjs`.
2. Escribe fuente y referencia verificables.
3. Calcula la respuesta en código y genera cuatro opciones distintas.
4. Deja `revisado: false` hasta que una persona contraste el contenido.
5. Ejecuta `node scripts/motor.mjs generar` y revisa la auditoría.
