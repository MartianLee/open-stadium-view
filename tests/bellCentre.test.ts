import { expect, it } from 'vitest'
import { bellCentre as spec } from '../src/data/bellCentre'
import { getScreens } from '../src/domain/scoreboard'
import { stadiumExtent } from '../src/domain/plan'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 20_962, tolerance: 0.02 }) // Confirmed, hockey

it('has a rink of 200 × 85 ft', () => {
  expect(spec.field.length).toBeCloseTo(200 * 0.3048)
  expect(spec.field.width).toBeCloseTo(85 * 0.3048)
})

it('the screens have the published size: 41 × 21 ft along the ice and 32 × 21 ft at the ends', () => {
  const screens = getScreens(spec)
  expect(screens.map(({ width }) => width / 0.3048)).toEqual([41, 41, 32, 32].map((feet) => expect.closeTo(feet, 1)))
  for (const { height } of screens) expect(height / 0.3048).toBeCloseTo(21, 1)
})

it('the stands fit inside the outline on the map and below the lights', () => {
  const upper = spec.tiers[2]
  if (upper.plan.kind !== 'roundedRect') throw new Error('Expected a rounded rectangle')
  const depth = (upper.rows - 0.5) * upper.rowDepth
  expect(upper.plan.halfX + depth).toBeLessThan(145.9 / 2)
  expect(upper.plan.halfZ + depth).toBeLessThan(107.1 / 2)
  expect(stadiumExtent(spec).height).toBeLessThan(spec.lighting.indoor!.grid.height)
})
