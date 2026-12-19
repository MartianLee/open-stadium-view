import { expect, it } from 'vitest'
import { daeguImBankPark as spec } from '../src/data/daeguImBankPark'
import { planBreaks } from '../src/domain/plan'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 12_415, tolerance: 0.03 }) // 확인, 개장 시 좌석 수

it('권고 규격의 피치 양 끝에 북쪽과 남쪽 골대를 둔다', () => {
  expect(spec.field).toEqual({ length: 105, width: 68 }) // 추정, 경기선 기준
  expect(spec.goalLabels).toEqual({ plusX: '북쪽 골대', minusX: '남쪽 골대' })
  expect(spec.obstacles).toEqual([])
})

it('관람석 두 층을 각각 팔각형의 변에 맞춰 나누고 N석은 다섯 구역으로 둔다', () => {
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

it('네 면에 보도된 7m 이격을 적용하고 층별 추정 단면을 유지한다', () => {
  for (const tier of spec.tiers) {
    const lower = tier.id.startsWith('1')
    const { plan, rowDepth, rise } = tier
    if (plan.kind !== 'chamferedRect') throw new Error('팔각형 평면이 필요합니다')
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
