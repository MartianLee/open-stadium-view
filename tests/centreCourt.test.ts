import { expect, it } from 'vitest'
import { centreCourt as spec } from '../src/data/centreCourt'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 14_979, tolerance: 0.02 }) // Confirmed

it('the stands fit inside the outline on the map', () => {
  const { length, width, top } = seatOutline(spec)
  expect(length).toBeLessThan(109.7)
  expect(width).toBeLessThan(127.4)
  expect(top).toBeLessThan(16) // The roof is 16 m above the court.
})

it('the court points 27° west of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.175, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North baseline', minusX: 'South baseline' })
})
