# NAUTEMA — Academia Náutica Digital

Aprende náutica. Navega con criterio.

Web gratuita, sin cuentas y sin anuncios para preparar las titulaciones náuticas de recreo: teoría por unidades, tests con explicación de cada respuesta, simulacros con formato oficial, archivo de exámenes oficiales y herramientas de navegación.

## Qué incluye

- Teoría completa de las 11 unidades del PER, reutilizada internamente por el PNB.
- Banco de 222 preguntas con cuatro explicaciones por pregunta.
- Tests por unidad con progreso independiente para PER y PNB.
- Simulacros con la distribución y los criterios oficiales del PER, PNB y PER reducido.
- Archivo de exámenes oficiales de Andalucía (2026 y enlaces a convocatorias anteriores).
- Práctica libre configurable, historial de intentos y estadísticas locales.
- Historial separado por titulación y copia de seguridad completa: historial, archivo antiguo, mejores marcas y sesiones a medias.
- Tests normales con navegación entre preguntas, marcado para revisar y sesión recuperable.
- Simulacros con reloj por fecha límite real, aunque se cierre la pestaña.
- Calculadoras de navegación y corrección total, con validación y tests de signos E/W.
- PWA instalable con iconos, modo offline y aviso controlado de nueva versión.

## Desarrollo

```bash
npm ci
npm run dev
npm test
npm run build
```

`npm run build` ejecuta TypeScript, Vitest y el build de Vite. `npm run check` hace el typecheck y los tests sin compilar. `npm run validar` pasa solo el inspector del banco y de las propuestas.

GitHub Actions instala con `npm ci` y caché de npm, ejecuta TypeScript, el inspector del banco, todos los tests y el build en cada push a `main` y en cada pull request.

React 18, TypeScript y Vite. Las rutas se cargan bajo demanda para que la portada no descargue todo el banco de preguntas. El progreso se guarda solo en el navegador (`localStorage`), con validación de datos, exportación e importación atómica: si una restauración falla, no deja el progreso a medias.

## Calidad del contenido

El banco está en `src/data/preguntas` (una pregunta es un objeto de `tipos.ts` con cuatro opciones y cuatro explicaciones) y la teoría en `src/data/unidades`, que se carga por unidad bajo demanda.

`src/data/preguntas/validador.ts` revisa el banco completo: identificadores únicos, cuatro opciones distintas, índice correcto en rango, cuatro explicaciones, una sola marcada como «Correcto» y en la posición correcta, explicaciones y fuentes con contenido suficiente, preguntas casi duplicadas y cobertura de las once unidades del PER y las seis del PNB. Cualquier error rompe la integración continua; los avisos se revisan a mano.

## Preguntas nuevas

Las propuestas viven en `revision/preguntas/propuestas.json`, fuera de la aplicación. Cada una lleva unidad, titulaciones, fuente, referencia, fecha de comprobación y estado (`pendiente`, `revisada` o `aprobada`). El mismo inspector las valida y rechaza identificadores repetidos o datos incompletos. Ninguna propuesta entra en la web sin revisión y sin pasar al banco de preguntas.

Las pruebas que no puede hacer una máquina están en `revision/PRUEBAS-MANUALES.md`.

## Normativa

`.github/workflows/normativa.yml` comprueba cada lunes las fuentes oficiales de `normativa/fuentes.json` (BOE y Junta de Andalucía), guarda una huella de cada texto en `normativa/estado.json` y, si alguna cambia, abre una incidencia con las unidades afectadas. No modifica preguntas: solo avisa.

Para actualizar las huellas a mano después de revisar un cambio:

```bash
node scripts/vigilar-normativa.mjs --actualizar
```

Las etiquetas de fuente del tipo «Examen oficial PER, Andalucía 2026 · UT6» indican la unidad del temario y la convocatoria de referencia, no que la pregunta sea copiada de ese examen. Las preguntas y explicaciones son propias y se revisan contra el RIPA, el RD 875/2014, el RD 339/2021 y la normativa citada en cada unidad.

## Aviso

Material de estudio no oficial. Las preguntas y explicaciones son propias y no reproducen exámenes. Los exámenes históricos se enlazan desde la web oficial de la Junta de Andalucía. Prevalece siempre la normativa vigente.
