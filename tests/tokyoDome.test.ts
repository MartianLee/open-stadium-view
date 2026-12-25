import { expect, it } from 'vitest'
import { tokyoDome as spec } from '../src/data/tokyoDome'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 43_500, tolerance: 0.02 }) // Confirmed, baseball

const { homeX, fenceHeight } = spec.diamond!
const [radiusX, radiusZ] = [spec.field.length / 2, spec.field.width / 2]

it('center field is 122 m and the poles 100 m away, behind a fence of 4 m', () => {
  expect(radiusX - homeX).toBeCloseTo(122, 1)
  const pole = 100 * Math.SQRT1_2
  expect(Math.hypot((homeX + pole) / radiusX, pole / radiusZ)).toBeCloseTo(1)
  expect(fenceHeight).toBe(4)
})

it('the stands and the lights stay below the roof, and the stands inside the building on the map', () => {
  const { length, width, top } = seatOutline(spec)
  expect(length).toBeLessThan(213.5)
  expect(width).toBeLessThan(212.5)
  expect(top).toBeLessThan(spec.lighting.indoor!.grid.height)
  expect(spec.lighting.indoor!.grid.height).toBeLessThan(61.69)
})
