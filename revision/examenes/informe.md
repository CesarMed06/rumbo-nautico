# Informe de vigilancia de exámenes · 2026-12-09

Fuentes revisadas: 13.
Cambios detectados: 0.
Errores de acceso: 3.
Documentos nuevos en la cola: 0.

## Errores de acceso
- **Asturias · modelos de exámenes**: fetch failed. https://pesca.asturias.es/modelos-de-ex%C3%A1menes
- **Cantabria · trámite de exámenes**: fetch failed. https://sede.cantabria.es/sede/catalogo-de-tramites/tramite/participacion-en-los-examenes-para-la-obtencion-de-titulaciones-para-el-gobierno-de-embarcaciones-de-recreo/422
- **Dirección General de la Marina Mercante · exámenes y plantillas**: HTTP 404. https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes/examenes-para-la-obtencion-de-titulaciones-de-recreo

## Qué hacer

1. Abrir cada documento nuevo y comprobar que es oficial y legible.
2. Si se puede reutilizar, preparar propuestas en `revision/preguntas/propuestas.json`.
3. Ejecutar `npm run validar`.
4. Si el cambio es solo de estructura, actualizar las huellas con `node scripts/vigilar-examenes.mjs --actualizar`.

NAUTEMA no publica preguntas automáticamente.
