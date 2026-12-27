import { expect, test } from '@playwright/test'

test('main menu reaches every section', async ({ page, isMobile }) => {
  await page.goto('/')
  const header = page.getByRole('banner')
  if (isMobile) await header.locator('summary').click()
  for (const name of ['Equipment', 'Consumables', 'Solutions', 'Service', 'About']) {
    await expect(header.getByRole('link', { name, exact: true })).toBeVisible()
  }
})

test('footer shows how to reach Biocare', async ({ page }) => {
  await page.goto('/')
  const footer = page.getByRole('contentinfo')
  await expect(footer.getByRole('link', { name: /^Sales/ })).toHaveAttribute('href', /^tel:\+254/)
  await expect(footer.getByRole('link', { name: 'Privacy policy' })).toBeVisible()
})

test('an unknown address returns 404 inside the site layout', async ({ page }) => {
  const response = await page.goto('/no-such-page')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('There is no page at this address')
  await expect(page.getByRole('contentinfo')).toBeVisible()
  await page.waitForLoadState('networkidle')
  await expect(page).toHaveTitle('Page not found | Biocare')
})

test('nothing overflows on a 360 px phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await page.goto('/')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
})
