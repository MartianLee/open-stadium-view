import { type Mesh, PerspectiveCamera, Scene, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { chaseCenter } from '../src/data/chaseCenter'
import { oval } from '../src/data/oval'
import { TIMES, WEATHERS } from '../src/domain/environment'
import { generateSeats } from '../src/domain/generateSeats'
import { getTargets } from '../src/domain/targets'
import type { Obstacle, Vec3 } from '../src/domain/types'
import { createStadium } from '../src/scene/createStadium'
import { createEnvironment } from '../src/scene/environment'
import { createObstacleMeshes } from '../src/scene/obstacles'
import { pickSeat } from '../src/scene/pickSeat'
import { createPlayerFigures } from '../src/scene/players'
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

it('선수가 시선 위에 서 있어도 세 타겟의 판정은 같다', () => {
  const seats = generateSeats(oval)
  const eye = seats.find(({ id }) => id === 'oval-E-1-6')!.position
  const targets = getTargets(oval)
  const { group, obstacleMeshes } = createStadium(oval, seats, 1)
  // 눈에서 중앙으로 가는 선분 위, 중앙 바로 앞에 선수를 세운다.
  const players = group.getObjectByName('players')!
  const blocking = createPlayerFigures([
    { team: 0, position: [eye[0] * 0.02, 0, eye[2] * 0.02], yaw: 0 },
  ])
  players.add(blocking)
  const parts = blocking.children as Mesh[]
  expect(findBlocker(eye, targets[0].position, parts)).not.toBeNull()
  expect(checkVisibility(eye, targets, obstacleMeshes).map((line) => line.obstacleId)).toEqual([
    null,
    null,
    null,
  ])
})

it('시간과 날씨를 바꿔도 세 타겟의 판정과 좌석 선택이 같다', () => {
  const seats = generateSeats(oval)
  const stadium = createStadium(oval, seats)
  const scene = new Scene().add(stadium.group)
  const environment = createEnvironment(scene, oval)
  environment.setSeatView(true)
  scene.updateMatrixWorld(true)

  const camera = new PerspectiveCamera(45, 4 / 3, 0.1, 1000)
  camera.position.set(0, 60, 0)
  camera.lookAt(0, 2, 54)
  camera.updateMatrixWorld(true)
  const rect = { left: 0, top: 0, width: 800, height: 600 }
  const samples = ['oval-A-1-6', 'oval-A-8-6', 'oval-E-1-6'].map(
    (id) => seats.find((seat) => seat.id === id)!,
  )
  const [x, y, z] = seats.find((seat) => seat.id === 'oval-A-1-1')!.position
  const ndc = new Vector3(x, y - 0.8, z).project(camera)
  const pointer = { clientX: (ndc.x + 1) * 400, clientY: (1 - ndc.y) * 300 }
  const { seatMesh, seatIds, pickOccluders, obstacleMeshes } = stadium
  const observe = () =>
    JSON.stringify([
      samples.map(({ position }) => checkVisibility(position, getTargets(oval), obstacleMeshes)),
      pickSeat(pointer, rect, camera, seatMesh, seatIds, pickOccluders),
    ])

  const before = observe()
  expect(before).toContain('oval-A-1-1')
  for (const { id: time } of TIMES) {
    for (const { id: weather } of WEATHERS) {
      environment.set({ time, weather })
      expect(observe()).toBe(before)
    }
  }
})

it('전광판은 시야만 막고, 비쳐 보이는 조감에서 뒤 좌석을 고르는 것은 막지 않는다', () => {
  const stadium = createStadium(chaseCenter, generateSeats(chaseCenter), 1)
  const { standMeshes, obstacleMeshes, pickOccluders } = stadium
  expect(obstacleMeshes.map(({ name }) => name)).toEqual(['SB-body', 'SB-halo'])
  expect(pickOccluders.slice(0, standMeshes.length)).toEqual(standMeshes)
  expect(pickOccluders.slice(standMeshes.length).map(({ name }) => name)).toEqual([
    'goal-east',
    'goal-west',
  ])
  for (const mesh of obstacleMeshes) expect(mesh.parent).toBe(stadium.group)
})
