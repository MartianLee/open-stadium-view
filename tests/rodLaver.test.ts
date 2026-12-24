import { expect, it } from 'vitest'
import { rodLaver as spec } from '../src/data/rodLaver'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 14_820, tolerance: 0.02 }) // Confirmed, tennis

it('the stands fit inside the outline on the map', () => {
  const { length, width, top } = seatOutline(spec)
  expect(length).toBeLessThan(127.1)
  expect(width).toBeLessThan(110.7)
  expect(top).toBeLessThan(30) // Height of the building
})

it('the court points 8° east of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.273, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North baseline', minusX: 'South baseline' })
})

it('is in the southern hemisphere', () => {
  expect(spec.southern).toBe(true)
})
