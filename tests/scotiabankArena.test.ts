import { expect, it } from 'vitest'
import { scotiabankArena as spec } from '../src/data/scotiabankArena'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 18_819, tolerance: 0.02 }) // Confirmed, ice hockey

it('the rink is 200 × 85 ft', () => {
  expect(spec.field.length / 0.3048).toBeCloseTo(200)
  expect(spec.field.width / 0.3048).toBeCloseTo(85)
})

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(140.5)
  expect(width).toBeLessThan(140.5)
})
