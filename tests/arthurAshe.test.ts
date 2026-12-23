import { expect, it } from 'vitest'
import { arthurAshe as spec } from '../src/data/arthurAshe'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 23_771, tolerance: 0.02 }) // Confirmed, before the 2026 rebuild

it('is an octagon around a doubles court with about 3,000 courtside seats', () => {
  expect(spec.field).toEqual({ length: 23.77, width: 10.97 })
  expect(spec.tiers.every(({ plan }) => plan.kind === 'chamferedRect')).toBe(true)
  const courtside = generateSeats(spec).filter(({ section }) => section.startsWith('Court'))
  expect(Math.abs(courtside.length - 3000) / 3000).toBeLessThan(0.05)
})
