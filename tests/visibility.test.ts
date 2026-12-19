import { describe, expect, it } from 'vitest'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'
import { getTargets } from '../src/domain/targets'
import type { Obstacle, Vec3 } from '../src/domain/types'
import { createStadium } from '../src/scene/createStadium'
import { createObstacleMeshes } from '../src/scene/obstacles'
import { checkVisibility, findBlocker } from '../src/scene/visibility'

describe('findBlocker', () => {
  const box = (id: string, z: number): Obstacle => ({
    id,
    kind: 'pillar',
    center: [0, 0, z],
    size: [1, 1, 1],
  })
  const eye: Vec3 = [0, 0, 10]
  const target: Vec3 = [0, 0, 0]

  it('앞쪽의 두 박스 중 가까운 것만 돌려준다', () => {
    const meshes = createObstacleMeshes([box('far', 3), box('near', 6)])
    expect(findBlocker(eye, target, meshes)).toBe('near')
  })

  it('타겟 뒤에만 박스가 있으면 null이다', () => {
    expect(findBlocker(eye, target, createObstacleMeshes([box('behind', -3)]))).toBeNull()
  })
})

describe('checkVisibility (oval)', () => {
  const seats = generateSeats(oval)
  const { obstacleMeshes } = createStadium(oval, seats)
  const targets = getTargets(oval)
  const check = (position: Vec3) => checkVisibility(position, targets, obstacleMeshes)

  it.each([
    ['oval-A-1-6', 'R1'],
    ['oval-A-8-6', 'P1'],
    ['oval-E-1-6', null],
  ])('%s의 중앙 첫 교차는 %s이고 양 골대는 열려 있다', (id, center) => {
    const seat = seats.find((candidate) => candidate.id === id)!
    expect(check(seat.position)).toEqual([
      { targetId: 'center', obstacleId: center },
      { targetId: 'goal-east', obstacleId: null },
      { targetId: 'goal-west', obstacleId: null },
    ])
  })

  it('한 곳이라도 가리는 좌석은 22석이다', () => {
    const blocked = seats.filter((seat) =>
      check(seat.position).some(({ obstacleId }) => obstacleId !== null),
    )
    expect(blocked).toHaveLength(22)
  })

  it.each([
    ['oval-A-2-4', 'P1', null],
    ['oval-A-2-8', null, 'P1'],
  ])('%s는 한쪽 골대만 가린다', (id, east, west) => {
    const seat = seats.find((candidate) => candidate.id === id)!
    expect(check(seat.position).map(({ obstacleId }) => obstacleId)).toEqual([null, east, west])
  })
})
