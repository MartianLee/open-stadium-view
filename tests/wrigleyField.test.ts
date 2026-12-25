import { expect, it } from 'vitest'
import { wrigleyField as spec } from '../src/data/wrigleyField'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 41_649, tolerance: 0.02 }) // Confirmed

const FOOT = 0.3048
const { homeX, fenceHeight, backstop } = spec.diamond!
const [radiusX, radiusZ] = [spec.field.length / 2, spec.field.width / 2]

it('center field is 400 ft away, and the poles as far as the average of 355 and 353 ft', () => {
  expect(radiusX - homeX).toBeCloseTo(400 * FOOT, 1)
  const pole = 354 * FOOT * Math.SQRT1_2
  expect(Math.hypot((homeX + pole) / radiusX, pole / radiusZ)).toBeCloseTo(1)
})

it('the wall is 11 ft 6 in high and the backstop 55 ft away', () => {
  expect(fenceHeight / FOOT).toBeCloseTo(11.5)
  expect(backstop! / FOOT).toBeCloseTo(55)
})

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(226)
  expect(width).toBeLessThan(225)
})

it('center field points about 41° east of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.364, 2)
})
