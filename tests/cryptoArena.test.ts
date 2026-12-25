import { expect, it } from 'vitest'
import { cryptoArena as spec } from '../src/data/cryptoArena'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 19_079, tolerance: 0.02 }) // Confirmed, basketball

const seatsOf = (...ids: string[]) =>
  generateSeats({ ...spec, tiers: spec.tiers.filter(({ id }) => ids.includes(id)) }).length

it('about two thirds of the seats are in the lower bowl', () => {
  const share = seatsOf('Floor', 'Lower') / seatsOf('Floor', 'Lower', 'Upper')
  expect(share).toBeGreaterThan(0.64)
  expect(share).toBeLessThan(0.69)
})

it('the main display is 27 ft high and 170.5 ft around', () => {
  const { side, end } = spec.screens!
  expect(side.height / 0.3048).toBeCloseTo(27)
  expect((2 * (side.width + end.width)) / 0.3048).toBeCloseTo(170.5)
})

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(221)
  expect(width).toBeLessThan(161)
})
