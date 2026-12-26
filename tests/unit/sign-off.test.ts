import { expect, test } from 'vitest'

import { resolveSignOff } from '../../lib/catalogue/sign-off'

const now = new Date('2027-01-15T09:00:00Z')
const specs = (value: string) => [{ title: 'Performance', rows: [{ label: 'Throughput', value }] }]
const engineer = { name: 'Eng. Test', role: 'engineer' }
const editor = { name: 'Editor Test', role: 'editor' }
const signed = {
  specGroups: specs('60 per hour'),
  specsChecked: true,
  specCheckedBy: 'Eng. Test',
  specCheckedOn: '2027-01-01T09:00:00.000Z',
}
const unsigned = { specsChecked: false, specCheckedBy: null, specCheckedOn: null }

test('an engineer ticking the box signs with their name and the date', () => {
  expect(
    resolveSignOff({ specGroups: specs('60 per hour'), specsChecked: true }, null, engineer, now),
  ).toEqual({
    specsChecked: true,
    specCheckedBy: 'Eng. Test',
    specCheckedOn: now.toISOString(),
  })
})

test('an editor cannot sign', () => {
  expect(
    resolveSignOff({ specGroups: specs('60 per hour'), specsChecked: true }, null, editor, now),
  ).toEqual(unsigned)
})

test('an editor changing the specs removes the sign-off', () => {
  expect(resolveSignOff({ specGroups: specs('90 per hour') }, signed, editor, now)).toEqual(unsigned)
})

test('other edits keep the sign-off, and a typed name or date is ignored', () => {
  expect(resolveSignOff({ specCheckedBy: 'Someone else' }, signed, editor, now)).toEqual({
    specsChecked: true,
    specCheckedBy: signed.specCheckedBy,
    specCheckedOn: signed.specCheckedOn,
  })
})

test('there is nothing to sign without spec rows', () => {
  expect(resolveSignOff({ specGroups: [], specsChecked: true }, null, engineer, now)).toEqual(
    unsigned,
  )
})
