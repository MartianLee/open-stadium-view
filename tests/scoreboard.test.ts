import { describe, expect, it } from 'vitest'
import { chaseCenter } from '../src/data/chaseCenter'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'
import {
  facingScreen,
  getScreens,
  measurePlayer,
  playerOnScreen,
  viewScreen,
} from '../src/domain/scoreboard'
import type { Vec3 } from '../src/domain/types'
import { createObstacleMeshes } from '../src/scene/obstacles'
import { findBlocker } from '../src/scene/visibility'

const screens = getScreens(chaseCenter)
const degrees = (radians: number) => (radians * 180) / Math.PI

describe('getScreens', () => {
  it('screens are centered on the four sides of the scoreboard body, 0.05 m off the surface', () => {
    expect(screens).toEqual([
      { side: 'side', center: [0, 17.97, expect.closeTo(5.6)], normal: [0, 0, 1], width: 17.49, height: 10.59 },
      { side: 'side', center: [0, 17.97, expect.closeTo(-5.6)], normal: [0, 0, -1], width: 17.49, height: 10.59 },
      { side: 'end', center: [expect.closeTo(10.2), 17.97, 0], normal: [1, 0, 0], width: 8.34, height: 10.59 },
      { side: 'end', center: [expect.closeTo(-10.2), 17.97, 0], normal: [-1, 0, 0], width: 8.34, height: 10.59 },
    ])
  })

  it('a venue without screens gets an empty list', () => {
    expect(getScreens(oval)).toEqual([])
  })
})

describe('facingScreen', () => {
  it.each<[string, Vec3, Vec3]>([
    ['+Z sideline', [0, 1.2, 9.6], [0, 0, 1]],
    ['-Z sideline', [5, 26, -50], [0, 0, -1]],
    ['+X end line', [17.2, 1.2, 0], [1, 0, 0]],
    ['-X end line', [-58, 26, 4], [-1, 0, 0]],
  ])('a seat on the %s uses the face opposite it', (_, eye, normal) => {
    expect(facingScreen(screens, eye).normal).toEqual(normal)
  })
})

describe('measurePlayer', () => {
  // Straight on from 44.4 m away, level with the screen center.
  const eye: Vec3 = [0, 17.97, 50]
  const [screen] = screens

  it('a full body fills 80% of the screen height', () => {
    const { height, angle, courtAngle } = measurePlayer(screen, 'full', eye)
    expect(height).toBeCloseTo(8.472)
    expect(angle).toBeCloseTo(degrees(2 * Math.atan(4.236 / 44.4)))
    expect(courtAngle).toBeCloseTo(degrees(Math.atan(17.97 / 50) - Math.atan(16.17 / 50)))
  })

  it('a close-up fills 90% from the bottom edge with the upper body and is compared with the upper body on the court', () => {
    const { height, angle, courtAngle } = measurePlayer(screen, 'closeUp', eye)
    expect(height).toBeCloseTo(9.531)
    expect(angle).toBeCloseTo(degrees(Math.atan(5.295 / 44.4) + Math.atan(4.236 / 44.4)))
    expect(courtAngle).toBeCloseTo(degrees(Math.atan(17.17 / 50) - Math.atan(16.17 / 50)))
  })

  it('looking up from right below looks smaller than straight on at the same distance', () => {
    const below: Vec3 = [0, 1.2, 9.6]
    const distance = Math.hypot(17.97 - 1.2, 9.6 - 5.6)
    const { angle } = measurePlayer(screen, 'full', below)
    // Difference between the angles to the feet (13.734 m) and head (22.206 m) from 4 m away horizontally.
    expect(angle).toBeCloseTo(degrees(Math.atan(21.006 / 4) - Math.atan(12.534 / 4)))
    expect(angle).toBeLessThan(measurePlayer(screen, 'full', [0, 17.97, 5.6 + distance]).angle / 3)
  })
})

describe('viewScreen', () => {
  it('returns the sizes of both framings on the reference face', () => {
    const eye: Vec3 = [17.2, 1.2, 0]
    expect(viewScreen(chaseCenter, eye)).toEqual({
      side: 'end',
      center: screens[2].center,
      sizes: {
        full: measurePlayer(screens[2], 'full', eye),
        closeUp: measurePlayer(screens[2], 'closeUp', eye),
      },
    })
  })

  it('is null for a venue without screens', () => {
    expect(viewScreen(oval, [0, 2.2, 54])).toBeNull()
  })
})

it('from the first and last row of every level, the scoreboard does not hide the player on the screen', () => {
  const meshes = createObstacleMeshes(chaseCenter.obstacles)
  const lastRow = new Map(chaseCenter.tiers.flatMap((t) => t.sections.map((s) => [s, t.rows])))
  const blocked = generateSeats(chaseCenter)
    .filter(({ section, row }) => row === 1 || row === lastRow.get(section))
    .filter(({ position }) => {
      const screen = facingScreen(screens, position)
      return (['full', 'closeUp'] as const).some((framing) =>
        playerOnScreen(screen, framing).some((point) => findBlocker(position, point, meshes)),
      )
    })
  expect(blocked).toEqual([])
})
