# NAUTEMA — Novena tanda: inteligencia real y base segura

Fecha: 10 de diciembre de 2026. Rama `integracion/quinta-etapa`.
Base de salida: `c4105e8`. Sin merge a `main`, sin despliegue y con la publicación
automática desactivada.

Cada apartado indica **verificado**, **parcialmente verificado** o **pendiente**. Solo se declara
verificado lo que se ha ejecutado y comprobado en esta máquina.

---

## 1. Resumen

- Descargas con lista blanca, bloqueo de destinos internos, control de redirecciones y límite de
  tamaño en flujo: **verificado** con 14 pruebas y una pasada real.
- Caché de Actions que no retrocede el estado: **verificado** en pruebas; **pendiente** en Actions,
  porque el flujo diario solo corre en la rama predeterminada.
- Base de conocimiento con 7 hechos comprobados, fuente oficial, referencia y fragmento citado:
  **verificado**.
- Proveedor de IA desactivado por defecto, con límites y tareas con contrato: **parcialmente
  verificado**. Probado con un servidor simulado; no con un proveedor real, porque no hay clave.
- Agente investigador que detecta lagunas y cambios y propone con evidencia: **verificado** en local.
- Generador desde hechos: **verificado**, con 4 candidatas nuevas y 4 verificadas. La variedad sigue
  siendo limitada.
- Verificador semántico con cálculo independiente: **verificado**, incluidos ejemplos falsos.
- Niveles A/B/C con publicación automática desactivada: **verificado**.
- Analizador con muestra y repetición, sin llamar probabilidad a un recuento: **verificado**.
- Panel con estado real de IA, conocimiento, agente y muestra: **parcialmente verificado**. El build
  pasa; no se ha visto en navegador porque Chromium no arranca en esta máquina.

---

## 2. Fase 1. Descargas seguras — verificado

`engine/lib/red.mjs` incorpora:

- Lista blanca por fuente, con host principal y URL alternativas; CDN solo si la fuente lo declara.
  `boe.es` está autorizado en DGMM, Euskadi y Canarias; `ceuta.es` en Ceuta.
- Bloqueo de `localhost`, `.local`, IPv4 privadas, link-local, reservadas, multicast y metadatos
  (`169.254.169.254`), también en forma decimal (`2130706433`).
- Bloqueo de IPv6 local, única local, link-local y multicast.
- Rechazo de credenciales incrustadas y de protocolos distintos de HTTPS.
- Redirecciones seguidas a mano, máximo 5, validando cada salto; se prohíbe el cambio de protocolo.
- Tamaño comprobado por `content-length` y mientras llega el cuerpo, con corte inmediato.
- Registro de cada rechazo en el informe de la pasada.

Pruebas: `engine/lib/red-segura.test.mjs`, 14 casos. La pasada real terminó con 13 fuentes
accesibles y 6 con error de red; no hubo rechazos de seguridad porque los hosts son públicos.

## 3. Fase 1. Persistencia de Actions — parcialmente verificado

`engine/lib/cache-estado.mjs` valida esquema, campos, fecha y huella. `estado-cache` compara el
estado del repositorio con el restaurado de la caché y se queda con el más reciente; descarta una
caché cuya última ejecución falló.

Si el pipeline se rompe, `scripts/motor.mjs` recupera el estado y la cola anteriores y escribe
`revision/motor/ultima-ejecucion.json` con estado `fallida`. Cada fase deja además su informe en
`revision/motor/ejecuciones/`.

Pruebas: 7 casos. No se ha ejecutado en GitHub Actions en esta tanda: un evento `schedule` solo
corre en la rama predeterminada y el flujo no se ha lanzado a mano desde la interfaz.

## 4. Fase 2. Conocimiento verificado — verificado

`normativa/conocimiento/hechos.json` contiene 7 hechos, todos `comprobado`: 6 de riesgo bajo y 1 de
riesgo alto. Cada uno tiene unidad, titulaciones, concepto, enunciado, valor o fórmula, organismo,
título, referencia, URL, páginas, evidencia, huella del fragmento, fechas, territorio, jurisdicción,
estado y riesgo.

Fuentes usadas:

- Real Decreto 2032/2009, anexo de unidades legales: `1 M = 1852 m` y `1 kn = (1852/3600) m/s`.
- RIPA, regla 14, en el BOE-A-1977-15605: «cada uno de ellos caerá a estribor…».

La validación falla si la evidencia no coincide con la huella, si falta una referencia o si un hecho
sustituido no indica su sustituto. Solo se generan preguntas con hechos comprobados.

Pruebas: 7 casos, incluida la manipulación de una evidencia.

## 5. Fase 3. Proveedores de IA — parcialmente verificado

Interfaz común para cinco tareas: generación, clasificación, revisión semántica, contradicciones y
originalidad. Admite `openai`, cualquier API compatible con OpenAI y un servidor local de desarrollo.
Sin variables de entorno no hay ninguna llamada.

Límites: tiempo por petición, máximo de tokens, máximo de peticiones por ejecución y temperatura. El
estado público nunca incluye la clave. El contenido externo se envuelve y se trata como dato, no como
orden.

Pruebas: 16 casos con servidor simulado (desactivada, sin clave, 401, 429, tiempo agotado, respuesta
mal formada, cuota, JSON con valla y hecho inventado). **No se ha probado con un proveedor real ni se
ha medido un coste real.**

## 6. Fase 4. Agente investigador — verificado en local

`engine/agente.mjs` compara archivo, temario y hechos. En la pasada real: **68 hallazgos y 14
propuestas**. Tipos detectados: 14 unidades sin hechos, 1 aviso de ruido documental, 52 documentos
recientes y 1 contenido de riesgo alto.

Las propuestas llevan evidencia (URL, huella o referencia) y marcan si necesitan revisión. El texto
externo se sanea: las órdenes encontradas en páginas se sustituyen por «[texto descartado]».

## 7. Fase 5. Generador inteligente — verificado, variedad limitada

`engine/generador-conocimiento.mjs` genera desde hechos con tres tipos (conceptual, cálculo y
aplicación de regla), calcula con código y varía cifras y contexto. Cada pregunta guarda hechos,
referencia, URL, riesgo y fechas.

Pasada real: 7 hechos, **4 candidatas** y **3 descartadas** por parecido con el banco propio. Las 4
pasan el verificador. Niveles: 3 en A y 1 en C.

Límite real: hay una plantilla por hecho. Cambiar solo las cifras no es variedad suficiente; para
más variedad hacen falta más hechos con fuente, no más plantillas sobre los mismos datos.

## 8. Fase 6. Verificador semántico — verificado

Comprueba estructura, coherencia de cada explicación, cálculo independiente, fuente trazable, huella
de la evidencia, vigencia, distractores, ambigüedad, afirmaciones sin fuente y duplicados semánticos.

Ejemplos falsos detectados en pruebas: respuesta alterada, fuente inventada, hecho sustituido,
explicación incoherente, pregunta sin hechos, copia con otro identificador y cálculo incorrecto. Un
cálculo no comprobable va a cuarentena, no se aprueba.

## 9. Fase 7. Niveles de riesgo — verificado

A: cálculo o concepto con un hecho comprobado de riesgo bajo. B: contenido correcto que necesita
revisión. C: cuarentena. `puedePublicarAutomaticamente` devuelve `permitido: false` en todos los
casos con el motivo «La publicación automática está desactivada en esta tanda».

El banco visible no cambia: sigue con 7 preguntas del motor, publicadas antes de esta tanda.

## 10. Fase 8. Predicción y frecuencias — verificado

`analisis/tendencias.json` incluye:

- `muestra`: 6 documentos, 6 modelos, **2 convocatorias**, **1 territorio** (Estado), sin titulación
  determinada. `representativa: false` y lista de lo que falta.
- `repeticion`: 13 repeticiones literales (1,19 %) y 162 conceptuales sobre 489 preguntas con cifras
  (33,13 %).
- `esProbabilidad: false` y una advertencia explícita de que un recuento no es una probabilidad.

No se guarda ningún enunciado: solo huellas cortas sin texto.

## 11. Fase 9. Panel — parcialmente verificado

`/inteligencia` muestra ahora el estado real del proveedor (o que está desactivado), los hechos
comprobados, las candidatas, los niveles A/B/C, los motivos de rechazo, el resumen del agente y la
muestra documental.

`npx tsc --noEmit` pasa y `vite build` genera el panel. **No se ha visto en un navegador**: Chromium
no arranca en esta máquina por bibliotecas del sistema ausentes.

## 12. Fase 10. Pruebas y documentación

- `npx vitest run`: **296 pruebas en 28 archivos, todas correctas**.
- `npx tsc --noEmit`: **0 errores**.
- `npm run build`: correcto (tipos, pruebas y build).
- `npm run motor`: pipeline completo real en **126 s**, salida 0, sin publicación.
- Documentación actualizada en `docs/MOTOR.md`.

Nuevas pruebas: red segura (14), caché (7), conocimiento (7), IA (16), agente (5), generador y
verificador (13).

## 13. Límites que siguen abiertos

1. **IA real**: no hay proveedor configurado ni coste medido. El clasificador y el detector de
   contradicciones con IA no se ejecutan en el pipeline diario.
2. **Variedad**: 7 hechos y una plantilla por hecho. Sin más hechos no hay preguntas nuevas de
   calidad.
3. **Cobertura**: 6 documentos analizados, 2 convocatorias y 1 territorio. Las tendencias no
   representan España.
4. **Fuentes**: 6 siguen fallando (Asturias, Cantabria, Melilla, salvamento, IHM y
   `dgmm-titulaciones` 404).
5. **Actions**: el flujo diario no se ha ejecutado desde esta rama. La caché está probada en tests,
   no en producción.
6. **Navegador**: el panel no se ha revisado visualmente.
7. **Semántica náutica**: el verificador comprueba coherencia con el hecho citado, no entiende toda la
   materia. Un hecho mal redactado seguiría pasando si su evidencia y su cálculo son coherentes.

## 14. Respuestas a los criterios de cierre

- **Qué IA se puede utilizar**: cualquiera compatible con la API de OpenAI, más un servidor local
  para desarrollo. Ahora mismo, ninguna: no hay clave.
- **Qué tareas puede ejecutar**: generar, clasificar, revisar, detectar contradicciones y evaluar
  originalidad, con salida validada.
- **Qué hechos puede consultar**: 7 hechos comprobados del RD 2032/2009 y del RIPA.
- **Cómo demuestra sus afirmaciones**: fuente, referencia, fragmento, huella y URL; el verificador
  recalcula y contrasta.
- **Qué genera y qué rechaza**: 4 candidatas válidas de 7 hechos; rechaza lo parecido al banco, lo
  ambiguo, lo duplicado y lo que no puede recalcular.
- **Costes o límites**: no medidos. El registro obliga a confirmarlos con el proveedor.
- **Qué ocurre sin IA**: todo el pipeline sigue funcionando con reglas y cálculos.
- **Qué podría publicarse solo**: nivel A, pero está desactivado.
- **Qué sigue necesitando revisión**: todo el contenido de seguridad, la normativa y cualquier hecho
  con riesgo alto.

## 15. Estado del repositorio

- Rama `integracion/quinta-etapa`, subida a GitHub.
- `main` intacto.
- Commits de la tanda: ver el mensaje final y `git log c4105e8..HEAD`.
- Publicación automática: desactivada.
