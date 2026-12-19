import { expect, it } from 'vitest'
import { allianzArena as spec } from '../src/data/allianzArena'
import { generateSeats } from '../src/domain/generateSeats'
import { planBreaks } from '../src/domain/plan'
import { describeVenue } from './describeVenue'

// 확인, 리그 경기 75,024명은 입석을 포함하므로 전 좌석제를 기준으로 한다.
describeVenue(spec, { capacity: 70_000, tolerance: 0.03 })

it('피치는 105 × 68m이고 하층 바닥 앞 끝은 양쪽 라인에서 7.5m 떨어져 있다', () => {
  expect(spec.field).toEqual({ length: 105, width: 68 })
  expect(spec.goalLabels).toEqual({ plusX: '북쪽 골대', minusX: '남쪽 골대' })
  for (const { plan, rowDepth } of spec.tiers.slice(0, 8)) {
    if (plan.kind !== 'roundedRect') throw new Error('둥근 사각형 평면이 필요합니다')
    expect(plan.halfX - rowDepth / 2).toBeCloseTo(60)
    expect(plan.halfZ - rowDepth / 2).toBeCloseTo(41.5)
    expect(plan.cornerRadius - rowDepth / 2).toBeCloseTo(7.5)
  }
})

it('관중석은 3층이고 층마다 직선과 모서리를 분리한다', () => {
  expect(spec.tiers).toHaveLength(3 * 8)
  expect(new Set(spec.tiers.map(tier => tier.baseHeight)).size).toBe(3)
})

it.each([
  [1, 24, 21_000, 2],
  [2, 30, 24_000, 5],
  [3, 34, 25_000, 6],
])('%i층의 경사와 구역 배치가 맞고 좌석 수 오차가 3% 이내다', (level, angle, capacity, corners) => {
  const tiers = spec.tiers.slice((level - 1) * 8, level * 8)
  const breaks = planBreaks(tiers[0].plan)
  const bounds = [breaks[7] - 1, ...breaks]
  tiers.forEach((tier, i) => {
    expect(tier.arc).toEqual({ from: bounds[i], to: bounds[i + 1] })
    expect(tier.sections).toHaveLength([7, corners, 5, corners][i % 4])
    expect(tier.sections.every(name => !name.includes('-'))).toBe(true)
    expect(Math.atan(tier.rise / tier.rowDepth) * 180 / Math.PI).toBeCloseTo(angle)
    expect(tier.underside).toBe(level === 1 ? 'ground' : 'slab')
  })
  const count = generateSeats({ ...spec, tiers }).length
  expect(Math.abs(count - capacity) / capacity).toBeLessThanOrEqual(0.03)
})

it('양 골대 뒤 중앙에 21.6 × 9.2m 영상판을 높이 42.5m에 둔다', () => {
  expect(spec.obstacles).toHaveLength(2)
  expect(spec.obstacles.map(board => Math.sign(board.center[0])).sort()).toEqual([-1, 1])
  for (const { kind, center, size } of spec.obstacles) {
    expect(kind).toBe('scoreboard')
    expect(Math.abs(center[0])).toBeGreaterThan(52.5)
    expect(center.slice(1)).toEqual([42.5, 0])
    expect(size.slice(1)).toEqual([9.2, 21.6])
  }
})
