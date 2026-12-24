import { expect, it } from 'vitest'
import { lanxessArena as spec } from '../src/data/lanxessArena'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 19_500, tolerance: 0.02 }) // Confirmed, handball

const seatsOf = (...ids: string[]) =>
  generateSeats({ ...spec, tiers: spec.tiers.filter(({ id }) => ids.includes(id)) }).length

it('the stands fit inside the outline on the map', () => {
  const { length, width, top } = seatOutline(spec)
  expect(length).toBeLessThan(146.8)
  expect(width).toBeLessThan(121.9)
  expect(top).toBeLessThan(spec.lighting.indoor!.grid.height)
})

it('has about 7,000 seats in the lower level', () => {
  expect(Math.abs(seatsOf('Lower') - 7000) / 7000).toBeLessThan(0.03)
})
