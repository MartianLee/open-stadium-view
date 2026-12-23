import { expect, it } from 'vitest'
import { stadeDeFrance as spec } from '../src/data/stadeDeFrance'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 81_338, tolerance: 0.02 }) // Confirmed, football and rugby

it('the stands fit inside the outline on the map', () => {
  const { length, width, inner, top } = seatOutline(spec)
  expect(length).toBeLessThan(321.8)
  expect(width).toBeLessThan(280.7)
  // The lower stand surrounds an area of 163 × 103 m on the map.
  expect(inner.x * 2).toBeGreaterThan(163)
  expect(inner.x * 2).toBeLessThan(167)
  expect(inner.z * 2).toBeGreaterThan(102)
  expect(inner.z * 2).toBeLessThan(107)
  expect(top).toBeLessThan(42) // Height of the building
})

it('the lower stand has about 25,000 seats', () => {
  const lower = generateSeats({ ...spec, tiers: spec.tiers.slice(0, 1) }).length
  expect(Math.abs(lower - 25_000) / 25_000).toBeLessThan(0.03)
})

it('the pitch points 11° west of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.219, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North posts', minusX: 'South posts' })
})
