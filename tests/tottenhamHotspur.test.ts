import { expect, it } from 'vitest'
import { tottenhamHotspur as spec } from '../src/data/tottenhamHotspur'
import { sampleField } from '../src/domain/field'
import { generateSeats } from '../src/domain/generateSeats'
import { getTargets } from '../src/domain/targets'
import type { TierSpec, Vec3 } from '../src/domain/types'
import { hiddenByStands } from '../src/scene/standSight'
import { createStand } from '../src/scene/stands'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 62_850, tolerance: 0.02 }) // Confirmed

const tier = (id: string) => spec.tiers.find((entry) => entry.id === id)!
const lastFloor = ({ baseHeight, rows, rise }: TierSpec) => baseHeight + (rows - 1) * rise

it('the front rows keep the confirmed distances to the pitch', () => {
  const seats = generateSeats(spec)
  const front = (section: string) => seats.find((seat) => seat.section === section && seat.row === 1)!
  // The eye is half a row behind the front edge: 0.4 m, or 0.375 m in the south.
  expect(front('1E5').position[2] - 34).toBeCloseTo(7.97 + 0.4)
  expect(-front('1W5').position[2] - 34).toBeCloseTo(7.97 + 0.4)
  expect(front('1N3').position[0] - 52.5).toBeCloseTo(7.97 + 0.4)
  expect(-front('1S4').position[0] - 52.5).toBeCloseTo(4.985 + 0.375)
})

it('the south stand is one level of about 17,500 seats at 34°', () => {
  const south = spec.tiers.filter(({ id }) => ['SW', 'S', 'SE'].includes(id.slice(1)))
  expect(south.map(({ id }) => id)).toEqual(['1SW', '1S', '1SE'])
  for (const { rise, rowDepth } of south) {
    expect((Math.atan(rise / rowDepth) * 180) / Math.PI).toBeCloseTo(34)
  }
  const count = generateSeats({ ...spec, tiers: south }).length
  expect(Math.abs(count - 17_500) / 17_500).toBeLessThanOrEqual(0.02)
})

it.each([
  ['4N', 35.5],
  ['4E', 33.8],
  ['4W', 33.2],
  ['1S', 34.1],
])('the last row of %s is within 1 m of the confirmed height of the stand', (id, height) => {
  expect(Math.abs(lastFloor(tier(id)) - height)).toBeLessThanOrEqual(1)
})

it('the north has three levels and the long sides have four', () => {
  const levels = (side: string) => spec.tiers.filter(({ id }) => id.slice(1) === side).length
  expect([levels('N'), levels('E'), levels('W')]).toEqual([3, 4, 4])
})

it('no stand hides a target or more than 3% of the pitch from the last row of a level or the ends of the south stand', () => {
  const stands = spec.tiers.map((entry) => createStand(entry, spec.tiers))
  const targets = getTargets(spec).map(({ position }) => position)
  const points = [
    ...targets,
    ...sampleField(spec, 100).map(([x, z]): Vec3 => [x, 0, z]),
  ]
  const seats = generateSeats(spec)
  // Upper levels cut off the view of the last rows first. Side stands cut off the outer ends of the south stand.
  const checked = spec.tiers.flatMap(({ id, rows, sections }) => {
    const own = seats.filter(({ section }) => sections.includes(section))
    return Array.from({ length: rows }, (_, index) => index + 1).flatMap((number) => {
      const row = own.filter((seat) => seat.row === number)
      if (number === rows) return [row[0], row[Math.floor(row.length / 2)], row[row.length - 1]]
      if (id === '1SW' && number % 4 === 0) return [row[0]]
      if (id === '1SE' && number % 4 === 0) return [row[row.length - 1]]
      return []
    })
  })
  const hidden = checked.flatMap(({ id, position }) => {
    const result = hiddenByStands(position, points, stands)
    const share = result.slice(targets.length).filter(Boolean).length
    return result.slice(0, targets.length).some(Boolean) || share > 3 ? [`${id}: ${share}%`] : []
  })
  expect(hidden).toEqual([])
})

it('the ends of the south stand slope back above the walkway, which is level with the second level beside it', () => {
  const [west, east] = [tier('1SW'), tier('1SE')]
  expect([west.trim?.end, east.trim?.end]).toEqual(['from', 'to'])
  for (const { trim, baseHeight, rise } of [west, east]) {
    expect(Math.abs(baseHeight + (trim!.row - 1) * rise - tier('2E').baseHeight)).toBeLessThan(rise)
  }
})
