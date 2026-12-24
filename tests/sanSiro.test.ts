import { expect, it } from 'vitest'
import { sanSiro as spec } from '../src/data/sanSiro'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 75_817, tolerance: 0.02 }) // Confirmed

const seatsOf = (...ids: string[]) =>
  generateSeats({ ...spec, tiers: spec.tiers.filter(({ id }) => ids.includes(id)) }).length

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(260.3)
  expect(width).toBeLessThan(183.6)
})

it('the three rings have as many seats as the operator gives', () => {
  expect(Math.abs(seatsOf('First') - 26223) / 26223).toBeLessThan(0.02)
  expect(Math.abs(seatsOf('Second') - 32401) / 32401).toBeLessThan(0.02)
  expect(Math.abs(seatsOf('Third') - 17193) / 17193).toBeLessThan(0.02)
})

it('the third ring leaves out the east side', () => {
  const { arc } = spec.tiers.find(({ id }) => id === 'Third')!
  expect(arc.from).toBeGreaterThan(0.1) // 0 is the middle of the +Z side, which is east.
  expect(arc.to).toBeLessThan(0.9)
})

it('the pitch points 21° east of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.309, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North goal', minusX: 'South goal' })
})
