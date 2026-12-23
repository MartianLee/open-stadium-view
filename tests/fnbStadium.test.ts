import { expect, it } from 'vitest'
import { fnbStadium as spec } from '../src/data/fnbStadium'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 94_736, tolerance: 0.02 }) // Confirmed

it('the stands fit inside the outline on the map', () => {
  const { length, width, inner } = seatOutline(spec)
  expect(length).toBeLessThan(300.6)
  expect(width).toBeLessThan(299.4)
  // The opening in the seating bowl is 127 × 96 m on the map.
  expect(inner.x * 2).toBeGreaterThan(127)
  expect(inner.x * 2).toBeLessThan(131)
  expect(inner.z * 2).toBeGreaterThan(95)
  expect(inner.z * 2).toBeLessThan(100)
})

it('the pitch points 1° west of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.247, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North goal', minusX: 'South goal' })
})
