import { expect, it } from 'vitest'
import { roseBowl as spec } from '../src/data/roseBowl'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 81_258, tolerance: 0.02 }) // Confirmed

it('the stands fit inside the outline on the map', () => {
  const { length, width } = seatOutline(spec)
  expect(length).toBeLessThan(273.3)
  expect(width).toBeLessThan(241)
})

it('the bowl leaves the opening shown on the map, 140 × 99 m', () => {
  const { inner } = seatOutline(spec)
  expect(inner.x * 2).toBeGreaterThan(139)
  expect(inner.x * 2).toBeLessThan(143)
  expect(inner.z * 2).toBeGreaterThan(98)
  expect(inner.z * 2).toBeLessThan(102)
})

it('the field points 7° west of north', () => {
  expect(spec.northTurn).toBeCloseTo(0.23, 2)
  expect(spec.goalLabels).toEqual({ plusX: 'North goal', minusX: 'South goal' })
})
