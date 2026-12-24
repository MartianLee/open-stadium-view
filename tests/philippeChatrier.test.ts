import { expect, it } from 'vitest'
import { philippeChatrier as spec } from '../src/data/philippeChatrier'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 15_225, tolerance: 0.02 }) // Confirmed

it('the stands fit inside the outline on the map', () => {
  const { length, width, top } = seatOutline(spec)
  expect(length).toBeLessThan(109.7)
  expect(width).toBeLessThan(108.3)
  expect(top).toBeLessThan(26) // Height of the building
})

it('the court points 21° east of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.309, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North baseline', minusX: 'South baseline' })
})

it('the court is clay', () => {
  expect(spec.courtSurface).toBe('clay')
})
