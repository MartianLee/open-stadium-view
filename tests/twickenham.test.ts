import { expect, it } from 'vitest'
import { twickenham as spec } from '../src/data/twickenham'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 82_000, tolerance: 0.02 }) // Confirmed, rugby

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(261.3)
  expect(width).toBeLessThan(207.2)
})

it('the pitch points 35° west of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.154, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North posts', minusX: 'South posts' })
})
