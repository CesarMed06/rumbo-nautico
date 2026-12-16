import { expect, test } from '@playwright/test'

test('la portada lleva al temario del PER y a una unidad', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Aprende náutica')
  await page.getByRole('link', { name: /Empezar por el PER/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Patrón de Embarcaciones')
  await page.getByRole('link', { name: /Nomenclatura náutica/ }).first().click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Nomenclatura')
  await expect(page.getByRole('link', { name: /Hacer el test de esta unidad/ })).toBeVisible()
})

test('el test del PER empieza y muestra la primera pregunta', async ({ page }) => {
  await page.goto('/per/unidad/nomenclatura/test')
  await page.getByRole('button', { name: 'Empezar el test' }).click()
  await expect(page.getByText(/Pregunta 1 de/)).toBeVisible()
  await expect(page.getByRole('button', { name: /Comprobar respuesta/ })).toBeVisible()
})

test('la práctica libre permite elegir titulación y empezar', async ({ page }) => {
  await page.goto('/practica')
  await page.getByRole('button', { name: 'PY', exact: true }).click()
  await expect(page.locator('p.nota').filter({ hasText: /preguntas en este banco/ })).toBeVisible()
  await page.getByRole('button', { name: 'Empezar el test' }).click()
  await expect(page.getByText(/Pregunta 1 de/)).toBeVisible()
})

test('el simulacro de PY usa el módulo genérico y su reloj', async ({ page }) => {
  await page.goto('/simulacro/py-generico')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('módulo genérico')
  await expect(page.getByText('20 preguntas')).toBeVisible()
  await page.getByRole('button', { name: 'Empezar el simulacro' }).click()
  await expect(page.getByRole('timer')).toBeVisible()
  await expect(page.getByText(/Pregunta 1 de 20/)).toBeVisible()
})

test('guarda una pregunta favorita y la recupera en repaso', async ({ page }) => {
  await page.goto('/per/unidad/nomenclatura/test')
  await page.getByRole('button', { name: 'Empezar el test' }).click()
  await page.getByRole('button', { name: /Guardar favorita/ }).click()
  await expect(page.getByRole('button', { name: /En favoritas/ })).toBeVisible()
  await page.goto('/repaso')
  await expect(page.getByRole('button', { name: /Practicar las 1 favoritas/ })).toBeVisible()
})

test('el archivo nacional filtra por comunidad y muestra su estado', async ({ page }) => {
  await page.goto('/historico')
  await expect(page.getByRole('heading', { name: /Archivo por comunidad/ })).toBeVisible()
  await page.getByLabel('Comunidad o territorio').selectOption({ label: 'Cantabria' })
  await expect(page.getByText('Sin archivo público').first()).toBeVisible()
  await expect(page.getByText(/No se ha localizado un archivo público/)).toBeVisible()
})

test('la guía de atribuciones y el directorio de centros están enlazados', async ({ page }) => {
  await page.goto('/atribuciones')
  await expect(page.getByRole('heading', { name: 'Habilitación de vela' })).toBeVisible()
  await page.getByRole('link', { name: 'Centros' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Centros')
  await expect(page.getByText('No inventamos escuelas')).toBeVisible()
})

test('el glosario y el buscador global responden', async ({ page }) => {
  await page.goto('/glosario')
  await page.getByLabel('Buscar un término').fill('abatimiento')
  await expect(page.getByText('Abatimiento', { exact: true })).toBeVisible()
  await page.goto('/buscar')
  await page.getByLabel('Qué quieres buscar').fill('meridiana')
  await expect(page.getByText(/resultados? para/)).toBeVisible()
})

test('la app sigue disponible sin conexión después de la primera visita', async ({
  page,
  context,
}) => {
  await page.goto('/')
  await page.waitForFunction(() => Boolean(navigator.serviceWorker?.controller), null, {
    timeout: 20_000,
  })
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Aprende náutica')
  await context.setOffline(false)
})
