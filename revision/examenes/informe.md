# Informe de vigilancia de exámenes · 2026-12-09

Fuentes revisadas: 13.
Cambios detectados: 1.
Errores de acceso: 3.
Documentos nuevos en la cola: 0.

## Cambios
- **Murcia · histórico de exámenes**: la página cambió. 0 PDF nuevos. https://www.carm.es/web/pagina?IDCONTENIDO=74737&IDTIPO=100&RASTRO=c394$m8859,12137,9503

## Errores de acceso
- **Asturias · modelos de exámenes**: fetch failed. https://pesca.asturias.es/modelos-de-ex%C3%A1menes
- **Cantabria · trámite de exámenes**: fetch failed. https://sede.cantabria.es/sede/catalogo-de-tramites/tramite/participacion-en-los-examenes-para-la-obtencion-de-titulaciones-para-el-gobierno-de-embarcaciones-de-recreo/422
- **Melilla · titulaciones náuticas**: fetch failed. https://melillaciudaddeldeporte.es/titulaciones-nauticas

## Qué hacer

1. Abrir cada documento nuevo y comprobar que es oficial y legible.
2. Si se puede reutilizar, preparar propuestas en `revision/preguntas/propuestas.json`.
3. Ejecutar `npm run validar`.
4. Si el cambio es solo de estructura, actualizar las huellas con `node scripts/vigilar-examenes.mjs --actualizar`.

NAUTEMA no publica preguntas automáticamente.
