import { expect, it } from 'vitest'
import { azteca as spec } from '../src/data/azteca'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 87_523, tolerance: 0.02 }) // Confirmed

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(261.2)
  expect(width).toBeLessThan(228.2)
})

it('the pitch points 6° east of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.267, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North goal', minusX: 'South goal' })
})
