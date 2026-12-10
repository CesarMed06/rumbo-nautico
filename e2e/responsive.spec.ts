import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// Anchos pedidos por la auditoría. El CI instala Chromium; en la VM de
// desarrollo faltan bibliotecas del sistema y estas pruebas se ejecutan allí.
const ANCHOS = [320, 360, 375, 390, 432, 768, 1024, 1440]
const RUTAS = ['/inteligencia', '/adaptativo']

for (const ruta of RUTAS) {
  for (const ancho of ANCHOS) {
    test(`${ruta} sin desbordamiento a ${ancho}px`, async ({ page }) => {
      await page.setViewportSize({ width: ancho, height: 900 })
      await page.goto(ruta)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

      const medidas = await page.evaluate(() => {
        const nav = document.querySelector('.nav-fila')
        const enlaces = [...document.querySelectorAll<HTMLAnchorElement>('.nav-fila a')]
        return {
          ventana: window.innerWidth,
          pagina: document.documentElement.scrollWidth,
          navVisible: nav ? nav.scrollWidth <= nav.clientWidth + 1 : true,
          fuera: enlaces
            .filter((enlace) => {
              const caja = enlace.getBoundingClientRect()
              return caja.left < -1 || caja.right > window.innerWidth + 1
            })
            .map((enlace) => enlace.textContent?.trim()),
          enlaces: enlaces.length,
        }
      })
      expect(medidas.pagina, 'la página no debe desplazarse en horizontal').toBeLessThanOrEqual(
        medidas.ventana + 1
      )
      expect(medidas.navVisible, 'la navegación no debe quedar recortada').toBe(true)
      expect(medidas.fuera, 'todos los enlaces deben estar dentro de la ventana').toEqual([])
      expect(medidas.enlaces).toBe(10)
    })
  }
}

test('/adaptativo sigue siendo usable a 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto('/adaptativo')
  await expect(page.getByText('Todavía no hay datos')).toBeVisible()
  const boton = page.getByRole('button', { name: /Empezar práctica adaptativa/i })
  await expect(boton).toBeVisible()
  await boton.click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Test de Práctica adaptativa')
})

test('/adaptativo no tiene violaciones WCAG A/AA a 375px', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto('/adaptativo')
  const resultado = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(resultado.violations.map((violacion) => violacion.id)).toEqual([])
})
