import { expect, it } from 'vitest'
import { signalIdunaPark as spec } from '../src/data/signalIdunaPark'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 81_365, tolerance: 0.02 }) // Confirmed, league matches with standing

const seatsOf = (...ids: string[]) =>
  generateSeats({ ...spec, tiers: spec.tiers.filter(({ id }) => ids.includes(id)) }).length

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(239.5)
  expect(width).toBeLessThan(193.9)
})

it('the south stand is one level with 24,454 standing places', () => {
  expect(Math.abs(seatsOf('South') - 24454) / 24454).toBeLessThan(0.02)
  const { arc } = spec.tiers.find(({ id }) => id === 'South')!
  expect((arc.from + arc.to) / 2).toBeCloseTo(0.75) // -X is south.
})

it('the pitch points 8° west of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.228, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North goal', minusX: 'South goal' })
})
