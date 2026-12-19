import { expect, it } from 'vitest'
import { chaseCenter as spec } from '../src/data/chaseCenter'
import { generateSeats } from '../src/domain/generateSeats'
import { getTargets } from '../src/domain/targets'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 18_064, tolerance: 0.03 })

it('uses the basketball court size and the north and south rim centers', () => {
  expect(spec.id).toBe('chase-center')
  expect(spec.sport).toBe('basketball')
  expect(spec.field).toEqual({ length: 28.651, width: 15.24 })
  const [, north, south] = getTargets(spec)
  expect(north.label).toBe('North goal')
  expect(south.label).toBe('South goal')
  expect(north.position).toEqual([expect.closeTo(12.725, 3), 3.048, 0])
  expect(south.position).toEqual([expect.closeTo(-12.725, 3), 3.048, 0])
})

it('of the six levels, only the 44 suites and 60 theater boxes float above the lower bowl', () => {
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

it('the upper level has within 3% of about 5,000 seats', () => {
  const upper = spec.tiers.find(t => t.id === 'U')!
  const count = generateSeats({ ...spec, tiers: [upper] }).length
  expect(Math.abs(count - 5_000) / 5_000).toBeLessThanOrEqual(0.03)
})

it('only the center scoreboard body and its upper ring are obstacles', () => {
  expect(spec.obstacles).toEqual([
    { id: 'SB-body', kind: 'scoreboard', center: [0, 17.97, 0], size: [20.3, 11.93, 11.1] },
    { id: 'SB-halo', kind: 'scoreboard', center: [0, 25.23, 0], size: [25.22, 2.6, 16.05] },
  ])
})
