import { expect, it } from 'vitest'
import { madisonSquareGarden as spec } from '../src/data/madisonSquareGarden'
import { generateSeats } from '../src/domain/generateSeats'
import { getScreens } from '../src/domain/scoreboard'
import { getTargets } from '../src/domain/targets'
import { createObstacleMeshes } from '../src/scene/obstacles'
import { checkVisibility } from '../src/scene/visibility'
import { describeVenue } from './describeVenue'
import { seatOutline } from './seatOutline'

describeVenue(spec, { capacity: 19_812, tolerance: 0.02 }) // Confirmed, basketball

const FOOT = 0.3048

it('the stands fit inside the outline on the map', () => {
  const { length, width, top } = seatOutline(spec)
  expect(length).toBeLessThan(144.4)
  expect(width).toBeLessThan(128.1)
  expect(top).toBeLessThan(spec.lighting.indoor!.grid.height)
})

it('has a scoreboard with four screens of 28 × 15.7 ft', () => {
  const screens = getScreens(spec)
  expect(screens).toHaveLength(4)
  for (const { width, height } of screens) {
    expect(width / FOOT).toBeCloseTo(28)
    expect(height / FOOT).toBeCloseTo(15.7)
  }
})

it('the scoreboard hides no checked point from any seat', () => {
  const meshes = createObstacleMeshes(spec.obstacles)
  const targets = getTargets(spec)
  const blocked = generateSeats(spec).filter((seat) =>
    checkVisibility(seat.position, targets, meshes).some(({ obstacleId }) => obstacleId !== null),
  )
  expect(blocked.map(({ id }) => id)).toEqual([])
})
