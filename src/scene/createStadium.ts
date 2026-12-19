import {
  BoxGeometry,
  CircleGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PlaneGeometry,
  RingGeometry,
} from 'three'
import { GOAL_HEIGHT } from '../domain/targets'
import type { Seat, StadiumSpec } from '../domain/types'
import { createObstacleMeshes } from './obstacles'
import { createSeatMesh } from './seats'
import { createStands } from './stands'

const LINE_WIDTH = 0.2
const CENTER_CIRCLE_RADIUS = 9.15
const GOAL = { width: 7.32, height: GOAL_HEIGHT, post: 0.12 }

export function createStadium(spec: StadiumSpec, seats: Seat[]) {
  const group = new Group()
  group.add(createGround(spec), createPitch(spec))
  const goals = [
    createGoal('goal-east', spec.field.length / 2),
    createGoal('goal-west', -spec.field.length / 2),
  ]

  const { mesh: seatMesh, seatIds } = createSeatMesh(spec, seats)
  const standMesh = createStands(spec)
  const obstacleMeshes = createObstacleMeshes(spec.obstacles)
  // 화면에서 좌석을 가릴 수 있는 물체다. 시야 판정에는 obstacleMeshes만 쓴다.
  const pickOccluders = [standMesh, ...obstacleMeshes, ...goals]
  group.add(seatMesh, ...pickOccluders)

  return { group, seatMesh, seatIds, standMesh, obstacleMeshes, pickOccluders }
}

function createGround({ stands }: StadiumSpec) {
  const ground = new Mesh(
    new CircleGeometry(1, 96),
    new MeshLambertMaterial({ color: 0x59616b }),
  )
  ground.name = 'ground'
  ground.rotation.x = -Math.PI / 2
  const margin = stands.rows * stands.rowDepth + 6
  ground.scale.set(stands.radiusX + margin, stands.radiusZ + margin, 1)
  ground.position.y = -0.1
  return ground
}

function createPitch({ field }: StadiumSpec) {
  const pitch = new Group()
  pitch.name = 'pitch'
  pitch.rotation.x = -Math.PI / 2

  const grass = new Mesh(
    new PlaneGeometry(field.length, field.width),
    new MeshLambertMaterial({ color: 0x2f8f46 }),
  )

  // 선은 잔디와 같은 높이에 두고 깊이 값만 앞으로 당겨 깜빡임을 막는다.
  const lineMaterial = new MeshBasicMaterial({
    color: 0xffffff,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -8,
  })
  const addLine = (width: number, height: number, x: number, y: number) => {
    const line = new Mesh(new PlaneGeometry(width, height), lineMaterial)
    line.position.set(x, y, 0)
    pitch.add(line)
  }
  const edgeX = (field.length - LINE_WIDTH) / 2
  const edgeY = (field.width - LINE_WIDTH) / 2
  addLine(field.length, LINE_WIDTH, 0, edgeY)
  addLine(field.length, LINE_WIDTH, 0, -edgeY)
  addLine(LINE_WIDTH, field.width, edgeX, 0)
  addLine(LINE_WIDTH, field.width, -edgeX, 0)
  addLine(LINE_WIDTH, field.width, 0, 0)

  const centerCircle = new Mesh(
    new RingGeometry(CENTER_CIRCLE_RADIUS - LINE_WIDTH, CENTER_CIRCLE_RADIUS, 64),
    lineMaterial,
  )
  centerCircle.name = 'center-circle'

  pitch.add(grass, centerCircle)
  return pitch
}

function createGoal(name: string, x: number) {
  const goal = new Group()
  goal.name = name
  goal.position.x = x

  const material = new MeshLambertMaterial({ color: 0xffffff })
  const post = new BoxGeometry(GOAL.post, GOAL.height, GOAL.post)
  for (const side of [-1, 1]) {
    const mesh = new Mesh(post, material)
    mesh.position.set(0, GOAL.height / 2, (side * (GOAL.width + GOAL.post)) / 2)
    goal.add(mesh)
  }
  const bar = new Mesh(
    new BoxGeometry(GOAL.post, GOAL.post, GOAL.width + GOAL.post * 2),
    material,
  )
  bar.position.y = GOAL.height + GOAL.post / 2
  goal.add(bar)
  return goal
}
