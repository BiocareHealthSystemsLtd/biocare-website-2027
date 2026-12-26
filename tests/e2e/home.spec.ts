import { expect, test } from '@playwright/test'

test('home page loads and shows "Request a quote"', async ({ page }) => {
  const response = await page.goto('/')
  expect(response?.status()).toBe(200)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-KE')
  await expect(page.getByRole('link', { name: 'Request a quote' })).toBeVisible()
})
