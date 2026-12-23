import { expect, it } from 'vitest'
import { daeguImBankPark as spec } from '../src/data/daeguImBankPark'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 12_415, tolerance: 0.03 }) // Confirmed, seat count at opening

it('the north and south goals stand at the ends of a pitch of the recommended size', () => {
  expect(spec.field).toEqual({ length: 105, width: 68 }) // Estimated, measured to the pitch lines
  expect(spec.goalLabels).toEqual({ plusX: 'North goal', minusX: 'South goal' })
  expect(spec.obstacles).toEqual([])
})

it('seats are only where aerial photos show them', () => {
  const ids = spec.tiers.map(({ id }) => id)
  // One level in front of the main building in the west, and no seats in the two corners beside it.
  // The two eastern corners have seats on the upper level only.
  expect(ids).toEqual(['1E', '1N', '1W', '1S', '2SE', '2E', '2NE', '2N', '2S'])
  for (const { id, sections } of spec.tiers) {
    if (id.endsWith('N')) expect(sections, id).toHaveLength(5) // Confirmed
  }
})

it('applies the reported 7 m setback on all four sides and keeps the estimated profile of each level', () => {
  for (const tier of spec.tiers) {
    const lower = tier.id.startsWith('1')
    const { plan, rowDepth, rise } = tier
    if (plan.kind !== 'chamferedRect') throw new Error('Expected an octagonal plan')
    const offset = (lower ? 0 : 9.2) + rowDepth / 2
    expect(plan.halfX - offset - 52.5).toBeCloseTo(7)
    expect(plan.halfZ - offset - 34).toBeCloseTo(7)
    expect(plan.chamfer - (2 - Math.SQRT2) * offset).toBeCloseTo(4)
    expect(rowDepth).toBe(0.8)
    expect(tier.rows).toBe(lower ? 9 : 13)
    expect(Math.atan(rise / rowDepth) * 180 / Math.PI).toBeCloseTo(lower ? 26.6 : 33, 1)
    expect(tier.seating).toEqual({ kind: 'pitch', pitch: 0.5 })
  }
})
