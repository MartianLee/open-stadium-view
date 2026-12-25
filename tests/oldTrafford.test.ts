import { expect, it } from 'vitest'
import { oldTrafford as spec } from '../src/data/oldTrafford'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 74_158, tolerance: 0.02 }) // Confirmed

it('the north stand has three levels, the ends two and the south stand one', () => {
  // Levels that reach the middle of each side: 0 is south, 0.25 east, 0.5 north and 0.75 west.
  const levels = (turn: number) =>
    spec.tiers.filter(({ arc }) => [-1, 0, 1].some((k) => arc.from <= turn + k && turn + k <= arc.to)).length
  expect([0, 0.25, 0.5, 0.75].map(levels)).toEqual([1, 2, 3, 2])
})

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(249.8)
  expect(width).toBeLessThan(197.1)
})

it('the pitch points 70° east of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.446, 2)
})
