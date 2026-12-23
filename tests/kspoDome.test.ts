import { expect, it } from 'vitest'
import { kspoDome as spec } from '../src/data/kspoDome'
import { generateSeats } from '../src/domain/generateSeats'
import { stadiumExtent } from '../src/domain/plan'
import { describeVenue } from './describeVenue'

describeVenue(spec, { capacity: 13_949, tolerance: 0.01 }) // Confirmed, numbered blocks on floors 2 and 3

it('has the published number of blocks and seats on each floor', () => {
  expect(spec.tiers.map(({ sections }) => sections.length)).toEqual([22, 30])
  const seats = generateSeats(spec)
  const lower = seats.filter(({ section }) => section.startsWith('L')).length
  expect(Math.abs(lower - 6472) / 6472).toBeLessThan(0.02)
  expect(Math.abs(seats.length - lower - 7477) / 7477).toBeLessThan(0.02)
})

it('fits inside the 59.9 m radius of the dome, with the lights above every seat', () => {
  const { radius, height } = stadiumExtent(spec)
  expect(radius).toBeLessThan(59.9)
  expect(height).toBeLessThan(spec.lighting.indoor!.grid.height)
})
