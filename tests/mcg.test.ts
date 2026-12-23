import { expect, it } from 'vitest'
import { mcg as spec } from '../src/data/mcg'
import { arcLength, stadiumExtent } from '../src/domain/plan'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 95_000, tolerance: 0.02 }) // Confirmed, seats without standing room

it('has four tiers around an oval field, below the 45 m stand height', () => {
  expect(spec.tiers).toHaveLength(4)
  expect(spec.field).toEqual({ length: 147.8, width: 172.9 })
  expect(stadiumExtent(spec).height).toBeLessThan(45)
})

it('the ring that is 324 + 400 m long, like the two stands, runs through the middle of the seating', () => {
  const [first] = spec.tiers
  const last = spec.tiers[3]
  if (first.plan.kind !== 'ellipse' || last.plan.kind !== 'ellipse') throw new Error('Expected ellipses')
  const inner = arcLength(first.plan, 0, 1, 0)
  const outer = arcLength(last.plan, 0, 1, last.rows * last.rowDepth)
  expect(inner).toBeLessThan(724)
  expect(outer).toBeGreaterThan(724)
})
