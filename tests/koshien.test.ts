import { expect, it } from 'vitest'
import { koshien as spec } from '../src/data/koshien'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 47_400, tolerance: 0.02 }) // Confirmed

const seatsOf = (...ids: string[]) =>
  generateSeats({ ...spec, tiers: spec.tiers.filter(({ id }) => ids.includes(id)) }).length

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(222.5)
  expect(width).toBeLessThan(225)
})

it('about 19,043 seats are in the outfield', () => {
  expect(Math.abs(seatsOf('Outfield') - 19043) / 19043).toBeLessThan(0.03)
})

it('has a single level of 50 rows behind the infield', () => {
  const infield = spec.tiers.filter(({ id }) => id !== 'Outfield')
  expect(infield.every(({ rows }) => rows === 50)).toBe(true)
})

it('the fence is 95 m away at the poles and 118 m in center', () => {
  const radius = spec.field.length / 2
  const { homeX } = spec.diamond!
  const pole = 95 * Math.SQRT1_2
  expect(radius - homeX).toBeCloseTo(118, 1)
  expect(Math.hypot(homeX + pole, pole)).toBeCloseTo(radius, 0)
})

it('center field points south', () => {
  expect(spec.northTurn).toBeCloseTo(0.75, 2)
})
