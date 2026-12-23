import { expect, it } from 'vitest'
import { principality as spec } from '../src/data/principality'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 73_931, tolerance: 0.01 }) // Confirmed, stadium operator

it.each([['Lower', 23_154], ['Middle', 15_626], ['Upper', 35_151]])('the %s level has about %i seats', (id, seats) => {
  const tier = spec.tiers.find((item) => item.id === id)!
  const count = generateSeats({ ...spec, tiers: [tier] }).length
  expect(Math.abs(count - seats) / seats).toBeLessThan(0.02)
})

it('the north end has no upper level', () => {
  const upper = generateSeats({ ...spec, tiers: [spec.tiers[2]] })
  expect(upper.filter(({ position: [x, , z] }) => x > 0 && Math.abs(z) < 25)).toEqual([])
})

it('the first row leaves room for the 120 × 79 m pitch area', () => {
  const seats = generateSeats(spec)
  expect(seats.filter(({ position: [x, , z] }) => Math.abs(x) < 60 && Math.abs(z) < 39.5)).toEqual([])
})
