import { expect, it } from 'vitest'
import { bombonera as spec } from '../src/data/bombonera'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 58_305, tolerance: 0.02 }) // Confirmed

it('three sides have three stacked levels, the east side only boxes', () => {
  const levels = (turn: number) =>
    spec.tiers.filter(({ arc }) => [-1, 0, 1].some((k) => arc.from <= turn + k && turn + k <= arc.to)).map(({ id }) => id)
  for (const turn of [0.25, 0.5, 0.75]) expect(levels(turn)).toEqual(['Lower', 'Middle', 'Upper'])
  expect(levels(0).every((id) => id.startsWith('Palcos'))).toBe(true)
})

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(189)
  expect(width).toBeLessThan(125)
})

it('the pitch points 26° west of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.176, 2)
})
