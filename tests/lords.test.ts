import { expect, it } from 'vitest'
import { lords as spec } from '../src/data/lords'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 31_180, tolerance: 0.02 }) // Confirmed

it('the stands leave the ground shown on the map free, 160 × 131 m', () => {
  const { inner } = seatOutline(spec)
  expect(inner.x * 2).toBeGreaterThan(159)
  expect(inner.z * 2).toBeGreaterThan(130)
})

it('the Compton and Edrich stands have three levels and about 11,600 seats together', () => {
  const tiers = spec.tiers.filter(({ id }) => /^(Compton|Edrich)/.test(id))
  expect(tiers).toHaveLength(6)
  expect(Math.abs(generateSeats({ ...spec, tiers }).length - 11_600) / 11_600).toBeLessThan(0.05)
})

it('the stands are in the order of the map, going around from the Nursery End', () => {
  const middle = (name: string) => {
    const { arc } = spec.tiers.find(({ id }) => id.startsWith(name))!
    return (((arc.from + arc.to) / 2 + 1) % 1 + 0.75) % 1 // 0 at the Nursery End
  }
  const order = ['Compton', 'Grand', 'Warner', 'Pavilion', 'Allen', 'Tavern', 'Mound', 'Edrich']
  const turns = order.map(middle)
  expect([...turns].sort((a, b) => a - b)).toEqual(turns)
})

it('the ground points 53° east of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.397, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'Nursery End', minusX: 'Pavilion End' })
})
