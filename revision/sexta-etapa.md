# Informe de la sexta tanda · NAUTEMA

Fecha: 10 de diciembre de 2026. Rama: `integracion/quinta-etapa`. Sin push ni despliegue.

## 1. Comunidades investigadas

Se auditaron las 17 comunidades autónomas y las dos ciudades autónomas, más el archivo
estatal de la DGMM. Fuentes oficiales verificadas mediante búsqueda web:

- Murcia (CARM): archivo 2015–2026, cuestionarios con respuestas.
- Cataluña (Generalitat): dos últimas convocatorias, correcciones publicadas.
- Illes Balears: 2017–2026, exámenes resueltos, erratas publicadas.
- Comunitat Valenciana: plantillas 2015, 2018–2019, 2021–2026 (no continuas).
- Asturias: 2023–2026, anulación CY 2026 documentada.
- Galicia (Xunta): 2025–2026 verificados, corrección PNB 2025 documentada.
- Cantabria: sin archivo público localizado (se mantiene como sin-archivo).
- País Vasco: 2026 verificado (plantillas).
- Canarias: 2023–2025 verificados + convocatoria 2026.
- Madrid, Castilla y León, Castilla-La Mancha, Extremadura, Aragón, Navarra, La Rioja:
  archivo estatal de la DGMM (2016–2026).
- Ceuta: plantillas 2019, 2023, 2025–2026.
- Melilla: 2025–2026.
- Estado (DGMM): 2016–2026, convocatorias abril/junio/noviembre (variables por año).

## 2. Fuentes oficiales encontradas

- `normativa/examenes-fuentes.json`: 13 portales vigilados.
- `src/data/territorios.ts`: 19 territorios con portal, archivo, cobertura y nota.
- Portal DGMM: https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes/examenes-para-la-obtencion-de-titulaciones-de-recreo

## 3. Documentos localizados

- Andalucía: 27 documentos detallados (cuestionario + plantilla), 2026.
- Galicia: 6 documentos detallados, 2026.
- Canarias: 5 documentos detallados, 2026.
- Ceuta: 3 documentos detallados, 2026.
- Estado (DGMM): 9 convocatorias añadidas (2024, 2025, 2026), cada una con cuestionario y plantilla.
- Vigilante DGMM: 79 documentos en cola, clasificados en `revision/examenes/clasificacion-dgmm.json`.

## 4. Documentos realmente incorporados

Total en `examenesHistoricos`: 50 (27 + 6 + 5 + 3 + 9).

Todos con procedencia verificada y metadatos completos. Los documentos DGMM incorporados
son las convocatorias de 2024–2026 con cuestionario y plantilla emparejados; las
convocatorias de 2016–2023 quedan en la cola de revisión.

## 5. Documentos pendientes de revisión

- 79 documentos de la DGMM clasificados por nombre de archivo:
  - 34 exámenes oficiales
  - 38 plantillas oficiales
  - 5 plantillas rectificadas
  - 1 convocatoria
  - 1 documento informativo
- Convocatorias DGMM 2016–2023: pendientes de emparejar cuestionario/plantilla.
- Murcia, Cataluña, Baleares, Valencia, Asturias, Euskadi, Canarias, Galicia: sin
  documentos individuales incorporados (solo portales y cobertura verificada).
- Cantabria, Melilla parcial: sin archivo histórico consolidado.

## 6. Cobertura por titulación y año

- Andalucía: 2015–2026 · PNB, PER, PER complementario, PY y CY.
- Murcia: 2015–2026 · PNB, PER, PY y CY.
- Cataluña: últimas dos convocatorias · PNB, PER (+ complementario), PY y CY.
- Baleares: 2017–2026 · PNB, PER, PY y CY.
- Valencia: plantillas 2015, 2018–2019, 2021–2026 · PNB, PER, PER complementario, PY y CY.
- Asturias: 2023–2026 · PNB, PER, PY y CY.
- Galicia: 2025–2026 verificados · PNB, PER/PEL, PY y CY.
- Euskadi: 2026 verificado · PNB, PER, PER complementario, PY y CY.
- Canarias: 2023–2025 verificados + 2026 · PNB, PER, PY y CY.
- Estado (DGMM): 2016–2026 · PNB, PER, PY y CY.
- Ceuta: plantillas 2019, 2023, 2025–2026 · PNB, PER, PY y CY.
- Melilla: 2025–2026 · PNB, PER, PY y CY.

## 7. Comunidades sin archivo histórico disponible

- Cantabria: sin cuestionarios ni plantillas públicas localizadas.
- Comunidades sin competencias transferidas (Madrid, Castilla y León, Castilla-La Mancha,
  Extremadura, Aragón, Navarra, La Rioja): se aplica el archivo estatal de la DGMM.

## 8. Automatizaciones creadas o mejoradas

- `scripts/vigilar-examenes.mjs`: clasificación sugerida por nombre de archivo en la cola
  (`tipoSugerido`), detección de PDFs eliminados y conteo en el informe.
- `src/data/historico.ts`: modelo ampliado (`administracion`, `fechaComprobacion`,
  `verificado`, `tipo`, `fuenteId`, `modulo`) y funciones de filtrado, búsqueda y
  detección de duplicados.
- `src/pages/Historico.tsx`: filtros por modelo y estado de plantilla, búsqueda de texto,
  distintivo visual de documento oficial/provisional/rectificado/simulacro.
- `revision/examenes/clasificacion-dgmm.json`: clasificación de los 79 documentos DGMM.

## 9. Tests y build

- TypeScript limpio (`tsc --noEmit`).
- 110 tests en 10 archivos, todos correctos.
- Build de Vite correcto.
- Playwright no se pudo ejecutar en esta VM (`libglib-2.0.so.0`, sin sudo).
- Pruebas en teléfono físico y lector de pantalla real: pendientes.

## 10. Commit y estado de Git

- Rama: `integracion/quinta-etapa`.
- Sin push ni despliegue.
- Árbol de trabajo: cambios sin commitear (esta tanda).
EOF
echo done