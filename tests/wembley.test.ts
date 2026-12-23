import { expect, it } from 'vitest'
import { wembley as spec } from '../src/data/wembley'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 90_000, tolerance: 0.02 }) // Confirmed

it.each([
  ['Lower', 34_303],
  ['Middle', 16_532],
  ['Upper', 39_165],
])('the %s level has about its confirmed number of seats', (id, capacity) => {
  const count = generateSeats({ ...spec, tiers: spec.tiers.filter((tier) => tier.id === id) }).length
  expect(Math.abs(count - capacity) / capacity).toBeLessThanOrEqual(0.03)
})

it('the last row stays below the roof, 52 m above the pitch', () => {
  const { baseHeight, rows, rise, eyeHeight } = spec.tiers[2]
  expect(baseHeight + (rows - 1) * rise + eyeHeight).toBeLessThan(52)
})

it('the pitch runs from west to east', () => {
  expect(spec.goalLabels).toEqual({ plusX: 'East goal', minusX: 'West goal' })
  expect(spec.northTurn).toBe(0.5) // North is on the -Z side.
})
