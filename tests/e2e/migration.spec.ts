import { expect, test } from '@playwright/test'

// Without a database every old address still goes to its section, so these run in GitHub's checks.
const oldAddresses = [
  '/products',
  '/products?product=dymind-dh36',
  '/products?product=never-existed',
  '/products?category=hematology',
  '/blog',
  '/blog/dymind-hematology-analyzers-kenya',
  '/faq',
]

for (const address of oldAddresses) {
  test(`${address} moves for good to a page that works`, async ({ request }) => {
    const moved = await request.get(address, { maxRedirects: 0 })
    expect(moved.status()).toBe(301)
    const page = await request.get(moved.headers().location, { maxRedirects: 0 })
    expect(page.status()).toBe(200)
  })
}

test('the sitemap lists pages that work, and robots.txt points to it', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname)
  expect(paths).toContain('/equipment')
  // Ten at a time, because the catalogue has well over a hundred pages.
  for (let start = 0; start < paths.length; start += 10) {
    await Promise.all(
      paths.slice(start, start + 10).map(async (path) => {
        expect((await request.get(path)).status(), path).toBe(200)
      }),
    )
  }
  expect(await (await request.get('/robots.txt')).text()).toMatch(/Sitemap: .*\/sitemap\.xml/)
})

test('the home page tells Google who Biocare is', async ({ page }) => {
  await page.goto('/')
  const data = await page.locator('script[type="application/ld+json"]').first().textContent()
  expect(JSON.parse(data ?? '')).toMatchObject({
    name: 'Biocare Health Systems Limited',
    telephone: expect.stringMatching(/^\+254\d{9}$/),
  })
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /share\.png/)
})
