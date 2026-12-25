import { expect, it } from 'vitest'
import { edenPark as spec } from '../src/data/edenPark'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 50_000, tolerance: 0.02 }) // Confirmed, standard seating

const seatsOf = (...ids: string[]) =>
  generateSeats({ ...spec, tiers: spec.tiers.filter(({ id }) => ids.includes(id)) }).length

it('the south stand is the largest and has three levels, the west stand is the smallest', () => {
  const south = spec.tiers.filter(({ id }) => id.startsWith('South'))
  expect(south).toHaveLength(3)
  const count = (name: string) => seatsOf(...spec.tiers.map(({ id }) => id).filter((id) => id.startsWith(name)))
  expect(count('South')).toBeGreaterThan(21_000)
  expect(count('South')).toBeLessThan(24_500)
  expect(Math.abs(count('East') - 8300) / 8300).toBeLessThan(0.05) // Published for the stands of 2010
  for (const name of ['North', 'East']) expect(count('West')).toBeLessThan(count(name))
})

it('the pitch is 120 × 71 m on the map with both in-goal areas', () => {
  expect(spec.field.length).toBeCloseTo(119.7, 0)
  expect(spec.field.width).toBeCloseTo(70.9, 0)
})

it('the stands stay inside the outlines on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(240)
  expect(width).toBeLessThan(219)
})

it('the pitch points 14° south of east', () => {
  expect(spec.northTurn).toBeCloseTo(0.54, 2)
})
