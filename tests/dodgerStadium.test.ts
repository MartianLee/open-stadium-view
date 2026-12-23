import { expect, it } from 'vitest'
import { dodgerStadium as spec } from '../src/data/dodgerStadium'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 56_000, tolerance: 0.02 }) // Confirmed

const FOOT = 0.3048
const { homeX } = spec.diamond!

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(254.3)
  expect(width).toBeLessThan(253.9)
})

it('the fence is 330 ft away at the poles and 400 ft in center', () => {
  const radius = spec.field.length / 2
  const pole = 330 * FOOT * Math.SQRT1_2
  expect(radius - homeX).toBeCloseTo(400 * FOOT, 1)
  expect(Math.hypot(homeX + pole, pole)).toBeCloseTo(radius, 0)
})

it('the circle through the poles and center passes about 375 ft from home in the gaps', () => {
  const radius = spec.field.length / 2
  const angle = Math.PI / 8
  const gap = -homeX * Math.cos(angle) + Math.sqrt(radius ** 2 - (homeX * Math.sin(angle)) ** 2)
  expect(Math.abs(gap - 375 * FOOT)).toBeLessThan(2.5)
})

it('center field points about 26° east of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.322, 2)
})
