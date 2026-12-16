# Motor autónomo de NAUTEMA

Documentación de la décima tanda. El motor investiga fuentes oficiales, mantiene el archivo,
analiza exámenes, verifica en línea sus fuentes de conocimiento, genera preguntas originales
y, si se activa un proveedor, ejecuta tareas de IA dentro del pipeline. La publicación sigue
siendo manual y la publicación automática está desactivada.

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
base de conocimiento ──► hechos v2: huella del documento + huella del fragmento
        │
        ├──► verificación en línea ──► fragmento, referencia, vigencia y consolidación
        ├──► mapa de titulaciones ──► cobertura honesta y lagunas por unidad
        │
        ▼
agente investigador ──► lagunas, cambios y propuestas con evidencia
        │
        ▼
generador determinista ──► preguntas desde hechos comprobados
        │
        ├──► IA opcional (5 tareas, límites y registro) ──► propuestas y revisión
        │
        ▼
verificador ──► cálculo independiente, fuente, coherencia, vigencia y duplicados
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
| `engine/lib/red.mjs` | Descargas seguras: IPv4/IPv6 normalizadas, IP literales bloqueadas salvo autorización exacta, DNS resuelto, redirecciones validadas y límite de tamaño en flujo. |
| `engine/descargas.mjs` | Política de descarga heredada de la fuente; si no hay fuente o política, no se descarga. |
| `engine/lib/cache-estado.mjs` | Valida y compara el estado del repositorio con el restaurado de la caché. |
| `engine/lib/pdf.mjs` | Lector de PDF sin dependencias: texto, páginas y metadatos. |
| `engine/lib/nombres.mjs` | Clasifica documentos por nombre y URL. |
| `engine/investigador.mjs` | Descubre PDF, descarga, compara y registra ejecuciones. |
| `engine/archivo.mjs` | Estados documentales, parejas y publicabilidad. |
| `engine/analizador.mjs` | Extrae preguntas para estadísticas internas y calcula tendencias. |
| `engine/conocimiento.mjs` | Tarjetas antiguas de conocimiento revisado. |
| `engine/conocimiento-verificado.mjs` | Base v2 de hechos con huella del documento, huella del fragmento, referencia, fechas, vigencia y estados. |
| `engine/verificacion-fuentes.mjs` | Verificación en línea: descarga el documento oficial y comprueba consolidación, vigencia, huella, referencia y fragmento. |
| `engine/mapa-conocimiento.mjs` | Matriz nacional LN/PNB/PER/PY/CY con cobertura léxica, lagunas, riesgo y fuentes necesarias. |
| `engine/agente.mjs` | Agente que detecta lagunas y cambios, y propone con evidencia. |
| `engine/generador-conocimiento.mjs` | Genera preguntas deterministas desde hechos comprobados con plantillas por hecho. |
| `engine/verificador.mjs` | Revisión semántica independiente de la pregunta. |
| `engine/riesgo.mjs` | Niveles A, B y C. Publicación automática desactivada. |
| `engine/ia/proveedor.mjs` | Proveedor compatible con OpenAI, desactivado por defecto, con validación de `baseUrl`, límites y bloqueo de redirecciones. |
| `engine/ia/tareas.mjs` | Cinco tareas de IA con contrato de salida validado y neutralización de etiquetas externas. |
| `engine/ia/motor-ia.mjs` | Integración de las cinco tareas en el pipeline, con estados, consumo, errores y propuestas separadas. |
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
node scripts/motor.mjs verificar-conocimiento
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
dirección de metadatos `169.254.169.254`, y sus equivalentes IPv6 (loopback, link-local, única local,
multicast, IPv4 mapeada). Se normalizan formatos alternativos de IPv4 (decimal, octal, hexadecimal
y partes abreviadas) y de IPv6 (zona, `::`, IPv4 incrustada).

**Ninguna IP literal se acepta por defecto**, sea IPv4 o IPv6 pública. Solo se admite si la dirección
exacta figura en la lista blanca. Una IPv6 literal ya no puede saltarse la lista, que es el defecto
corregido en esta tanda. No se aceptan comodines, credenciales en la URL ni cambios de protocolo que
no sean de HTTP a HTTPS. La lista blanca usa dominios concretos y sin comodines; un dominio autorizado
no cubre un subdominio de otro dominio ni un host que solo lo contenga como sufijo (`www.boe.es.evil.org`).

Cuando se usa la red real, antes de cada petición se resuelve el DNS del host y se rechaza si alguna
dirección es privada, local o reservada. Cada fuente autoriza su propio host y sus URL alternativas;
un CDN externo solo se acepta si la fuente lo declara en `dominiosCdn`. El tamaño se comprueba por la
cabecera y mientras llega el cuerpo. Cada rechazo se anota en el informe de la pasada.

**Límite conocido de DNS rebinding:** la resolución y `fetch` son dos operaciones distintas; `fetch`
no permite fijar la dirección IP resuelta. Entre la comprobación DNS y la conexión queda una ventana
teórica en la que un DNS malicioso podría cambiar la respuesta. Se mitiga resolviendo en cada salto y
bloqueando IP literales, pero cerrar del todo esa ventana exigiría un cliente HTTP que conecte a la IP
validada con el SNI del host. Se documenta como limitación abierta.

Todas las descargas de documentos heredan la política de su fuente con `engine/descargas.mjs`. Si no
se puede determinar la fuente o su política, el documento no se descarga. Esto incluye la segunda
descarga de PDF que hace `comandoAnalizar`; una prueba comprueba que ese comando usa
`descargarDocumentoAnalisis` y no una descarga directa.

## Caché de estado

La caché de Actions es una optimización. Antes de usarla, el flujo copia el estado del repositorio,
compara fechas y esquema, y descarta la caché si es más antigua o si su última ejecución falló. Si
el pipeline se rompe, se recupera el estado anterior y se escribe `revision/motor/ultima-ejecucion.json`
con estado `fallida`. Nada de una pasada rota se guarda como válido.

## Conocimiento verificado

`normativa/conocimiento/hechos.json` (versión 2) contiene hechos, no tarjetas. Cada hecho declara
unidad, titulaciones, concepto, enunciado, origen, organismo, título, referencia exacta, URL, fechas
de descarga, consulta y revisión, fecha de consolidación, versión, estado de vigencia, método de
extracción, territorio, jurisdicción, estado y riesgo.

Procedencia separada:

- `huellaDocumento`: SHA-256 del texto normalizado del documento oficial completo (para el BOE, el
  bloque `#textoxslt`; para AEMET, `.texto_normal`).
- `huellaFragmento`: SHA-256 del fragmento citado (`evidencia`).
- Los hechos `norma` y `definicion` exigen ambas huellas, `evidencia`, `fechaDescarga`,
  `metodoExtraccion`, `fechaConsolidacion` y `estadoVigencia`.
- Los hechos `formula-derivada` y `calculo` son fórmulas derivadas: no llevan cita literal, llevan
  `dependeDe` y `derivacion`, y no se presentan como frases del Real Decreto.

Estados: `comprobado`, `pendiente`, `historico`, `sustituido` y `contradictorio`. Solo los
comprobados se usan para generar. La huella del fragmento, por sí sola, no demuestra procedencia:
`engine/verificacion-fuentes.mjs` descarga el documento oficial y falla si la URL no es autorizada,
si el documento no se puede descargar, si la fecha de consolidación o la huella del documento han
cambiado, si la norma figura derogada, si la referencia no se localiza o si el fragmento no aparece
literalmente. Un hecho que falla se degrada a `pendiente` en memoria y no se usa.

Base actual: **50 hechos** (47 literales y 3 derivados) de seis documentos oficiales: Real Decreto
2032/2009 (unidades), RIPA (reglas 5, 6, 7, 8, 13, 14, 15, 16, 17, 18, 34, 35 y 36), Real Decreto
875/2014 (definiciones, títulos, atribuciones, edad, examen PNB y VHF), Real Decreto 339/2021
(zonas de navegación, chalecos, aros, bengalas, extintores, fondeo y material náutico), Real Decreto
1835/1983 (balizamiento de la Región A) y la página de interpretación de la predicción marítima de
AEMET. Las fechas de consolidación se leen del propio documento en cada verificación.

`engine/mapa-conocimiento.mjs` cruza el temario oficial del anexo II del RD 875/2014 con los hechos
comprobados. La matriz tiene 5 titulaciones y 26 unidades (LN 1, PNB 6, PER 11, PY 4, CY 4) con
conceptos, hechos, fuentes oficiales necesarias, riesgo y lagunas. La cobertura es una coincidencia
léxica transparente y **nunca** se declara completa; no mezcla unidades de titulaciones con temarios
distintos.

## Proveedores de IA

La IA está desactivada por defecto. Se configura solo con variables de entorno:
`NAUTEMA_IA_PROVEEDOR`, `NAUTEMA_IA_BASE_URL`, `NAUTEMA_IA_MODELO`, `NAUTEMA_IA_CLAVE`,
`NAUTEMA_IA_TIMEOUT_MS`, `NAUTEMA_IA_MAX_TOKENS`, `NAUTEMA_IA_MAX_TOKENS_TOTALES`,
`NAUTEMA_IA_MAX_PETICIONES`, `NAUTEMA_IA_MAX_RESPUESTA_BYTES` y `NAUTEMA_IA_TEMPERATURA`.

Proveedores admitidos: `openai`, `compatible` y `local` para desarrollo. Validación de `baseUrl`:
- `openai`: solo `https://api.openai.com` (sin puerto no estándar, sin credenciales, query ni fragmento).
- `compatible`: solo `https`, nombre de dominio completo y público; prohibidas las IP literales,
  `localhost`, `.local`, `.internal`, credenciales y query.
- `local`: solo loopback (`localhost`, `127.0.0.1` o `::1`), con HTTP o HTTPS.

Antes de cada petición se comprueba el DNS resuelto cuando se usa red real. Las redirecciones se
bloquean con `redirect: 'error'` y se comprueba que el origen de la respuesta sea el configurado;
la clave nunca se envía a otro origen. Límites por ejecución: peticiones, tokens por respuesta,
tokens totales, tamaño de respuesta y timeout. El estado público del panel muestra proveedor, modelo,
host, límites y consumo, nunca la clave. El registro `normativa/conocimiento/proveedores-ia.json` no
copia precios: obliga a confirmarlos con el proveedor.

`engine/ia/motor-ia.mjs` ejecuta realmente las cinco tareas dentro de `comandoConocimiento`:
1. Generación de preguntas desde hechos comprobados (`origenGeneracion: "ia"`, `tipoGeneracion: "ia-asistida"`).
2. Clasificación de documentos y fragmentos en unidades del temario.
3. Revisión semántica de las candidatas (primero las de IA; las deterministas se copian sin modificar).
4. Detección de contradicciones frente a hechos pendientes o propuestos.
5. Evaluación de originalidad de las preguntas asistidas por IA.

Estados de IA en el panel: `desactivada`, `disponible`, `limitada` (cuota, tokens, tamaño o tiempo)
y `fallida` (clave incorrecta, red, contrato inválido). Cualquier fallo se registra y el pipeline
continúa por la vía determinista. Las respuestas inválidas se descartan. La IA no añade hechos
verificados: las contradicciones y los hechos nuevos quedan como propuestas separadas de la base.
El contenido externo se envuelve entre etiquetas `<externo>` y neutraliza etiquetas de cierre o de rol
maliciosas antes de enviarse.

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

`engine/generador-conocimiento.mjs` (v3.0.0) construye cada pregunta determinista a partir de un
hecho comprobado. El cálculo se hace con código; la pregunta guarda hechos, fuente, referencia, URL,
fecha de verificación, `origenGeneracion: "determinista"`, `tipoGeneracion: "plantilla"` y
`modeloIA: null`. Los tipos son conceptual, cálculo y aplicación de regla. Cada hecho tiene hasta dos
plantillas con contextos, opciones y explicaciones por opción distintas; hay 55 plantillas para 50
hechos. Las preguntas de IA se etiquetan como `origenGeneracion: "ia"`, nunca llevan nivel A y sus
opciones numéricas sin recálculo verificable van a cuarentena.

Se descarta una pregunta si se parece demasiado al banco (≥ 0,82) o si repite la misma estructura y
las mismas cifras que otra del lote. Los distractor se generan con cuidado para no producir opciones
repetidas; no se generan cien variantes cambiando solo los números.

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

`engine/verificador.mjs` no confía en el generador. Recalcula por su cuenta los cálculos (millas,
nudos, distancia/velocidad/tiempo, fondeo 5 × eslora, cadena, bengalas por zona, extintores por
eslora, zonas de navegación, examen PNB y canal VHF 16) y comprueba que la respuesta marcada coincide
con el hecho citado. Valida que la URL del hecho es oficial, que `huellaFragmento` coincide con la
evidencia, que un hecho derivado declara dependencias comprobadas y `derivacion`, que el hecho está
vigente y comprobado, que la explicación por opción es coherente y que no hay ambigüedad, distractores
absurdos ni duplicados semánticos. Una revisión de IA negativa, una pregunta de IA con opciones
numéricas no recalculables o un cálculo no comprobable van a cuarentena.

## Niveles de riesgo

- **A**: cálculo o concepto determinista con un hecho comprobado de riesgo bajo. Podría publicarse
  solo cuando el sistema lo demuestre, pero la publicación automática está desactivada. Una pregunta
  asistida por IA nunca es nivel A.
- **B**: contenido correcto que necesita revisión humana, incluidas todas las preguntas asistidas por IA.
- **C**: cuarentena por seguridad, normativa de navegación, contradicción, ambigüedad, revisión de IA
  negativa, evidencia insuficiente o hecho no vigente.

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
- La base de conocimiento tiene 50 hechos comprobados y 55 plantillas; la cobertura sigue siendo
  parcial: faltan maniobras, emergencias, meteorología avanzada, navegación astronómica y CY.
- La IA no se ha probado contra un proveedor real en esta tanda: no hay clave. Las pruebas usan
  clientes y servidores simulados. Queda pendiente medir coste real y latencia.
- La clasificación de documentos en el pipeline depende de la cola de documentos y solo se ejecuta si
  hay proveedor; sin proveedor el panel la muestra como omitida.
- Fuentes con error de red en la pasada real: las que ya eran inaccesibles desde esta máquina
  (Asturias, Cantabria, Melilla y otras). IHM sigue fallando por TLS y no se usa como fuente.
- La ventana teórica de DNS rebinding está documentada y no se elimina del todo.
- Playwright no se pudo ejecutar en la máquina de desarrollo: Chromium no arranca por bibliotecas
  ausentes. CI instala Chromium en Ubuntu.

## Cómo añadir una fuente

1. Añádela a `normativa/registro-fuentes.json` con todos los campos.
2. Ejecuta `node scripts/motor.mjs fuentes`.
3. Ejecuta `node scripts/motor.mjs investigar --fuente nueva`.
4. Revisa `revision/motor/informe.md` y la cola.
5. No actives `analisisTexto` sin comprobar las condiciones de uso.

## Cómo añadir un hecho verificado

1. Localiza la norma o el documento oficial consolidado y el artículo, regla o sección exactos.
2. Copia el fragmento literal que demuestra el hecho en `evidencia`.
3. Calcula `huellaDocumento` con `huellaTexto(extraerDocumentoOficial(html, metodo).texto)` y
   `huellaFragmento` con `huellaEvidencia(evidencia)`. No uses la huella del fragmento como si fuera
   la del documento.
4. Rellena todos los campos del esquema v2, incluida `fechaConsolidacion`, `version`, `metodoExtraccion`,
   `fechaDescarga`, `fechaConsulta`, `fechaRevision` y `estadoVigencia`.
5. Ejecuta `node scripts/motor.mjs verificar-conocimiento` para verificar en línea la base. Si el
   hecho no se verifica, queda `pendiente` y no se usa.
6. Si el hecho alimenta preguntas, añade una plantilla en `engine/generador-conocimiento.mjs` y
   ejecuta `node scripts/motor.mjs conocimiento`; revisa `revision/motor/conocimiento.json` y el panel.
7. Para un hecho derivado, no copies una cita: añade `dependeDe` y `derivacion`, y comprueba que las
   dependencias estén comprobadas.

## Cómo añadir una tarjeta de conocimiento (legado)

1. Copia una tarjeta de `engine/conocimiento.mjs`.
2. Escribe fuente y referencia verificables.
3. Calcula la respuesta en código y genera cuatro opciones distintas.
4. Deja `revisado: false` hasta que una persona contraste el contenido.
5. Ejecuta `node scripts/motor.mjs generar` y revisa la auditoría.
