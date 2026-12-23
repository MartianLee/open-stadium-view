import { expect, it } from 'vitest'
import { kokugikan as spec } from '../src/data/kokugikan'
import { stadiumExtent } from '../src/domain/plan'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 11_098, tolerance: 0.02 }) // Confirmed

it('has a ring 4.55 m across, with room around its 6.7 m platform', () => {
  expect(spec.field).toEqual({ length: 4.55, width: 4.55 })
  const [ringside] = spec.tiers
  if (ringside.plan.kind !== 'roundedRect') throw new Error('Expected a rounded rectangle')
  expect(ringside.plan.halfX - ringside.rowDepth / 2).toBeGreaterThan(6.7 / 2)
})

it('people sit on the floor downstairs and on chairs upstairs', () => {
  expect(spec.tiers.map(({ id, eyeHeight }) => [id, eyeHeight])).toEqual([['Ringside', 0.8], ['Box', 0.8], ['Upper', 1.2]])
})

it('fits under a roof of 8,360 m²', () => {
  const upper = spec.tiers[2]
  if (upper.plan.kind !== 'roundedRect') throw new Error('Expected a rounded rectangle')
  expect((2 * (upper.plan.halfX + (upper.rows - 0.5) * upper.rowDepth)) ** 2).toBeLessThan(8360)
  expect(stadiumExtent(spec).height).toBeLessThan(spec.lighting.indoor!.grid.height)
})
