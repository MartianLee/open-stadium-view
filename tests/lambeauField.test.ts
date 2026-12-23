import { expect, it } from 'vitest'
import { lambeauField as spec } from '../src/data/lambeauField'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 81_441, tolerance: 0.02 }) // Confirmed

it('the bowl leaves the opening shown on the map, 138 × 79 m', () => {
  const { inner } = seatOutline(spec)
  expect(inner.x * 2).toBeGreaterThan(137)
  expect(inner.x * 2).toBeLessThan(141)
  expect(inner.z * 2).toBeGreaterThan(78)
  expect(inner.z * 2).toBeLessThan(82)
})

it('about 7,000 seats were added in four levels above the south end', () => {
  const south = spec.tiers.filter(({ id }) => id.startsWith('South'))
  expect(south).toHaveLength(4)
  expect(Math.abs(generateSeats({ ...spec, tiers: south }).length - 7_000) / 7_000).toBeLessThan(0.05)
  for (const { arc } of south) expect((arc.from + arc.to) / 2).toBeCloseTo(0.75) // -X is south.
})

it('the field runs from north to south', () => {
  expect(spec.northTurn).toBeCloseTo(0.25, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North goal', minusX: 'South goal' })
})
