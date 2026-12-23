import { expect, it } from 'vitest'
import { gocheok as spec } from '../src/data/gocheok'
import { fieldOutline, insideField } from '../src/domain/field'
import { generateSeats } from '../src/domain/generateSeats'
import { stadiumExtent } from '../src/domain/plan'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 16_601, tolerance: 0.02 }) // Confirmed, stadium operator

const { homeX } = spec.diamond!
const count = (ids: string[]) => generateSeats({ ...spec, tiers: spec.tiers.filter(({ id }) => ids.includes(id)) }).length

it('the fence is 122 m away in center and 99 m at the poles', () => {
  const radius = spec.field.length / 2
  const pole = 99 * Math.SQRT1_2
  expect(radius - homeX).toBeCloseTo(122, 1)
  expect(Math.hypot(homeX + pole, pole)).toBeCloseTo(radius, 0)
  expect(spec.diamond!.fenceHeight).toBe(4)
})

it('the first row behind home plate is about 14 m from the catcher', () => {
  const nearest = Math.min(...generateSeats(spec).map(({ position: [x, , z] }) => Math.hypot(x - homeX, z)))
  expect(nearest).toBeGreaterThan(14)
  expect(nearest).toBeLessThan(18)
})

it('the backstop cuts off the field behind home plate, in the outline as well', () => {
  expect(insideField(spec, homeX - 14.9, 0)).toBe(true)
  expect(insideField(spec, homeX - 15.1, 0)).toBe(false)
  for (const margin of [0, 4.5]) {
    for (const [x, z] of fieldOutline(spec, margin)) {
      expect(insideField(spec, x * 0.999, z * 0.999, margin), `${x}, ${z}`).toBe(true)
      expect(insideField(spec, x * 1.001, z * 1.001, margin), `${x}, ${z}`).toBe(false)
    }
  }
})

it('about 5,314 seats are in the outfield', () => {
  expect(Math.abs(count(['Outfield', 'Center']) - 5_314) / 5_314).toBeLessThan(0.05)
})

it('the stands stay below the roof, 67.59 m above the ground', () => {
  expect(stadiumExtent(spec).height).toBeLessThan(spec.lighting.indoor!.grid.height)
  expect(spec.lighting.indoor!.grid.height).toBeLessThan(67.59)
  expect(spec.lighting.horizontalLux).toBe(3000)
})
