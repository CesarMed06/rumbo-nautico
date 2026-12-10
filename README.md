# NAUTEMA — Academia Náutica Digital

Aprende náutica. Navega con criterio.

Web gratuita, sin cuentas y sin anuncios para preparar las titulaciones náuticas de recreo: teoría por unidades, tests con explicación de cada respuesta, simulacros con formato oficial, archivo nacional de exámenes, guía de atribuciones y directorio de registros oficiales de centros.

## Qué incluye

- Cinco titulaciones: Licencia de Navegación, PNB, PER, Patrón de Yate y Capitán de Yate.
- Teoría completa del PER y del PNB; los dos módulos oficiales de PY y CY con su temario.
- Banco de 275 preguntas escritas a mano con cuatro explicaciones por pregunta, más las preguntas originales que publica el motor tras la auditoría.
- Tests por unidad con progreso independiente para cada titulación.
- Simulacros con la distribución y los criterios del RD 875/2014: PER, PNB, prueba complementaria del PER, y los módulos genérico y de navegación de PY y CY.
- Archivo nacional de exámenes: 19 territorios, con enlace al archivo oficial, cobertura y estado de cada comunidad.
- Documentos detallados de Andalucía, Galicia, Canarias y Ceuta, con cuestionario, plantilla y correcciones cuando la administración las publica.
- Guía de atribuciones: vela, ampliación a 24 metros, radio, habilitaciones anejas y PPER.
- Directorio de registros oficiales de escuelas y federaciones, sin inventar centros.
- Glosario náutico y buscador global de teoría, preguntas y términos.
- Preguntas favoritas, repaso espaciado de fallos y plan de estudio según la fecha del examen.
- Práctica libre configurable, historial de intentos y estadísticas locales.
- Historial separado por titulación y copia de seguridad completa, incluidas las favoritas y el plan.
- Tests con navegación entre preguntas, marcado para revisar y sesión recuperable.
- Simulacros con reloj por fecha límite real, aunque se cierre la pestaña.
- Calculadoras de navegación y corrección total, con validación y tests de signos E/W.
- PWA instalable con iconos, modo offline y aviso controlado de nueva versión.
- Página de metodología, fuentes, privacidad y licencias.

## Desarrollo

```bash
npm ci
npm run dev
npm test
npm run build
```

`npm run build` ejecuta TypeScript, Vitest y el build de Vite. `npm run check` hace el typecheck y los tests sin compilar. `npm run validar` pasa solo el inspector del banco y de las propuestas. `npm run test:e2e` ejecuta las pruebas de navegador con Playwright.

GitHub Actions instala con `npm ci` y caché de npm, ejecuta TypeScript, el inspector del banco, todos los tests, el build y las pruebas de navegador en cada push a `main` y en cada pull request.

El motor autónomo se documenta en [`docs/MOTOR.md`](docs/MOTOR.md). Se ejecuta con `npm run motor` y sus comandos (`fuentes`, `investigar`, `archivo`, `analizar`, `generar`, `auditar`, `publicar`, `panel`, `todo`). La publicación es una simulación salvo que se añada `--confirmar`, y nada llega a `main` sin autorización.

React 18, TypeScript y Vite. Las rutas se cargan bajo demanda para que la portada no descargue todo el banco de preguntas. El progreso se guarda solo en el navegador (`localStorage`), con validación de datos, exportación e importación atómica.

## Calidad del contenido

El banco está en `src/data/preguntas` (una pregunta es un objeto de `tipos.ts` con cuatro opciones y cuatro explicaciones) y la teoría en `src/data/unidades`, que se carga por unidad bajo demanda.

`src/data/preguntas/validador.ts` revisa el banco completo: identificadores únicos, cuatro opciones distintas, índice correcto en rango, cuatro explicaciones, una sola marcada como «Correcto» y en la posición correcta, explicaciones y fuentes con contenido suficiente, preguntas casi duplicadas y cobertura de todas las unidades de las cinco titulaciones. Cualquier error rompe la integración continua; los avisos se revisan a mano.

`src/data/archivo.test.ts` comprueba las cifras oficiales de los formatos, la cobertura de los 19 territorios y que no se presente como publicado un archivo que no existe.

## Exámenes y atribuciones

`src/data/territorios.ts` reúne los portales oficiales de las 17 comunidades y las dos ciudades autónomas. `src/data/historico.ts` contiene los documentos detallados verificados. `src/data/formatos.ts` reproduce el anexo II del RD 875/2014. `src/data/atribuciones.ts` resume los artículos 8, 9, 18, 19 y 34–36 del mismo real decreto y el artículo 93 del RD 269/2022 para el PPER.

No se inventan documentos ni escuelas. Cuando una administración no publica un archivo o un listado, se indica y se enlaza su portal o su trámite.

## Preguntas nuevas

Las propuestas viven en `revision/preguntas/propuestas.json`, fuera de la aplicación. Cada una lleva unidad, titulaciones, fuente, referencia, fecha de comprobación y estado (`pendiente`, `revisada` o `aprobada`). El mismo inspector las valida y rechaza identificadores repetidos o datos incompletos. Ninguna propuesta entra en la web sin revisión y sin pasar al banco de preguntas.

## Automatización

- `.github/workflows/normativa.yml` comprueba cada lunes las fuentes normativas de `normativa/fuentes.json` y abre una incidencia si cambian.
- `.github/workflows/motor.yml` ejecuta a diario el motor autónomo: investiga 19 fuentes, archiva documentos, analiza exámenes, genera preguntas originales y las audita. Sube informes como artefacto y no publica ni hace commit.
- `.github/workflows/examenes.yml` revisa cada lunes los portales de exámenes de `normativa/examenes-fuentes.json`, detecta PDF nuevos, los deja en `revision/examenes/pendientes.json` y abre una incidencia. No publica preguntas.
- `.github/dependabot.yml` vigila las dependencias npm y las acciones de GitHub.
- `npm run build` y las pruebas de Playwright cubren TypeScript, el banco, el build y los recorridos principales.

Para actualizar las huellas a mano después de revisar un cambio:

```bash
node scripts/vigilar-normativa.mjs --actualizar
node scripts/vigilar-examenes.mjs --actualizar
```

## Licencias

El código usa la licencia MIT. El contenido original (teoría, preguntas y explicaciones) usa CC BY-NC-SA 4.0. Los documentos oficiales enlazados pertenecen a sus administraciones y no están cubiertos por estas licencias. Los detalles están en `LICENSE` y `LICENSE-CONTENIDO.md`.

## Aviso

Material de estudio no oficial. Las preguntas y explicaciones son propias y no reproducen exámenes. Los exámenes históricos se enlazan desde las webs oficiales. Prevalece siempre la normativa vigente.
