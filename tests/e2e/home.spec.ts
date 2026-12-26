import { expect, test } from '@playwright/test'

test('home page loads and shows "Request a quote"', async ({ page }) => {
  const response = await page.goto('/')
  expect(response?.status()).toBe(200)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-KE')
  for (const area of [page.getByRole('banner'), page.getByRole('main')]) {
    await expect(area.getByRole('link', { name: 'Request a quote' })).toBeVisible()
  }
})
