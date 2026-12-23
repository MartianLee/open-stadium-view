import { expect, it } from 'vitest'
import { anfield as spec } from '../src/data/anfield'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 61_276, tolerance: 0.03 }) // Confirmed

// Published per stand, partly approximate
it.each([
  ['Dalglish', 11_762, ['DalglishLower', 'DalglishUpper']],
  ['Road', 15_697, ['RoadLower', 'RoadUpper']],
  ['Main', 20_676, ['MainLower', 'MainMiddle', 'MainUpper']],
  ['Kop', 12_850, ['Kop']],
])('the %s stand has its levels and about its published number of seats', (name, capacity, levels) => {
  const tiers = spec.tiers.filter(({ id }) => id.startsWith(name))
  expect(tiers.map(({ id }) => id)).toEqual(levels)
  const count = generateSeats({ ...spec, tiers }).length
  expect(Math.abs(count - capacity) / capacity).toBeLessThanOrEqual(0.05)
})

it('the four stands never overlap: each stays on its own side of the corner diagonals', () => {
  // Where the straight sides end. The same at every depth.
  const [cornerX, cornerZ] = [101 / 2, 68 / 2]
  const wrong = generateSeats(spec).filter(({ section, position: [x, , z] }) => {
    const [pastX, pastZ] = [Math.abs(x) - cornerX, Math.abs(z) - cornerZ]
    if (pastX <= 0 || pastZ <= 0) return false
    return /^(Dalglish|Main)/.test(section) ? pastX > pastZ : pastZ > pastX
  })
  expect(wrong.map(({ id }) => id)).toEqual([])
})

it('no stand is deeper than its building on the map', () => {
  // Depth of the building outline, plus the metre a rounded map outline can be off
  const depths = { Dalglish: 35.2, Road: 61.9, Main: 68.8, Kop: 56.8 }
  for (const [name, depth] of Object.entries(depths)) {
    for (const { id, plan, rows, rowDepth } of spec.tiers.filter((tier) => tier.id.startsWith(name))) {
      if (plan.kind !== 'roundedRect') throw new Error('Expected a rounded rectangle plan')
      const back = plan.halfZ - 34 - 3.4 + (rows - 0.5) * rowDepth
      expect(back, id).toBeLessThanOrEqual(depth + 1)
    }
  }
})
