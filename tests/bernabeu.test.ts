import { expect, it } from 'vitest'
import { bernabeu as spec } from '../src/data/bernabeu'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 83_186, tolerance: 0.02 }) // Confirmed

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(242.4)
  expect(width).toBeLessThan(219.2)
})

it('the pitch points 4° east of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.261, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North goal', minusX: 'South goal' })
})
