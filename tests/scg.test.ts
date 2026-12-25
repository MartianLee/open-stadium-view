import { expect, it } from 'vitest'
import { scg as spec } from '../src/data/scg'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 48_000, tolerance: 0.02 }) // Confirmed

const seatsOf = (...ids: string[]) =>
  generateSeats({ ...spec, tiers: spec.tiers.filter(({ id }) => ids.includes(id)) }).length

it('the stands leave the ground shown on the map free, 166 × 146 m', () => {
  const { inner } = seatOutline(spec)
  expect(inner.x * 2).toBeGreaterThan(165)
  expect(inner.z * 2).toBeGreaterThan(145)
})

it('the Victor Trumper Stand has about 12,000 seats', () => {
  expect(Math.abs(seatsOf('TrumperLower', 'TrumperUpper') - 12_000) / 12_000).toBeLessThan(0.05)
})

it('the stands are in the order of the map, going around from the Paddington End', () => {
  const middle = (name: string) => {
    const { arc } = spec.tiers.find(({ id }) => id.startsWith(name))!
    return ((arc.from + arc.to) / 2 + 1.75) % 1 // 0 at the Paddington End
  }
  const order = ['Members', 'Ladies', 'Brewongle', 'Churchill', 'Trumper', 'OReilly', 'Northern']
  const turns = order.map(middle)
  expect([...turns].sort((a, b) => a - b)).toEqual(turns)
})

it('the ground points 16° west of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.204, 2)
})
