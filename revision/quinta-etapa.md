# Informe de la quinta etapa · NAUTEMA

Fecha: 9 de diciembre de 2026. Rama: `integracion/quinta-etapa`. Sin push ni despliegue.

## Qué se ha hecho

- **Fase 0 — Integración git.** Merge de `origin/main` en `integracion/quinta-etapa`
  (`61d0491`), con copias de seguridad `respaldo/local-870fc4e` y
  `respaldo/remoto-4039a4b`. HEAD actual `62155c8`.
- **Fase 1 — Archivo nacional.** 19 territorios, 41 documentos detallados
  verificados (27 Andalucía 2026 + 6 Galicia + 5 Canarias + 3 Ceuta). Muestras
  con HTTP 200.
- **Fase 3 — PY y CY.** 8 unidades, 96 preguntas y exámenes por módulo propios
  para cada titulación (no reutilizan PER). Banco total 275.
- **Fase 4 — Atribuciones.** Guía de vela, ampliación a 24 metros, radio,
  habilitaciones anejas y PPER.
- **Fase 5 — Centros.** Directorio de 19 registros oficiales de escuelas y
  federaciones, sin inventar centros.
- **Fase 6 — Vigía.** 13 fuentes oficiales, 10 huellas válidas, 3 errores
  (Asturias, Cantabria, Melilla), cola de revisión, Dependabot y GitHub Actions.
  El portal de la DGMM se recuperó corrigiendo el agente de usuario del vigía.
- **Fase 7 — Aprendizaje.** Buscador global, glosario de 34 términos,
  favoritas, repaso espaciado y plan de estudio local.
- **Fase 8 — PWA y accesibilidad.** Offline verificado en rutas principales y
  cargadas bajo demanda, foco devuelto en diálogos, encabezado móvil compactado,
  banner de actualización con botón «Ahora no», axe sin violaciones en 13 rutas
  en modo claro y oscuro tras corregir tablas desplazables.
- **Fase 9 — Documentación.** Metodología, fuentes, privacidad y licencias
  MIT / CC BY-NC-SA 4.0.

## Verificación

- TypeScript limpio (`tsc --noEmit`).
- 96 tests en 10 archivos, incluidos los nuevos de favoritas y repaso.
- Build de Vite correcto.
- Playwright no se pudo ejecutar en esta VM (`libglib-2.0.so.0` y sin sudo).
  Los flujos de alumno, axe y el de favoritas/repaso se probaron en navegador.
- Capturas en `revision/capturas/` (no comprometidas).

## Fuentes

- Real Decreto 875/2014 (formatos oficiales: PNB 27/45/17, PER 45/90/32,
  complementario PER 18/45/15, PY genérico 20/45/10, PY navegación 20/75/12,
  CY genérico 20/60/10, CY navegación 20/90/11).
- Portales autonómicos y estatales enlazados en `src/data/territorios.ts` y
  `normativa/examenes-fuentes.json`.
- Vigía: `scripts/vigilar-examenes.mjs`, estado en
  `normativa/examenes-estado.json`, cola en `revision/examenes/pendientes.json`.

## Huecos pendientes

- PY y CY quedan con `estado: 'inicial'` (banco inicial), no completos.
- La Licencia de Navegación se implementa como guía.
- Directorio de escuelas enlaza solo registros oficiales (sin inventar centros).
- Asturias, Cantabria y Melilla no se pudieron verificar desde esta VM; siguen
  enlazados y marcados como errores en el vigía.
- Murcia devuelve un cambio en cada pasada (página dinámica); el vigía lo
  detecta como cambio sin PDFs nuevos.
- Diagramas y esquemas, recordatorios locales y plan más completo: pendientes.
- Pruebas manuales de accesibilidad en teléfono físico y lector de pantalla real:
  pendientes (ver `revision/PRUEBAS-MANUALES.md`).
- Push y despliegue: pendientes de autorización del usuario.

## Commits de la etapa

`2cc232d`, `8ae3cc1`, `edc3ddf`, `ec5f57e`, `da4ce04`, `cd80fa7`,
`9bd8385`, `62155c8` y el commit de esta entrega.
