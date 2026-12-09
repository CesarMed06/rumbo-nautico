# Cola de exámenes detectados

`pendientes.json` lo genera `scripts/vigilar-examenes.mjs`. No se carga en la web.

## Flujo

1. El script revisa los portales de `normativa/examenes-fuentes.json`.
2. Si la página cambia, guarda la nueva huella y añade los PDF nuevos a esta cola.
3. Una persona abre cada documento y comprueba que es oficial, legible y reutilizable.
4. Si se puede reutilizar, se prepara una propuesta en `revision/preguntas/propuestas.json`.
5. `npm run validar` comprueba la propuesta.
6. Solo después de la revisión humana se copia al banco publicado.

## Reglas

- Un fallo de red no actualiza la huella: el portal no se declara actualizado.
- Un documento escaneado o ilegible se marca para revisión manual.
- No se copian cuestionarios protegidos sin comprobar la licencia.
- No se publican preguntas automáticamente.
- El informe de cada pasada está en `informe.md`.
