import { expect, test } from '@playwright/test'

for (const path of ['/', '/equipment', '/consumables', '/solutions', '/service', '/about', '/insights']) {
  test(`${path} shows its background photograph`, async ({ page }) => {
    await page.goto(path)
    const photo = page.locator('.on-photo img')
    await expect(photo).toHaveAttribute('alt', '')
    await expect
      .poll(() => photo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth))
      .toBeGreaterThan(300)
    await expect(page.locator('.on-photo').getByRole('heading', { level: 1 })).toBeVisible()
  })
}

test('the photograph of Nairobi names its photographer', async ({ page }) => {
  await page.goto('/contact')
  await expect(page.getByRole('link', { name: /Cynthia Omondi, CC BY 4.0/ })).toBeVisible()
})
