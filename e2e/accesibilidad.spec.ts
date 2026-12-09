import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const rutas = [
  '/',
  '/per/unidad/nomenclatura',
  '/practica',
  '/historico',
  '/atribuciones',
  '/escuelas',
  '/glosario',
  '/buscar',
  '/metodologia',
  '/herramientas',
  '/progreso',
  '/repaso',
  '/titulacion/py',
  '/simulacro/py-generico',
]

for (const ruta of rutas) {
  test(`sin violaciones WCAG A/AA en ${ruta}`, async ({ page }) => {
    await page.goto(ruta)
    const resultado = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(
      resultado.violations.map((violacion) => ({
        id: violacion.id,
        impacto: violacion.impact,
        nodos: violacion.nodes.length,
      }))
    ).toEqual([])
  })
}
