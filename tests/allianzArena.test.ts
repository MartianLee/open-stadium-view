import { expect, it } from 'vitest'
import { allianzArena as spec } from '../src/data/allianzArena'
import { generateSeats } from '../src/domain/generateSeats'
import { planBreaks } from '../src/domain/plan'
import { describeVenue } from './describeVenue'

// Confirmed. The 75,024 for league matches includes standing places, so use the all-seated figure.
describeVenue(spec, { capacity: 70_000, tolerance: 0.03 })

it('the pitch is 105 × 68 m and the lower stand starts 7.5 m from both pairs of lines', () => {
  expect(spec.field).toEqual({ length: 105, width: 68 })
  expect(spec.goalLabels).toEqual({ plusX: 'North goal', minusX: 'South goal' })
  for (const { plan, rowDepth } of spec.tiers.slice(0, 8)) {
    if (plan.kind !== 'roundedRect') throw new Error('Expected a rounded rectangle plan')
    expect(plan.halfX - rowDepth / 2).toBeCloseTo(60)
    expect(plan.halfZ - rowDepth / 2).toBeCloseTo(41.5)
    expect(plan.cornerRadius - rowDepth / 2).toBeCloseTo(7.5)
  }
})

it('the stands have three levels, each split into straights and corners', () => {
  expect(spec.tiers).toHaveLength(3 * 8)
  expect(new Set(spec.tiers.map(tier => tier.baseHeight)).size).toBe(3)
})

it.each([
  [1, 24, 21_000, 2],
  [2, 30, 24_000, 5],
  [3, 34, 25_000, 6],
])('level %i has the right angle and section layout, with a seat count within 3%', (level, angle, capacity, corners) => {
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

it('a 21.6 × 9.2 m video board hangs at 42.5 m behind the middle of each goal', () => {
  expect(spec.obstacles).toHaveLength(2)
  expect(spec.obstacles.map(board => Math.sign(board.center[0])).sort()).toEqual([-1, 1])
  for (const { kind, center, size } of spec.obstacles) {
    expect(kind).toBe('scoreboard')
    expect(Math.abs(center[0])).toBeGreaterThan(52.5)
    expect(center.slice(1)).toEqual([42.5, 0])
    expect(size.slice(1)).toEqual([9.2, 21.6])
  }
})
