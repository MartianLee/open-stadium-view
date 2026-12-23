import { expect, it } from 'vitest'
import { edenGardens as spec } from '../src/data/edenGardens'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 68_000, tolerance: 0.02 }) // Confirmed

it('the stands fit inside the outline on the map', () => {
  const { length, width, inner } = seatOutline(spec)
  expect(length).toBeLessThan(250.9)
  expect(width).toBeLessThan(244.3)
  // The stands surround a circle of 144 m on the map.
  expect(inner.x * 2).toBeGreaterThan(143)
  expect(inner.x * 2).toBeLessThan(147)
  expect(inner.z * 2).toBeGreaterThan(143)
  expect(inner.z * 2).toBeLessThan(147)
})

it('the boundary is about 67 m from the middle at the sides', () => {
  expect(spec.field.width / 2).toBeCloseTo(67)
})
