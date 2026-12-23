import {
  BoxGeometry,
  type BufferGeometry,
  CircleGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  type Material,
  PlaneGeometry,
  RingGeometry,
  TorusGeometry,
} from 'three'
import { CROSSBAR_HEIGHT, GOAL_HEIGHT, HOOP, WICKET } from '../domain/targets'
import type { StadiumSpec } from '../domain/types'

/** Creates the surface and goals for the sport. Goals are returned separately because they can hide seats. */
export function createField(spec: StadiumSpec): { surface: Group; goals: Group[] } {
  const x = spec.field.length / 2
  switch (spec.sport) {
    case 'basketball':
      return { surface: createCourt(spec), goals: [createHoop('goal-east', x, 1), createHoop('goal-west', x, -1)] }
    case 'football':
      return { surface: createPitch(spec), goals: [createGoal('goal-east', x), createGoal('goal-west', -x)] }
    case 'tennis':
      return { surface: createTennisCourt(spec), goals: [createNet(spec)] }
    case 'americanFootball':
      return { surface: createGridiron(spec), goals: [createUprights('goal-east', x, 1), createUprights('goal-west', x, -1)] }
    case 'cricket':
      return { surface: createCricketField(spec), goals: [createWicket('goal-east', 1), createWicket('goal-west', -1)] }
  }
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
  const addShape = (geometry: BufferGeometry, x = 0, y = 0, material: Material = lineMaterial) => {
    const line = new Mesh(geometry, material)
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
  const addHalfwayLine = () => addLine(lineWidth, field.width, 0, 0)

  const addCenterCircle = (radius: number) => {
    addShape(new RingGeometry(radius - lineWidth, radius, 64)).name = 'center-circle'
  }
  return { surface, addShape, addLine, addHalfwayLine, addCenterCircle }
}

function createPitch(spec: StadiumSpec) {
  const { surface, addHalfwayLine, addCenterCircle } = createSurface(spec, 0x2f8f46, 0.2)
  addHalfwayLine()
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
  const { surface, addShape, addLine, addHalfwayLine, addCenterCircle } = createSurface(spec, 0xc98f52, line)
  addHalfwayLine()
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

/** A flat patch of color between the surface and its lines. */
const patchMaterial = (color: number) =>
  new MeshLambertMaterial({
    color,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -4,
  })

// Rules of Tennis: singles width, distance from the net to the service line, net height at the middle and post offset.
const TENNIS = { singlesWidth: 8.23, serviceLine: 6.4, net: 0.914, postOffset: 0.914 }
const RUN_OFF = { length: 36.58, width: 18.29 } // 120 × 60 ft including the court

function createTennisCourt(spec: StadiumSpec) {
  const line = 0.05
  const { surface, addShape, addLine } = createSurface(spec, 0x2f6db5, line)
  const runOff = addShape(
    new PlaneGeometry(RUN_OFF.length, RUN_OFF.width), 0, 0, new MeshLambertMaterial({ color: 0x3f7d57 }),
  )
  runOff.position.z = -0.02
  for (const side of [-1, 1]) {
    addLine(spec.field.length, line, 0, (side * TENNIS.singlesWidth) / 2)
    addLine(line, TENNIS.singlesWidth, side * TENNIS.serviceLine, 0)
  }
  addLine(TENNIS.serviceLine * 2, line, 0, 0)
  return surface
}

function createNet({ field }: StadiumSpec) {
  const net = new Group()
  net.name = 'net'
  // Drawn level at the middle height; the rise to 1.07 m at the posts is left out.
  const mesh = new Mesh(
    new BoxGeometry(0.03, TENNIS.net, field.width + TENNIS.postOffset * 2),
    new MeshLambertMaterial({ color: 0xf2f2f2, transparent: true, opacity: 0.5 }),
  )
  mesh.position.y = TENNIS.net / 2
  net.add(mesh)
  return net
}

const YARD = 0.9144

function createGridiron(spec: StadiumSpec) {
  const line = 0.1
  const { surface, addShape, addLine } = createSurface(spec, 0x2f8f46, line)
  const endZone = 10 * YARD
  for (const side of [-1, 1]) {
    const x = side * (spec.field.length - endZone) / 2
    addShape(new PlaneGeometry(endZone, spec.field.width), x, 0, patchMaterial(0x20406e))
  }
  // A line every 5 yards from goal line to goal line.
  for (let yard = -50; yard <= 50; yard += 5) addLine(line, spec.field.width, yard * YARD, 0)
  return surface
}

// Crossbar 18 ft 6 in wide. The uprights use the college minimum of 20 ft above it; tube and offset are estimates.
const UPRIGHTS = { width: 5.64, height: 6.1, tube: 0.12, offset: 2 }

function createUprights(name: string, halfLength: number, side: 1 | -1) {
  const goal = new Group()
  goal.name = name
  goal.position.x = side * halfLength
  const { width, height, tube, offset } = UPRIGHTS
  const material = new MeshLambertMaterial({ color: 0xf2c230 })
  const add = (size: [number, number, number], x: number, y: number, z: number) => {
    const mesh = new Mesh(new BoxGeometry(...size), material)
    mesh.position.set(x, y, z)
    goal.add(mesh)
  }
  add([tube, CROSSBAR_HEIGHT, tube], side * offset, CROSSBAR_HEIGHT / 2, 0)
  add([offset, tube, tube], (side * offset) / 2, CROSSBAR_HEIGHT, 0)
  add([tube, tube, width], 0, CROSSBAR_HEIGHT, 0)
  for (const end of [-1, 1]) add([tube, height, tube], 0, CROSSBAR_HEIGHT + height / 2, (end * width) / 2)
  return goal
}

function createCricketField({ field }: StadiumSpec) {
  const surface = new Group()
  surface.name = 'pitch'
  surface.rotation.x = -Math.PI / 2
  const scale = [field.length / 2, field.width / 2, 1] as const
  const grass = new Mesh(new CircleGeometry(1, 128), new MeshLambertMaterial({ color: 0x3b9448 }))
  const boundary = new Mesh(new RingGeometry(0.996, 1, 128), patchMaterial(0xffffff))
  for (const mesh of [grass, boundary]) mesh.scale.set(...scale)
  boundary.name = 'boundary'
  // 22 yards × 10 ft
  const strip = new Mesh(new PlaneGeometry(WICKET.distance * 2, 3.05), patchMaterial(0xcdb87d))
  surface.add(grass, boundary, strip)
  return surface
}

function createWicket(name: string, side: 1 | -1) {
  const wicket = new Group()
  wicket.name = name
  wicket.position.x = side * WICKET.distance
  const stump = new BoxGeometry(0.036, WICKET.height, 0.036)
  const material = new MeshLambertMaterial({ color: 0xf0e2b8 })
  // Three stumps with an overall width of 9 inches.
  for (const z of [-0.0963, 0, 0.0963]) {
    const mesh = new Mesh(stump, material)
    mesh.position.set(0, WICKET.height / 2, z)
    wicket.add(mesh)
  }
  return wicket
}
