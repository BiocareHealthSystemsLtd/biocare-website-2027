import { expect, test } from '@playwright/test'

// Only what holds with an empty database, so these also run in GitHub's checks.
const pages = [
  { path: '/about', heading: 'About Biocare' },
  { path: '/contact', heading: 'Contact and showroom' },
  { path: '/solutions', heading: 'Equip a whole department' },
  { path: '/insights', heading: 'Buying and care guides' },
  { path: '/service', heading: 'Request a service visit' },
]

for (const { path, heading } of pages) {
  test(`${path} loads and fits a 360 px phone`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 })
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
  })
}

test('the contact page gives directions, hours and phone numbers', async ({ page }) => {
  await page.goto('/contact')
  const main = page.getByRole('main')
  await expect(main.getByRole('link', { name: 'Get directions' })).toHaveAttribute('href', /maps/)
  await expect(main.getByText(/Monday to Friday/)).toBeVisible()
  await expect(main.locator('a[href^="tel:+254"]')).toHaveCount(2)
})
