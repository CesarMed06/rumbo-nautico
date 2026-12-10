# Informe de la séptima tanda · Motor autónomo de NAUTEMA

Fecha: 10 de diciembre de 2026.
Rama: `integracion/quinta-etapa`. Sin push, sin despliegue y sin modificar `origin/main`.
Documentación técnica: `docs/MOTOR.md`.

## 1. Qué se ha construido

Un motor con ocho piezas encadenadas, no una colección de scripts sueltos:

1. **Registro central** de 19 fuentes (DGMM, 17 comunidades, Ceuta, Melilla, BOE, AEMET,
   Salvamento, Puertos e IHM), con validación de esquema y duplicados.
2. **Investigador** que descubre PDF, sigue un nivel de páginas de convocatoria, descarga,
   verifica el PDF, extrae metadatos y texto, detecta documentos desaparecidos y registra
   ejecuciones. Los fallos de red no actualizan la huella.
3. **Archivo nacional** con estados documentales, parejas cuestionario/plantilla, detección de
   rectificaciones y decisión de qué metadatos son publicables.
4. **Analizador** que extrae preguntas numeradas del texto, las clasifica por unidad y calcula
   frecuencias con denominador, antigüedad, confianza y huecos frente al banco propio. No guarda
   enunciados en el resultado.
5. **Generador** de preguntas originales desde tarjetas de conocimiento con fuente y referencia.
   La semilla es reproducible y la respuesta se calcula en código.
6. **Auditor** determinista que recalcula cada pregunta con su semilla y comprueba estructura,
   fuente, explicaciones, cifras repetidas, unidad y duplicados.
7. **Publicador** con dos vías, límite de banco, huellas antes/después, historial y reversión.
8. **Panel** `/inteligencia` y **práctica adaptativa** en la aplicación.

Se añadieron 8 commits de motor, uno de interfaz, uno de datos reales y uno de corrección. El
trabajo de la sexta tanda se conserva íntegro.

## 2. Qué funciona de verdad

Comprobado ejecutando el motor contra las fuentes, no solo con tests:

| Resultado | Cifra real |
| --- | ---: |
| Fuentes oficiales registradas y validadas | 19 |
| Fuentes investigadas en esta máquina | 3 (DGMM, Andalucía, Galicia) |
| Documentos catalogados | 386 |
| Documentos verificados por contenido | 27 |
| Documentos con metadatos y PDF descargado | 3 |
| Enlaces detectados sin verificar | 342 |
| Parejas cuestionario/plantilla | 24 |
| Parejas con rectificación | 3 |
| Documentos publicables como metadatos | 30 |
| Documentos analizados (DGMM, 2026) | 6 |
| Preguntas clasificadas | 1.025 |
| Preguntas originales publicadas | 7 |
| Preguntas en cuarentena | 1 (RIPA, sin revisión humana) |
| Banco visible en la web | 282 (275 escritas + 7 del motor) |

Cobertura del archivo en esta pasada: Andalucía 75 documentos, Galicia 219, Estado 92. El resto de
fuentes queda registrada pero no se recorrió en esta máquina; no se presenta como verificado.

Temas más frecuentes en los 6 exámenes analizados: nomenclatura (204), teoría de navegación (181),
maniobra (85), RIPA (82) y balizamiento (65). Son recuentos de esos documentos, no predicciones.

## 3. Qué se ha automatizado

- Descubrimiento de documentos y páginas de convocatoria.
- Descarga con reintentos, agente de navegador y límites de tamaño.
- Extracción de metadatos, páginas y texto de PDF sin dependencias.
- Comparación de huellas, documentos nuevos y desaparecidos.
- Emparejamiento cuestionario/plantilla y detección de rectificaciones.
- Análisis estadístico y detección de huecos del banco.
- Generación de preguntas y auditoría con recálculo.
- Publicación reversible y actualización del panel.
- Ejecución diaria en GitHub Actions con artefactos.

## 4. Qué publica automáticamente y qué no

**Vía automática:** preguntas originales de tarjetas con `revisado: true` que superan todas las
comprobaciones del auditor; metadatos de documentos oficiales verificados; estadísticas agregadas.

**Cuarentena:** conocimiento sin revisar, fuentes no verificables, respuestas contradictorias,
duplicados, PDF ilegibles, documentos desaparecidos y cualquier cuestión de seguridad no
contrastada. La tarjeta de vuelta encontrada del RIPA está en cuarentena por decisión explícita.

La publicación real en `main` no está activada. `publicar` simula salvo `--confirmar`; el flujo de
Actions no hace commit.

## 5. Qué necesita IA externa y qué no

- **No necesita IA:** investigar, descargar, leer PDF, archivar, emparejar, analizar frecuencias,
  generar preguntas de cálculo, auditar estructura y recálculo, publicar y revertir.
- **Podría usar IA opcional:** una segunda revisión semántica de explicaciones y distractores, y la
  clasificación fina por concepto. No está implementada. No hay claves ni servicios de pago.
- Una clave de IA, si algún día se usa, debe vivir en secretos del repositorio y ejecutarse en
  Actions, nunca en el navegador.

## 6. Coste real y límites

- **GitHub Actions:** plan gratuito. En repositorio público, los minutos estándar no se cobran. El
  trabajo diario tiene límite de 30 minutos y usa caché para el estado.
- **Vercel:** plan gratuito para un sitio estático, con límites de ancho de banda y builds. No se ha
  desplegado nada en esta tanda.
- **Dependencias nuevas:** ninguna. El lector de PDF usa `node:zlib`.
- **Límite real del análisis:** solo la DGMM tiene `analisisTexto` activo y solo para agregados
  internos. Sin texto permitido, no hay frecuencias.
- **Límite de la generación:** 9 tarjetas, 7 revisadas. Es deliberadamente conservador.

## 7. Pruebas realizadas

- `tsc --noEmit`: limpio.
- `vitest run`: **213 tests en 21 archivos**, todos correctos. Incluyen:
  - registro de fuentes y clasificación de nombres;
  - reintentos HTTP, enlaces, PDF comprimido y dañado;
  - investigador con subpáginas, documentos nuevos, desaparecidos y fallos;
  - estados, parejas y publicabilidad del archivo;
  - extracción de preguntas, clasificación y confianza del analizador;
  - determinismo del generador y cuarentena del auditor;
  - publicación, límite, historial y reversión;
  - dominio ajustado por azar y selección adaptativa.
- `vite build`: correcto.
- Ejecución real contra DGMM, Andalucía y Galicia con los resultados de la tabla.
- **No ejecutado:** Playwright en esta máquina (`libglib-2.0.so.0`, sin sudo), flujo de GitHub
  Actions (no hay push) y revisión visual del panel y de la práctica adaptativa.

## 8. Limitaciones honestas

- 16 de las 19 fuentes no se han recorrido en esta máquina. Están registradas, no verificadas.
- 342 enlaces siguen sin descargar: son documentos detectados, no documentos válidos.
- Las estadísticas mezclan titulaciones en los exámenes de la DGMM, porque un mismo PDF contiene
  varias. Se muestra como «sin determinar» y no se separa por título.
- La clasificación llega a unidad, no a concepto fino; los patrones son una aproximación.
- Asturias, Cantabria y Melilla han dado errores de acceso en fases anteriores.
- La interfaz nueva está compilada y tipada, pero no se ha visto en un navegador real en esta
  máquina. Queda pendiente revisarla con Playwright o en un dispositivo.
- No se ha probado el flujo diario de Actions. Su primer resultado real se verá tras el push.

## 9. Estado de Git

- Rama: `integracion/quinta-etapa`.
- `origin/main`: `4039a4b` (5 de diciembre). No se ha tocado.
- 31 commits por delante de `main` antes de este informe, contando quinta, sexta y séptima tandas.
- Árbol limpio salvo este informe y la documentación, que se comprometen aparte.
- Sin push, sin despliegue y sin cambios en la rama remota.

## 10. Siguiente paso recomendado

1. Revisar el panel `/inteligencia` y la práctica adaptativa en un navegador.
2. Recorrer las 16 fuentes restantes y revisar la cola de 342 enlaces.
3. Revisar a mano las tarjetas de seguridad (RIPA) antes de levantarlas de cuarentena.
4. Autorizar push y despliegue cuando el resultado de Actions y del panel sea correcto.
5. Solo después, activar el commit automático desde Actions con protección de rama.
