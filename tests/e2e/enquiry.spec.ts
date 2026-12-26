import { expect, test, type Page } from '@playwright/test'

// The server's answer is faked here, so these tests never save an enquiry.
const fakeReply = (page: Page, status: number, body: object) =>
  page.route('**/api/enquiry', (route) => route.fulfill({ status, json: body }))

async function fillContact(page: Page) {
  await page.getByLabel('Your name').fill('Test Buyer')
  await page.getByLabel('Phone or WhatsApp number').fill('0712 345 678')
  await page.getByLabel('Hospital, clinic or lab').fill('Test Hospital')
  await page.getByLabel('County').selectOption('Nakuru')
  await page.getByRole('checkbox', { name: /I agree/ }).check()
}

test('a quote request starts from the product and ends with a reference and WhatsApp', async ({
  page,
}) => {
  await fakeReply(page, 200, {
    ok: true,
    reference: 'BHS-2027-0142',
    whatsappUrl: 'https://wa.me/254700000000?text=BHS-2027-0142',
  })
  await page.goto('/quote?item=Dymind%20DH36')
  await expect(page.getByLabel('Item', { exact: true })).toHaveValue('Dymind DH36')
  await fillContact(page)

  const sent = page.waitForRequest('**/api/enquiry')
  await page.getByRole('button', { name: 'Send quote request' }).click()
  expect((await sent).postDataJSON().enquiry).toMatchObject({
    type: 'quote',
    items: [{ name: 'Dymind DH36', quantity: 1 }],
    county: 'Nakuru',
  })
  await expect(page.getByRole('heading', { name: 'Request BHS-2027-0142 received' })).toBeFocused()
  await expect(page.getByRole('link', { name: 'Send it on WhatsApp' })).toHaveAttribute(
    'href',
    /wa\.me/,
  )
})

test('missing details are explained and nothing is sent', async ({ page }) => {
  let sent = false
  await page.route('**/api/enquiry', (route) => {
    sent = true
    return route.abort()
  })
  await page.goto('/service')
  await page.getByRole('button', { name: 'Send service request' }).click()
  await expect(page.getByText('Enter your name.')).toBeVisible()
  await expect(page.getByText('Choose how urgent this is.')).toBeVisible()
  await expect(page.getByLabel('Machine and model')).toBeFocused()
  expect(sent).toBe(false)
})

test('when saving fails, the form keeps the details and offers WhatsApp', async ({ page }) => {
  await fakeReply(page, 500, {
    ok: false,
    error: 'We could not save your request.',
    whatsappUrl: 'https://wa.me/254700000000?text=hello',
  })
  await page.goto('/quote?item=Dymind%20DH36')
  await fillContact(page)
  await page.getByRole('button', { name: 'Send quote request' }).click()
  await expect(page.getByText('We could not save your request.')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Send it on WhatsApp' })).toBeVisible()
  await expect(page.getByLabel('Your name')).toHaveValue('Test Buyer')
})
