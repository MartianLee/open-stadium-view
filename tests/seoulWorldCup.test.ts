import { describe, expect, it } from 'vitest'
import { seoulWorldCup as spec } from '../src/data/seoulWorldCup'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'

describe('서울월드컵경기장 조사 수치', () => {
  it('축구장 규격과 골라인 17m, 터치라인 11m 이격을 반영한다', () => {
    expect(spec.id).toBe('seoul-world-cup')
    expect(spec.sport).toBe('football')
    expect(spec.field).toEqual({ length: 105, width: 68 })
    expect(spec.obstacles).toEqual([])
    const lower = spec.tiers.filter(({ id }) => id.startsWith('1'))
    expect(lower).toHaveLength(8)
    for (const tier of lower) {
      expect(tier.plan).toMatchObject({ kind: 'chamferedRect', halfX: 69.5, halfZ: 45 })
    }
  })

  it('두 층의 팔각형을 변마다 나누고 구역 이름에 층을 표시한다', () => {
    expect(spec.tiers).toHaveLength(16)
    expect(spec.tiers.filter(({ id }) => id.startsWith('2'))).toHaveLength(8)
    expect(new Set(spec.tiers.map(({ baseHeight }) => baseHeight)).size).toBe(2)
    for (const tier of spec.tiers) {
      expect(tier.plan.kind).toBe('chamferedRect')
      for (const section of tier.sections) {
        expect(section).toMatch(/^[12][NESW]{1,2}\d+$/)
        expect(section.startsWith(tier.id)).toBe(true)
      }
      if (tier.id.startsWith('2')) {
        expect(tier.plan).toMatchObject({ halfX: 96.9, halfZ: 72.4 })
      }
    }
  })

  it('하층과 상층 각각의 좌석 수 오차가 3% 이내다', () => {
    const seats = generateSeats(spec)
    for (const [level, capacity] of [['1', 30_566], ['2', 34_000]] as const) {
      const count = seats.filter(({ section }) => section.startsWith(level)).length
      expect(Math.abs(count - capacity) / capacity).toBeLessThanOrEqual(0.03)
    }
  })
})

describeVenue(spec, { capacity: 64_566, tolerance: 0.03 })
