import { readdirSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

import { packages } from '../../content/packages'
import { parseMarkdown } from '../../lib/content/parse-markdown'

const files = ['pages', 'articles'].flatMap((folder) =>
  readdirSync(`content/${folder}`).map((name) => ({
    name: `${folder}/${name}`,
    text: readFileSync(`content/${folder}/${name}`, 'utf8'),
  })),
)

// From the voice rules in docs/plan/05-ui-design.md.
const banned =
  /cutting-edge|state-of-the-art|seamless|elevate|empower|revolutionary|world-class|one-stop|kenya['’]s choice/i

test.each(files)('$name has its titles and keeps the voice rules', ({ text }) => {
  const { fields, body } = parseMarkdown(text)
  expect(fields.title).toBeTruthy()
  expect(fields.seoTitle.length).toBeLessThanOrEqual(70)
  expect(fields.seoDescription.length).toBeLessThanOrEqual(170)
  expect(body).not.toMatch(/^# /m)
  // The address of an old article is not our wording.
  expect(text.replace(/^oldAddresses: .*$/m, '')).not.toMatch(banned)
})

test('packages fit the Google fields and keep the voice rules', () => {
  for (const { seo, contents } of packages) {
    expect(seo.title.length).toBeLessThanOrEqual(70)
    expect(seo.description.length).toBeLessThanOrEqual(170)
    expect(contents.length).toBeGreaterThan(0)
  }
  expect(JSON.stringify(packages)).not.toMatch(banned)
})

test('a colon inside a title is kept, and a file without fields is refused', () => {
  expect(parseMarkdown('---\ntitle: One: two\n---\nText').fields.title).toBe('One: two')
  expect(() => parseMarkdown('Text only')).toThrow()
})
