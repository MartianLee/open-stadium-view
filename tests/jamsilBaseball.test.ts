import { expect, it } from 'vitest'
import { jamsilBaseball as spec } from '../src/data/jamsilBaseball'
import { insideField } from '../src/domain/field'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 23_750, tolerance: 0.01 }) // Confirmed, 2026

const homeX = spec.diamond!.homeX
const radius = spec.field.length / 2

/** Distance from home plate to the fence, at an angle from the line to center field. */
function fence(degrees: number) {
  const angle = (degrees * Math.PI) / 180
  const along = homeX * Math.cos(angle)
  return -along + Math.sqrt(along ** 2 - homeX ** 2 + radius ** 2)
}

it('the fence is 125 m away in center, 100 m at the poles and about 120 m in between', () => {
  expect(fence(0)).toBeCloseTo(125, 1)
  expect(fence(45)).toBeCloseTo(100, 0)
  expect(fence(22.5)).toBeCloseTo(118.3, 1) // Published: 120
})

it('foul ground ends 20 m outside the foul lines', () => {
  // 30 m up the first base line, then sideways.
  const at = (offset: number) => [homeX + (30 - offset) * Math.SQRT1_2, (30 + offset) * Math.SQRT1_2] as const
  expect(insideField(spec, ...at(19.9))).toBe(true)
  expect(insideField(spec, ...at(20.1))).toBe(false)
  expect(insideField(spec, ...at(19.9), 0.5)).toBe(false)
  expect(insideField(spec, 73, 0)).toBe(true)
  expect(insideField(spec, 73.3, 0)).toBe(false)
})

it('has two infield decks, and one outfield level that leaves center field open', () => {
  expect(spec.tiers.map(({ id }) => id)).toEqual(['Lower', 'Upper', 'Left', 'Right'])
  const beyondCenter = generateSeats(spec).filter(({ position: [x, , z] }) => x > 0 && Math.abs(z) < 12)
  expect(beyondCenter).toEqual([])
})
