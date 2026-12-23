import { expect, it } from 'vitest'
import { tottenhamHotspur as spec } from '../src/data/tottenhamHotspur'
import { generateSeats } from '../src/domain/generateSeats'
import type { TierSpec } from '../src/domain/types'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 62_850, tolerance: 0.02 }) // Confirmed

const tier = (id: string) => spec.tiers.find((entry) => entry.id === id)!
const lastFloor = ({ baseHeight, rows, rise }: TierSpec) => baseHeight + (rows - 1) * rise

it('the front rows keep the confirmed distances to the pitch', () => {
  const seats = generateSeats(spec)
  const front = (section: string) => seats.find((seat) => seat.section === section && seat.row === 1)!
  // The eye is half a row, 0.4 m, behind the front edge.
  expect(front('1E5').position[2] - 34).toBeCloseTo(7.97 + 0.4)
  expect(-front('1W5').position[2] - 34).toBeCloseTo(7.97 + 0.4)
  expect(front('1N3').position[0] - 52.5).toBeCloseTo(7.97 + 0.4)
  expect(-front('1S4').position[0] - 52.5).toBeCloseTo(4.985 + 0.4)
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
