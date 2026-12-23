import { expect, it } from 'vitest'
import { arthurAshe as spec } from '../src/data/arthurAshe'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 23_771, tolerance: 0.02 }) // Confirmed, before the 2026 rebuild

it('is an octagon around a doubles court with the levels seen in photos', () => {
  expect(spec.field).toEqual({ length: 23.77, width: 10.97 })
  expect(spec.tiers.every(({ plan }) => plan.kind === 'chamferedRect')).toBe(true)
  // Two suite rings hang between the courtside and loge levels.
  expect(spec.tiers.map(({ id }) => id)).toEqual(['Court', 'SuiteA', 'SuiteB', 'Loge', 'Prom'])
  const suites = spec.tiers.filter(({ id }) => id.startsWith('Suite'))
  expect(suites.flatMap(({ sections }) => sections)).toHaveLength(90) // Confirmed number of suites
})
