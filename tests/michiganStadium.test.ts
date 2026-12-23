import { expect, it } from 'vitest'
import { michiganStadium as spec } from '../src/data/michiganStadium'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 107_601, tolerance: 0.02 }) // Confirmed

it('is one bowl of 44 sections around a 120 × 53 1/3 yard field', () => {
  expect(spec.tiers).toHaveLength(1)
  expect(spec.tiers[0].sections).toHaveLength(44)
  expect(spec.field.length).toBeCloseTo(120 * 0.9144)
  expect(spec.field.width).toBeCloseTo(160 * 0.3048)
})

it('70 rows fit just inside the documented 756 × 586 ft outline of the original bowl', () => {
  const [{ plan, rowDepth }] = spec.tiers
  if (plan.kind !== 'roundedRect') throw new Error('Expected a rounded rectangle')
  for (const [half, feet] of [[plan.halfX, 756], [plan.halfZ, 586]]) {
    const rest = (feet * 0.3048) / 2 - (half + 69.5 * rowDepth)
    expect(rest).toBeGreaterThan(0)
    expect(rest).toBeLessThan(4) // Left for the walkway behind the top row
  }
})

it('only the two video boards are obstacles, at their documented size', () => {
  expect(spec.obstacles.map(({ size }) => size.slice(1))).toEqual([[17, 46], [17, 46]])
})
