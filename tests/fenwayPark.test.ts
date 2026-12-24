import { expect, it } from 'vitest'
import { fenwayPark as spec } from '../src/data/fenwayPark'
import { generateSeats } from '../src/domain/generateSeats'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 37_755, tolerance: 0.02 }) // Confirmed, night games

const seatsOf = (...ids: string[]) =>
  generateSeats({ ...spec, tiers: spec.tiers.filter(({ id }) => ids.includes(id)) }).length

const FOOT = 0.3048
const { homeX, leftWall } = spec.diamond!
const radius = spec.field.length / 2

it('has about as many seats in each part as the club gives', () => {
  expect(Math.abs(seatsOf('Box', 'Grandstand', 'RightCorner', 'LeftCorner') - 25340) / 25340).toBeLessThan(0.03)
  expect(Math.abs(seatsOf('Pavilion') - 5440) / 5440).toBeLessThan(0.05)
  expect(Math.abs(seatsOf('Bleachers') - 6474) / 6474).toBeLessThan(0.05)
  expect(Math.abs(seatsOf('Monster') - 269) / 269).toBeLessThan(0.05)
})

it('center field is 390 ft away, and the poles as far as the average of 310 and 302 ft', () => {
  expect(radius - homeX).toBeCloseTo(390 * FOOT, 1)
  const pole = 306 * FOOT * Math.SQRT1_2
  expect(Math.hypot(homeX + pole, pole)).toBeCloseTo(radius, 0)
})

it('the wall in left field is 37 ft 2 in high and 228 ft long, with seats on top', () => {
  expect(leftWall!.height / FOOT).toBeCloseTo(37.167)
  expect(leftWall!.length / FOOT).toBeCloseTo(228)
  const monster = spec.tiers.find(({ id }) => id === 'Monster')!
  expect(monster.baseHeight).toBeGreaterThanOrEqual(leftWall!.height)
})

it('center field points about 45° east of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.375, 2)
})
