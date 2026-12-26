import { expect, test } from '@playwright/test'

// These hold whatever is in the catalogue, so they never depend on real products.
for (const [path, heading] of [
  ['/equipment', 'Equipment'],
  ['/consumables', 'Consumables'],
]) {
  test(`${path} loads with its title and breadcrumb`, async ({ page }) => {
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toContainText('Home')
  })
}

test('a search with no match offers WhatsApp with the words filled in', async ({ page }) => {
  await page.goto('/search?q=zzqqxxyy')
  await expect(
    page.getByRole('main').getByRole('link', { name: 'Ask on WhatsApp' }),
  ).toHaveAttribute('href', /zzqqxxyy/)
})

test('an unknown category or product returns 404', async ({ page }) => {
  for (const path of ['/equipment/no-such-category', '/equipment/no-such/no-such-product']) {
    expect((await page.goto(path))?.status()).toBe(404)
  }
})
