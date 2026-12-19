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
  it('전광판 본체의 네 옆면 중앙에 0.05m 띄워 붙인다', () => {
    expect(screens).toEqual([
      { side: 'side', center: [0, 17.97, expect.closeTo(5.6)], normal: [0, 0, 1], width: 17.49, height: 10.59 },
      { side: 'side', center: [0, 17.97, expect.closeTo(-5.6)], normal: [0, 0, -1], width: 17.49, height: 10.59 },
      { side: 'end', center: [expect.closeTo(10.2), 17.97, 0], normal: [1, 0, 0], width: 8.34, height: 10.59 },
      { side: 'end', center: [expect.closeTo(-10.2), 17.97, 0], normal: [-1, 0, 0], width: 8.34, height: 10.59 },
    ])
  })

  it('화면이 없는 경기장은 빈 목록이다', () => {
    expect(getScreens(oval)).toEqual([])
  })
})

describe('facingScreen', () => {
  it.each<[string, Vec3, Vec3]>([
    ['+Z 옆줄', [0, 1.2, 9.6], [0, 0, 1]],
    ['-Z 옆줄', [5, 26, -50], [0, 0, -1]],
    ['+X 끝줄', [17.2, 1.2, 0], [1, 0, 0]],
    ['-X 끝줄', [-58, 26, 4], [-1, 0, 0]],
  ])('%s 좌석은 마주 보는 면을 고른다', (_, eye, normal) => {
    expect(facingScreen(screens, eye).normal).toEqual(normal)
  })
})

describe('measurePlayer', () => {
  // 화면 중심과 같은 높이에서 44.4m 떨어져 정면으로 본다.
  const eye: Vec3 = [0, 17.97, 50]
  const [screen] = screens

  it('전신은 화면 높이의 80%를 채운다', () => {
    const { height, angle, courtAngle } = measurePlayer(screen, 'full', eye)
    expect(height).toBeCloseTo(8.472)
    expect(angle).toBeCloseTo(degrees(2 * Math.atan(4.236 / 44.4)))
    expect(courtAngle).toBeCloseTo(degrees(Math.atan(17.97 / 50) - Math.atan(16.17 / 50)))
  })

  it('근접은 상반신이 화면 아래 끝부터 90%를 채우고 코트의 상반신과 비교한다', () => {
    const { height, angle, courtAngle } = measurePlayer(screen, 'closeUp', eye)
    expect(height).toBeCloseTo(9.531)
    expect(angle).toBeCloseTo(degrees(Math.atan(5.295 / 44.4) + Math.atan(4.236 / 44.4)))
    expect(courtAngle).toBeCloseTo(degrees(Math.atan(17.17 / 50) - Math.atan(16.17 / 50)))
  })

  it('바로 아래에서 올려다보면 같은 거리의 정면보다 작게 보인다', () => {
    const below: Vec3 = [0, 1.2, 9.6]
    const distance = Math.hypot(17.97 - 1.2, 9.6 - 5.6)
    const { angle } = measurePlayer(screen, 'full', below)
    // 발 높이 13.734m, 정수리 22.206m를 수평 거리 4m에서 본 각의 차이다.
    expect(angle).toBeCloseTo(degrees(Math.atan(21.006 / 4) - Math.atan(12.534 / 4)))
    expect(angle).toBeLessThan(measurePlayer(screen, 'full', [0, 17.97, 5.6 + distance]).angle / 3)
  })
})

describe('viewScreen', () => {
  it('기준 면의 두 구도 크기를 함께 돌려준다', () => {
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

  it('화면이 없는 경기장은 null이다', () => {
    expect(viewScreen(oval, [0, 2.2, 54])).toBeNull()
  })
})

it('모든 층의 첫 열과 끝 열에서 화면 속 선수가 전광판에 가리지 않는다', () => {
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
