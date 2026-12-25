import { expect, it } from 'vitest'
import { arrowhead as spec } from '../src/data/arrowhead'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 76_416, tolerance: 0.02 }) // Confirmed

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(251)
  expect(width).toBeLessThan(242)
})

it('the upper deck is taller along the sides than at the ends', () => {
  const top = (id: string) => {
    const { baseHeight, rows, rise } = spec.tiers.find((tier) => tier.id === id)!
    return baseHeight + (rows - 1) * rise
  }
  expect(top('NorthTop')).toBeGreaterThan(top('Upper') + 3)
  expect(top('SouthTop')).toBeGreaterThan(top('Upper') + 3)
})

it('the field runs from southeast to northwest', () => {
  expect(spec.northTurn).toBeCloseTo(0.131, 2)
})
