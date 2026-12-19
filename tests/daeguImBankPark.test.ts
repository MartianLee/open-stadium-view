import { expect, it } from 'vitest'
import { daeguImBankPark as spec } from '../src/data/daeguImBankPark'
import { planBreaks } from '../src/domain/plan'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 12_415, tolerance: 0.03 }) // Confirmed, seat count at opening

it('the north and south goals stand at the ends of a pitch of the recommended size', () => {
  expect(spec.field).toEqual({ length: 105, width: 68 }) // Estimated, measured to the pitch lines
  expect(spec.goalLabels).toEqual({ plusX: 'North goal', minusX: 'South goal' })
  expect(spec.obstacles).toEqual([])
})

it("both levels are split along the octagon's sides, with five sections in the N stand", () => {
  expect(spec.tiers).toHaveLength(16)
  for (const level of [1, 2]) {
    const tiers = spec.tiers.filter(tier => tier.id.startsWith(String(level)))
    expect(tiers).toHaveLength(8)
    const breaks = planBreaks(tiers[0].plan)
    const bounds = [-breaks[0], ...breaks]
    tiers.forEach((tier, i) => {
      expect(tier.arc).toEqual({ from: bounds[i], to: bounds[i + 1] })
      expect(tier.sections.every(name => !name.includes('-'))).toBe(true)
    })
    expect(tiers[2].id).toBe(level + 'N')
    expect(tiers[2].sections).toHaveLength(5)
  }
})

it('applies the reported 7 m setback on all four sides and keeps the estimated profile of each level', () => {
  for (const tier of spec.tiers) {
    const lower = tier.id.startsWith('1')
    const { plan, rowDepth, rise } = tier
    if (plan.kind !== 'chamferedRect') throw new Error('Expected an octagonal plan')
    const offset = (lower ? 0 : 7.6) + rowDepth / 2
    expect(plan.halfX - offset - 52.5).toBeCloseTo(7)
    expect(plan.halfZ - offset - 34).toBeCloseTo(7)
    expect(plan.chamfer - (2 - Math.SQRT2) * offset).toBeCloseTo(10.5)
    expect(rowDepth).toBe(0.8)
    expect(tier.rows).toBe(lower ? 7 : 11)
    expect(tier.baseHeight).toBe(lower ? 1.5 : 5.5)
    expect(Math.atan(rise / rowDepth) * 180 / Math.PI).toBeCloseTo(lower ? 26.6 : 33, 1)
    expect(tier.seating).toEqual({ kind: 'pitch', pitch: 0.5 })
  }
})
