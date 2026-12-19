import {
  BoxGeometry,
  type BufferGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PlaneGeometry,
  RingGeometry,
  TorusGeometry,
} from 'three'
import { GOAL_HEIGHT, HOOP } from '../domain/targets'
import type { StadiumSpec } from '../domain/types'

/** Creates the surface and goals for the sport. Goals are returned separately because they can hide seats. */
export function createField(spec: StadiumSpec): { surface: Group; goals: Group[] } {
  const x = spec.field.length / 2
  return spec.sport === 'basketball'
    ? { surface: createCourt(spec), goals: [createHoop('goal-east', x, 1), createHoop('goal-west', x, -1)] }
    : { surface: createPitch(spec), goals: [createGoal('goal-east', x), createGoal('goal-west', -x)] }
}

function createSurface({ field }: StadiumSpec, color: number, lineWidth: number) {
  const surface = new Group()
  surface.name = 'pitch'
  surface.rotation.x = -Math.PI / 2
  surface.add(
    new Mesh(new PlaneGeometry(field.length, field.width), new MeshLambertMaterial({ color })),
  )

  // Lines sit at floor height; only their depth values are pulled forward to prevent flicker.
  const lineMaterial = new MeshBasicMaterial({
    color: 0xffffff,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -8,
  })
  const addShape = (geometry: BufferGeometry, x = 0, y = 0) => {
    const line = new Mesh(geometry, lineMaterial)
    line.position.set(x, y, 0)
    surface.add(line)
    return line
  }
  const addLine = (width: number, height: number, x: number, y: number) =>
    addShape(new PlaneGeometry(width, height), x, y)

  const edgeX = (field.length - lineWidth) / 2
  const edgeY = (field.width - lineWidth) / 2
  for (const side of [-1, 1]) {
    addLine(field.length, lineWidth, 0, side * edgeY)
    addLine(lineWidth, field.width, side * edgeX, 0)
  }
  addLine(lineWidth, field.width, 0, 0)

  const addCenterCircle = (radius: number) => {
    addShape(new RingGeometry(radius - lineWidth, radius, 64)).name = 'center-circle'
  }
  return { surface, addShape, addLine, addCenterCircle }
}

function createPitch(spec: StadiumSpec) {
  const { surface, addCenterCircle } = createSurface(spec, 0x2f8f46, 0.2)
  addCenterCircle(9.15)
  return surface
}

// Court line dimensions from the NBA rules.
const COURT = {
  centerCircle: 1.8288,
  keyLength: 5.7912,
  keyWidth: 4.8768,
  threePoint: 7.2390,
  threePointCorner: 6.7056,
}

function createCourt(spec: StadiumSpec) {
  const line = 0.05
  const { surface, addShape, addLine, addCenterCircle } = createSurface(spec, 0xc98f52, line)
  addCenterCircle(COURT.centerCircle)

  const hoopX = spec.field.length / 2 - HOOP.inset
  // Draw the three-point arc only up to where it meets the straight corner lines.
  const arcHalf = Math.asin(COURT.threePointCorner / COURT.threePoint)
  const cornerLength = HOOP.inset + COURT.threePoint * Math.cos(arcHalf)
  for (const side of [-1, 1]) {
    const baseline = (side * spec.field.length) / 2
    addLine(line, COURT.keyWidth, baseline - side * COURT.keyLength, 0)
    for (const edge of [-1, 1]) {
      addLine(
        COURT.keyLength,
        line,
        baseline - (side * COURT.keyLength) / 2,
        (edge * COURT.keyWidth) / 2,
      )
      addLine(
        cornerLength,
        line,
        baseline - (side * cornerLength) / 2,
        edge * COURT.threePointCorner,
      )
    }
    const start = side === 1 ? Math.PI - arcHalf : -arcHalf
    addShape(
      new RingGeometry(COURT.threePoint - line, COURT.threePoint, 48, 1, start, arcHalf * 2),
      side * hoopX,
    )
  }
  return surface
}

const GOAL = { width: 7.32, height: GOAL_HEIGHT, post: 0.12 }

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

// The backboard face is 4 ft inside the end line and measures 6 ft x 3.5 ft. Its bottom height and thickness are estimates.
const BACKBOARD = { inset: 1.2192, width: 1.8288, height: 1.0668, bottom: 2.9, depth: 0.05 }

function createHoop(name: string, halfLength: number, side: 1 | -1) {
  const hoop = new Group()
  hoop.name = name
  hoop.position.x = side * (halfLength - HOOP.inset)

  const rim = new Mesh(
    new TorusGeometry(0.2286, 0.012, 8, 32),
    new MeshLambertMaterial({ color: 0xe2571e }),
  )
  rim.rotation.x = Math.PI / 2
  rim.position.y = HOOP.height
  const board = new Mesh(
    new BoxGeometry(BACKBOARD.depth, BACKBOARD.height, BACKBOARD.width),
    new MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 }),
  )
  board.position.set(
    side * (HOOP.inset - BACKBOARD.inset + BACKBOARD.depth / 2),
    BACKBOARD.bottom + BACKBOARD.height / 2,
    0,
  )
  hoop.add(rim, board)
  return hoop
}
