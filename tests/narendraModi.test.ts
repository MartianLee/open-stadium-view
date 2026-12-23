import { expect, it } from 'vitest'
import { narendraModi as spec } from '../src/data/narendraModi'
import { generateSeats } from '../src/domain/generateSeats'
import { stadiumExtent } from '../src/domain/plan'
import { describeVenue } from './describeVenue'

// The engineers' figure. The extended capacity of 132,000 does not fit the published 55 m width of the seating.
describeVenue(spec, { capacity: 110_000, tolerance: 0.02 })

it('has two levels of roughly 50,000 or more seats', () => {
  expect(spec.tiers).toHaveLength(2)
  for (const tier of spec.tiers) expect(generateSeats({ ...spec, tiers: [tier] }).length).toBeGreaterThan(48_000)
})

it('the seating is 55 m wide and stays inside the outline on the map', () => {
  const [lower, upper] = spec.tiers
  if (lower.plan.kind !== 'ellipse' || upper.plan.kind !== 'ellipse') throw new Error('Expected ellipses')
  const inner = lower.plan.radiusX - lower.rowDepth / 2
  const outer = upper.plan.radiusX + (upper.rows - 0.5) * upper.rowDepth
  expect(outer - inner).toBeCloseTo(55, 0)
  expect(stadiumExtent(spec).radius).toBeLessThan(288.2 / 2)
})
