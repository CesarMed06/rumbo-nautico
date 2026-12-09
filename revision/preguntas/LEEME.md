# Propuestas de preguntas

Aquí se preparan las preguntas nuevas antes de que lleguen al banco. Nada de esta carpeta se carga en la web: la aplicación solo lee `src/data/preguntas`.

## Reglas

1. Una propuesta se escribe en `propuestas.json` con `estado: "pendiente"`.
2. Antes de pasarla a `revisada`, alguien comprueba la respuesta contra la fuente citada.
3. Solo se copia al banco de preguntas cuando está `aprobada` y el propietario lo decide.
4. Ninguna pregunta se publica por haber sido generada: la revisión humana es obligatoria.
5. Una pregunta del banco incluye las cuatro explicaciones, una por opción, y solo la correcta empieza por «Correcto».

## Campos

| Campo | Contenido |
| --- | --- |
| `id` | Único, en minúsculas, números y guiones. No puede coincidir con una pregunta publicada. |
| `unidadId` | Una unidad de cualquiera de las cinco titulaciones (`nomenclatura`, `ripa`, `py-nav-carta`, `cy-gen-ingles`…). |
| `titulaciones` | Lista con `per`, `pnb`, `py` y/o `cy`. |
| `enunciado` | La pregunta, con sus opciones. |
| `opciones` | Cuatro respuestas distintas. |
| `correcta` | Índice de 0 a 3 de la opción correcta. |
| `explicaciones` | Cuatro textos, uno por opción. |
| `explicacion` | Resumen de por qué la correcta lo es. |
| `fuente` | Norma y unidad, por ejemplo `RIPA, regla 15 · UT6`. |
| `referencia` | Artículo, regla o página concreta que se ha consultado. |
| `fechaComprobacion` | Día en que se verificó, en formato `AAAA-MM-DD`. |
| `estado` | `pendiente`, `revisada` o `aprobada`. |

## Comprobación

`npm test` ejecuta `src/data/preguntas/propuestas.test.ts`, que valida el archivo con las mismas reglas del banco y comprueba que ningún identificador choque con una pregunta publicada. Una propuesta incompleta rompe la integración continua.
