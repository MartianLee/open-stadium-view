import { expect, it } from 'vitest'
import { maracana as spec } from '../src/data/maracana'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 73_139, tolerance: 0.02 }) // Confirmed

it('the stands fit inside the outline on the map', () => {
  const { length, width, inner, top } = seatOutline(spec)
  expect(length).toBeLessThan(303.9)
  expect(width).toBeLessThan(293.5)
  // The opening in the seating bowl is 159 × 120 m on the map.
  expect(inner.x * 2).toBeGreaterThan(159)
  expect(inner.x * 2).toBeLessThan(163)
  expect(inner.z * 2).toBeGreaterThan(119)
  expect(inner.z * 2).toBeLessThan(123)
  expect(top).toBeLessThan(32) // Height of the stands on the map
})

it('the pitch points 31° east of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.336, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North goal', minusX: 'South goal' })
})
