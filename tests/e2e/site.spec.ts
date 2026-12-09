import { expect, test } from '@playwright/test'

const locales = [
  { path: '/', htmlLang: 'uk' },
  { path: '/en', htmlLang: 'en' },
  { path: '/ro', htmlLang: 'ro' },
  { path: '/md', htmlLang: 'ro-MD' },
  { path: '/pl', htmlLang: 'pl' },
]

test('all language versions render and set the document language', async ({ page }) => {
  for (const locale of locales) {
    await page.goto(locale.path)
    await expect(page.locator('main')).toBeVisible()
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('lang', locale.htmlLang)
  }
})

test('main navigation links point to existing page sections', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Головна навігація' })
  await expect(nav).toBeVisible()
  const links = nav.locator('a[href^="#"]')
  const count = await links.count()
  expect(count).toBeGreaterThan(0)

  for (let index = 0; index < count; index += 1) {
    const href = await links.nth(index).getAttribute('href')
    if (href && href.length > 1) {
      await expect(page.locator(href)).toHaveCount(1)
    }
  }
})

test('booking form opens and submits a normal request to a safe mock', async ({ page }) => {
  let submittedPayload: Record<string, unknown> | undefined
  await page.route('**/api/booking', async (route) => {
    submittedPayload = route.request().postDataJSON()
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) })
  })

  await page.goto('/')
  await page.locator('#top').getByRole('button', { name: /Перевірити вільні дати/i }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await dialog.locator('#booking-name').fill('Тестовий гість')
  await dialog.locator('#booking-contact').fill('+380000000000')
  await dialog.getByRole('button', { name: /Надіслати запит/i }).click()

  await expect(dialog.getByText(/Дякуємо! Ми отримали ваш запит/i)).toBeVisible()
  expect(submittedPayload).toBeDefined()
  expect(submittedPayload?.name).toBe('Тестовий гість')
  expect(submittedPayload?.contact).toBe('+380000000000')
  expect(submittedPayload?.format).toBeTruthy()
})

test('retreat/group request uses the same safe booking endpoint', async ({ page }) => {
  let submittedPayload: Record<string, unknown> | undefined
  await page.route('**/api/booking', async (route) => {
    submittedPayload = route.request().postDataJSON()
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) })
  })

  await page.goto('/')
  await page.locator('#top').getByRole('button').click()
  const dialog = page.getByRole('dialog')
  await dialog.locator('#booking-name').fill('Тест ретрит')
  await dialog.locator('#booking-contact').fill('test@example.com')
  await dialog.locator('#booking-format').selectOption('retreat')
  await dialog.locator('form button[type="submit"]').click()

  await expect(dialog.getByRole('heading', { name: /Дякуємо! Ми отримали ваш запит/i })).toBeVisible()
  expect(submittedPayload?.format).toBe('retreat')
})

test('booking date range calculates nights and prevents invalid dates', async ({ page }) => {
  await page.goto('/')
  await page.locator('#top').getByRole('button').click()
  const dialog = page.getByRole('dialog')
  await dialog.locator('#booking-check-in').fill('2030-05-10')
  await dialog.locator('#booking-check-out').fill('2030-05-13')
  await expect(dialog.locator('[aria-live="polite"]')).toContainText('3')
  await expect(dialog.locator('#booking-check-out')).toHaveAttribute('min', '2030-05-11')
})

test('mobile navigation and sticky booking action are usable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const menuButton = page.getByRole('button', { name: 'Відкрити меню' })
  await expect(menuButton).toBeVisible()
  await menuButton.click()
  await expect(page.getByRole('navigation', { name: 'Мобільна навігація' })).toBeVisible()
  await page.getByRole('button', { name: 'Закрити меню' }).click()
  await page.evaluate(() => window.scrollTo(0, 700))
  await expect(page.locator('.mobile-booking-bar')).toBeVisible()
  await expect(page.locator('.mobile-booking-bar button')).toBeVisible()
})

test('page does not throw uncaught JavaScript errors', async ({ page }) => {
  const pageErrors: string[] = []
  page.on('pageerror', (error) => pageErrors.push(error.message))
  await page.goto('/')
  await expect(page.locator('main')).toBeVisible()
  // The hero contains a continuously loading YouTube iframe; networkidle is not a valid readiness signal.
  await page.waitForTimeout(1000)
  expect(pageErrors).toEqual([])
})

test('language switcher changes locale without falling back to Ukrainian and preserves the current page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')

  const switcher = page.getByRole('group').first()
  await switcher.getByRole('button', { name: 'English' }).click()
  await expect(page).toHaveURL(/\\/en$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')

  await page.getByRole('group').first().getByRole('button', { name: 'Polski' }).click()
  await expect(page).toHaveURL(/\\/pl$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'pl')

  await page.goto('/routes')
  await page.getByRole('group').first().getByRole('button', { name: 'Română' }).click()
  await expect(page).toHaveURL(/\\/ro\\/routes$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'ro')
})
