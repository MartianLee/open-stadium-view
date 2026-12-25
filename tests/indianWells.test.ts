import { expect, it } from 'vitest'
import { indianWells as spec } from '../src/data/indianWells'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 16_100, tolerance: 0.02 }) // Confirmed

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(168)
  expect(width).toBeLessThan(186)
})

it('the court runs from north to south', () => {
  expect(spec.northTurn).toBeCloseTo(0.25, 2)
})
