import {
  BoxGeometry,
  BufferGeometry,
  CircleGeometry,
  CylinderGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  type Material,
  PlaneGeometry,
  RingGeometry,
  Shape,
  ShapeGeometry,
  TorusGeometry,
  Vector2,
} from 'three'
import { fieldCorner, fieldHeight, fieldOutline } from '../domain/field'
import { CROSSBAR_HEIGHT, GOAL_HEIGHT, HANDBALL_GOAL, HOOP, RINK_GOAL, RUGBY, WICKET } from '../domain/targets'
import type { Diamond, StadiumSpec } from '../domain/types'

/** Creates the surface and goals for the sport. Goals are returned separately because they can hide seats. */
export function createField(spec: StadiumSpec): { surface: Group; goals: Group[] } {
  const x = spec.field.length / 2
  switch (spec.sport) {
    case 'basketball':
      return { surface: createCourt(spec), goals: [createHoop('goal-east', x, 1), createHoop('goal-west', x, -1)] }
    case 'football':
      return { surface: createPitch(spec), goals: [createGoal('goal-east', x, GOAL), createGoal('goal-west', -x, GOAL)] }
    case 'handball': {
      const goal = { ...HANDBALL_GOAL, post: 0.08 }
      return { surface: createHandballCourt(spec), goals: [createGoal('goal-east', x, goal), createGoal('goal-west', -x, goal)] }
    }
    case 'tennis':
      return { surface: createTennisCourt(spec), goals: [createNet(spec)] }
    case 'americanFootball':
      return { surface: createGridiron(spec), goals: [createUprights('goal-east', x, 1), createUprights('goal-west', x, -1)] }
    case 'cricket':
      return { surface: createCricketField(spec), goals: [createWicket('goal-east', 1), createWicket('goal-west', -1)] }
    case 'baseball':
      return { surface: createBallpark(spec), goals: [createFence(spec)] }
    case 'rugby':
      return { surface: createRugbyPitch(spec), goals: [createRugbyPosts('goal-east', 1), createRugbyPosts('goal-west', -1)] }
    case 'iceHockey': {
      const line = x - RINK_GOAL.inset
      const goal = { ...RINK_GOAL, post: 0.06 }
      return {
        surface: createRink(spec),
        goals: [createGoal('goal-east', line, goal), createGoal('goal-west', -line, goal), createBoards(spec)],
      }
    }
    case 'sumo':
      return { surface: createSumoRing(spec), goals: [] }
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

function createGoal(name: string, x: number, size: typeof GOAL) {
  const goal = new Group()
  goal.name = name
  goal.position.x = x

  const material = new MeshLambertMaterial({ color: 0xffffff })
  const post = new BoxGeometry(size.post, size.height, size.post)
  for (const side of [-1, 1]) {
    const mesh = new Mesh(post, material)
    mesh.position.set(0, size.height / 2, (side * (size.width + size.post)) / 2)
    goal.add(mesh)
  }
  const bar = new Mesh(
    new BoxGeometry(size.post, size.post, size.width + size.post * 2),
    material,
  )
  bar.position.y = size.height + size.post / 2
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

/** A flat patch of color between the surface and its lines. Higher layers cover lower ones. */
const patchMaterial = (color: number, layer = 1) =>
  new MeshLambertMaterial({
    color,
    polygonOffset: true,
    polygonOffsetFactor: -layer,
    polygonOffsetUnits: -4 * layer,
  })

// Rules of Tennis: singles width, distance from the net to the service line, net height at the middle and post offset.
const TENNIS = { singlesWidth: 8.23, serviceLine: 6.4, net: 0.914, postOffset: 0.914 }
const RUN_OFF = { length: 36.58, width: 18.29 } // 120 × 60 ft including the court
const COURT_COLORS = {
  hard: { court: 0x2f6db5, runOff: 0x3f7d57 },
  grass: { court: 0x3b9448, runOff: 0x35863f },
  clay: { court: 0xc4622d, runOff: 0xb85a29 },
}

function createTennisCourt(spec: StadiumSpec) {
  const line = 0.05
  const colors = COURT_COLORS[spec.courtSurface ?? 'hard']
  const { surface, addShape, addLine } = createSurface(spec, colors.court, line)
  const runOff = addShape(
    new PlaneGeometry(RUN_OFF.length, RUN_OFF.width), 0, 0, new MeshLambertMaterial({ color: colors.runOff }),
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

function createHandballCourt(spec: StadiumSpec) {
  const line = 0.05
  const goalArea = 6 // From the goal line and the posts
  const { surface, addShape, addLine, addHalfwayLine } = createSurface(spec, 0x3a76b0, line)
  addHalfwayLine()
  for (const side of [-1, 1]) {
    const end = (side * spec.field.length) / 2
    addLine(line, HANDBALL_GOAL.width, end - side * goalArea, 0)
    for (const post of [-1, 1]) {
      // A quarter circle around each post, on the court side of the goal line.
      const start = side === 1 ? (post === 1 ? Math.PI / 2 : Math.PI) : post === 1 ? 0 : -Math.PI / 2
      addShape(
        new RingGeometry(goalArea - line, goalArea, 24, 1, start, Math.PI / 2),
        end,
        (post * HANDBALL_GOAL.width) / 2,
      )
    }
  }
  return surface
}

// Official Baseball Rules: 90 ft bases, 60 ft 6 in to the pitcher's plate, 95 ft infield arc, 18 ft mound, 26 ft home circle.
const BALLPARK = { base: 27.432, pitcher: 18.44, infield: 28.956, mound: 2.743, homeCircle: 3.962 }
// The grass edge, the width of dirt outside the foul lines and the warning track are estimates.
const DIRT = { grassInset: 2, foulSide: 1.5, track: 4.5 }
const FENCE = { poleAngle: Math.PI / 4, poleHeight: 15 } // The pole height is an estimate.

function createBallpark(spec: StadiumSpec) {
  const { field, diamond } = spec
  const { homeX } = diamond!
  const radius = field.length / 2
  const surface = new Group()
  surface.name = 'pitch'
  surface.rotation.x = -Math.PI / 2
  const add = (geometry: BufferGeometry, material: Material, x = 0, y = 0, turn = 0) => {
    const mesh = new Mesh(geometry, material)
    mesh.position.set(x, y, 0)
    mesh.rotation.z = turn
    surface.add(mesh)
  }
  const white = patchMaterial(0xffffff, 5)
  // The warning track runs all the way around the grass, along the stands as well as the fence.
  const area = (margin: number) =>
    new ShapeGeometry(new Shape(fieldOutline(spec, margin).map((point) => new Vector2(...point))))
  add(area(0), new MeshLambertMaterial({ color: 0xb9804f }))
  add(area(DIRT.track), patchMaterial(0x3b9448))

  // The infield dirt lies inside a circle around the pitcher's plate and a little outside the foul lines.
  const pitcherX = homeX + BALLPARK.pitcher
  const outline = new Shape()
  outline.moveTo(homeX - DIRT.foulSide, 0)
  for (let step = -180; step <= 180; step++) {
    const angle = (step * Math.PI) / 180
    const x = pitcherX + BALLPARK.infield * Math.cos(angle)
    const y = BALLPARK.infield * Math.sin(angle)
    if (Math.abs(y) <= x - homeX + DIRT.foulSide) outline.lineTo(x, y)
  }
  add(new ShapeGeometry(outline), patchMaterial(0xb9804f, 2))
  const middle = homeX + BALLPARK.base * Math.SQRT1_2
  const grass = BALLPARK.base - DIRT.grassInset * 2
  add(new PlaneGeometry(grass, grass), patchMaterial(0x3b9448, 3), middle, 0, Math.PI / 4)
  add(new CircleGeometry(BALLPARK.mound, 32), patchMaterial(0xb9804f, 4), pitcherX)
  add(new CircleGeometry(BALLPARK.homeCircle, 32), patchMaterial(0xb9804f, 4), homeX)

  add(new PlaneGeometry(0.15, 0.61), white, pitcherX)
  add(new PlaneGeometry(0.43, 0.43), white, homeX, 0, Math.PI / 4)
  const half = BALLPARK.base * Math.SQRT1_2
  const pole = polePosition(radius, diamond!)
  const lineLength = Math.hypot(pole.x - homeX, pole.z)
  add(new PlaneGeometry(0.38, 0.38), white, homeX + 2 * half, 0, Math.PI / 4)
  for (const side of [-1, 1]) {
    add(new PlaneGeometry(0.38, 0.38), white, homeX + half, side * half, Math.PI / 4)
    add(new PlaneGeometry(lineLength, 0.1), white, (homeX + pole.x) / 2, (side * pole.z) / 2, (side * Math.PI) / 4)
  }
  return surface
}

/** Where a foul line meets the circular fence, on the +Z side. */
function polePosition(radius: number, { homeX }: Diamond) {
  const along = homeX * Math.cos(FENCE.poleAngle)
  const distance = -along + Math.sqrt(along ** 2 - homeX ** 2 + radius ** 2)
  return { x: homeX + distance * Math.cos(FENCE.poleAngle), z: distance * Math.sin(FENCE.poleAngle) }
}

/** The outfield fence and foul poles. Drawn, but not part of the view check. */
function createFence({ field, diamond }: StadiumSpec) {
  const radius = field.length / 2
  const { fenceHeight, leftWall } = diamond!
  const pole = polePosition(radius, diamond!)
  const start = Math.atan2(pole.x, pole.z)
  const fence = new Group()
  fence.name = 'fence'
  const addWall = (height: number, from: number, to: number, color: number) => {
    const wall = new Mesh(
      new CylinderGeometry(radius, radius, height, 96, 1, true, from, to - from),
      new MeshLambertMaterial({ color, side: DoubleSide }),
    )
    wall.name = 'fence'
    wall.position.y = height / 2
    fence.add(wall)
  }
  // Seen from home plate, left field is on the -Z side, where the angle ends.
  const end = Math.PI - start
  const leftStart = end - (leftWall?.length ?? 0) / radius
  addWall(fenceHeight, start, leftStart, 0x24406e)
  if (leftWall) addWall(leftWall.height, leftStart, end, 0x2d6a4f)
  for (const side of [-1, 1]) {
    const mesh = new Mesh(
      new BoxGeometry(0.15, FENCE.poleHeight, 0.15),
      new MeshLambertMaterial({ color: 0xf2c230 }),
    )
    mesh.position.set(pole.x, FENCE.poleHeight / 2, side * pole.z)
    fence.add(mesh)
  }
  return fence
}

function createRugbyPitch(spec: StadiumSpec) {
  const line = 0.12
  const { surface, addShape, addLine, addHalfwayLine } = createSurface(spec, 0x2f8f46, line)
  addHalfwayLine()
  const inGoal = spec.field.length / 2 - RUGBY.tryLine
  for (const side of [-1, 1]) {
    addShape(
      new PlaneGeometry(inGoal, spec.field.width),
      side * (RUGBY.tryLine + inGoal / 2), 0, patchMaterial(0x287a3c),
    )
    // Try line and 22 m line are solid. The 10 m line is dashed in reality.
    for (const distance of [RUGBY.tryLine, RUGBY.tryLine - 22, 10]) addLine(line, spec.field.width, side * distance, 0)
  }
  return surface
}

// Laws of Rugby: posts 5.6 m apart. Their height varies by stadium; 16 m is an estimate.
const RUGBY_POSTS = { width: 5.6, height: 16 }

function createRugbyPosts(name: string, side: 1 | -1) {
  const goal = new Group()
  goal.name = name
  goal.position.x = side * RUGBY.tryLine
  const { width, height } = RUGBY_POSTS
  const { tube, barCenter } = RUGBY
  const material = new MeshLambertMaterial({ color: 0xf5f5f5 })
  for (const end of [-1, 1]) {
    const post = new Mesh(new BoxGeometry(tube, height, tube), material)
    post.position.set(0, height / 2, (end * (width + tube)) / 2)
    goal.add(post)
  }
  const bar = new Mesh(new BoxGeometry(tube, tube, width), material)
  bar.position.y = barCenter
  goal.add(bar)
  return goal
}

// NHL rules: blue lines 50 ft apart and 1 ft wide, circles 30 ft across, end spots 20 ft from the goal line and 22 ft off center.
const RINK = { blueLine: 7.62, wide: 0.3048, circle: 4.572, spot: 0.3048, endSpotX: 6.096, endSpotY: 6.7056, boards: 1.0668 }

function createRink(spec: StadiumSpec) {
  const surface = new Group()
  surface.name = 'pitch'
  surface.rotation.x = -Math.PI / 2
  const red = patchMaterial(0xc8283c, 2)
  const blue = patchMaterial(0x2456a8, 2)
  const add = (geometry: BufferGeometry, material: Material, x = 0, y = 0) => {
    const mesh = new Mesh(geometry, material)
    mesh.position.set(x, y, 0)
    surface.add(mesh)
  }
  const outline = fieldOutline(spec).map((point) => new Vector2(...point))
  add(new ShapeGeometry(new Shape(outline)), new MeshLambertMaterial({ color: 0xeef4f8 }))

  const { width } = spec.field
  const goalLine = spec.field.length / 2 - RINK_GOAL.inset
  // The goal lines end at the boards, inside the rounded corners.
  const corner = fieldCorner(spec)
  const intoCorner = corner - RINK_GOAL.inset
  const edge = width / 2 - corner + Math.sqrt(corner ** 2 - intoCorner ** 2)
  add(new PlaneGeometry(RINK.wide, width), red)
  add(new RingGeometry(RINK.circle - 0.05, RINK.circle, 64), blue)
  for (const side of [-1, 1]) {
    add(new PlaneGeometry(RINK.wide, width), blue, side * RINK.blueLine)
    add(new PlaneGeometry(0.05, edge * 2), red, side * goalLine)
    for (const end of [-1, 1]) {
      const [x, y] = [side * (goalLine - RINK.endSpotX), end * RINK.endSpotY]
      add(new RingGeometry(RINK.circle - 0.05, RINK.circle, 64), red, x, y)
      add(new CircleGeometry(RINK.spot, 24), red, x, y)
    }
  }
  return surface
}

/** The boards around the ice, without the glass above them. Drawn, but not part of the view check. */
function createBoards(spec: StadiumSpec) {
  const points = fieldOutline(spec)
  const positions = points.flatMap(([x, z], index) => {
    const [nextX, nextZ] = points[(index + 1) % points.length]
    const [a, b, c, d] = [[x, 0, z], [nextX, 0, nextZ], [nextX, RINK.boards, nextZ], [x, RINK.boards, z]]
    return [a, b, c, a, c, d].flat()
  })
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.computeVertexNormals()
  const boards = new Group()
  boards.name = 'boards'
  const wall = new Mesh(geometry, new MeshLambertMaterial({ color: 0xf4f4f4, side: DoubleSide }))
  wall.name = 'boards'
  boards.add(wall)
  return boards
}

// The clay platform is 6.7 m wide. The starting lines are 90 × 6 cm and 70 cm apart. The straw is drawn flat; its width is an estimate.
const DOHYO = { platform: 6.7, straw: 0.15, line: { length: 0.9, width: 0.06, gap: 0.7 } }

function createSumoRing(spec: StadiumSpec) {
  const height = fieldHeight(spec)
  const radius = spec.field.length / 2
  const ring = new Group()
  ring.name = 'pitch'
  const platform = new Mesh(
    new BoxGeometry(DOHYO.platform, height, DOHYO.platform),
    new MeshLambertMaterial({ color: 0xb58f62 }),
  )
  platform.position.y = height / 2
  ring.add(platform)
  const add = (geometry: BufferGeometry, color: number, x = 0) => {
    const mesh = new Mesh(geometry, patchMaterial(color, 2))
    mesh.rotation.x = -Math.PI / 2
    mesh.position.set(x, height, 0)
    ring.add(mesh)
  }
  // The straw bales belong to the ring, so its outer edge is the edge of the field.
  add(new RingGeometry(radius - DOHYO.straw, radius, 64), 0xe3cf9a)
  const { length, width, gap } = DOHYO.line
  for (const side of [-1, 1]) add(new PlaneGeometry(width, length), 0xffffff, (side * (gap + width)) / 2)
  return ring
}
