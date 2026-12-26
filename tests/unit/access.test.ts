import { expect, test } from 'vitest'

import { hasRole } from '../../lib/access'

test('only the named roles are allowed', () => {
  expect(hasRole({ role: 'editor' }, 'admin', 'editor')).toBe(true)
  expect(hasRole({ role: 'sales' }, 'admin', 'editor')).toBe(false)
  expect(hasRole(null, 'admin')).toBe(false)
})
