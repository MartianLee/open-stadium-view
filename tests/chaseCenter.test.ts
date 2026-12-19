import { expect, it } from 'vitest'
import { chaseCenter as spec } from '../src/data/chaseCenter'
import { generateSeats } from '../src/domain/generateSeats'
import { getTargets } from '../src/domain/targets'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 18_064, tolerance: 0.03 })

it('농구 코트 규격과 남북 림 중심을 반영한다', () => {
  expect(spec.id).toBe('chase-center')
  expect(spec.sport).toBe('basketball')
  expect(spec.field).toEqual({ length: 28.651, width: 15.24 })
  const [, north, south] = getTargets(spec)
  expect(north.label).toBe('북쪽 골대')
  expect(south.label).toBe('남쪽 골대')
  expect(north.position).toEqual([expect.closeTo(12.725, 3), 3.048, 0])
  expect(south.position).toEqual([expect.closeTo(-12.725, 3), 3.048, 0])
})

it('여섯 층 중 스위트 44실과 시어터 박스 60실만 하단 위에 띄운다', () => {
  expect(spec.tiers.map(t => t.id)).toEqual(['F', 'L1', 'L2', 'S', 'B', 'U'])
  for (const tier of spec.tiers) {
    expect(tier.plan.kind).toBe('roundedRect')
    expect(tier.sections.every(name => !name.includes('-'))).toBe(true)
    const elevated = tier.id === 'S' || tier.id === 'B'
    expect(tier.underside).toBe(elevated ? 'slab' : 'ground')
    expect(tier.seating.kind).toBe(elevated ? 'fixed' : 'pitch')
  }
  const [, , , suites, boxes] = spec.tiers
  expect(suites.sections).toHaveLength(44)
  expect(suites).toMatchObject({ rows: 2, seating: { seatsPerRow: 8 } })
  expect(boxes.sections).toHaveLength(60)
  expect(boxes).toMatchObject({ rows: 1, seating: { seatsPerRow: 4 } })
})

it('상단 좌석 수가 약 5,000석의 3% 이내다', () => {
  const upper = spec.tiers.find(t => t.id === 'U')!
  const count = generateSeats({ ...spec, tiers: [upper] }).length
  expect(Math.abs(count - 5_000) / 5_000).toBeLessThanOrEqual(0.03)
})

it('중앙 전광판 본체와 상부 링만 장애물로 둔다', () => {
  expect(spec.obstacles).toEqual([
    { id: 'SB-body', kind: 'scoreboard', center: [0, 17.97, 0], size: [20.3, 11.93, 11.1] },
    { id: 'SB-halo', kind: 'scoreboard', center: [0, 25.23, 0], size: [25.22, 2.6, 16.05] },
  ])
})
