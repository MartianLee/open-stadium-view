import type { PlanSpec, StadiumSpec, TierSpec } from './types'

const TAU = 2 * Math.PI
// How much the 45° chamfer grows when the octagon moves outward by 1 m.
const MITRE = 2 - Math.SQRT2

/** Perimeter of the first-row curve. Ellipses use Ramanujan's approximation. */
export function planPerimeter(plan: PlanSpec): number {
  if (plan.kind === 'ellipse') {
    const { radiusX: a, radiusZ: b } = plan
    return Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)))
  }
  const { straightX, corner, straightZ } = quarterLengths(plan)
  return 4 * (straightX + corner + straightZ)
}

/** First-row lengths of the straight, corner and straight parts of one quadrant. */
function quarterLengths(plan: Exclude<PlanSpec, { kind: 'ellipse' }>) {
  const cut = plan.kind === 'roundedRect' ? plan.cornerRadius : plan.chamfer
  return {
    straightX: plan.halfX - cut,
    corner: plan.kind === 'roundedRect' ? (Math.PI / 2) * cut : Math.SQRT2 * cut,
    straightZ: plan.halfZ - cut,
  }
}

/** Turns where straights meet corners. An ellipse has none. */
export function planBreaks(plan: PlanSpec): number[] {
  if (plan.kind === 'ellipse') return []
  const { straightX, corner } = quarterLengths(plan)
  const perimeter = planPerimeter(plan)
  const first = straightX / perimeter
  const second = (straightX + corner) / perimeter
  return [first, second, 0.5 - second, 0.5 - first, 0.5 + first, 0.5 + second, 1 - second, 1 - first]
}

/**
 * Point reached by going turn revolutions from the middle of the +Z side toward +X, moved outward by depth.
 * yaw is the Y rotation of the outward direction.
 */
export function planPoint(plan: PlanSpec, turn: number, depth: number) {
  if (plan.kind === 'ellipse') {
    const sin = Math.sin(TAU * turn)
    const cos = Math.cos(TAU * turn)
    const radiusX = plan.radiusX + depth
    const radiusZ = plan.radiusZ + depth
    return { x: radiusX * sin, z: radiusZ * cos, yaw: Math.atan2(sin / radiusX, cos / radiusZ) }
  }

  // All four quadrants have equal lengths, so solve one and mirror it.
  // A value slightly below 0 rounds to 1 in the subtraction, so take the remainder once more.
  const wrapped = (turn - Math.floor(turn)) % 1
  const quadrant = Math.floor(wrapped * 4) % 4
  const local = wrapped * 4 - quadrant
  const { straightX, corner, straightZ } = quarterLengths(plan)
  const distance = (quadrant % 2 === 1 ? 1 - local : local) * (straightX + corner + straightZ)

  const outerX = plan.halfX + depth
  const outerZ = plan.halfZ + depth
  // Length of the corner on the outward-offset curve.
  const cut =
    plan.kind === 'roundedRect' ? plan.cornerRadius + depth : plan.chamfer + MITRE * depth
  let x: number
  let z: number
  let angle: number
  if (distance <= straightX) {
    angle = 0
    x = (distance / straightX) * (outerX - cut) || 0
    z = outerZ
  } else if (distance < straightX + corner) {
    const t = (distance - straightX) / corner
    if (plan.kind === 'roundedRect') {
      angle = (Math.PI / 2) * t
      x = outerX - cut + cut * Math.sin(angle)
      z = outerZ - cut + cut * Math.cos(angle)
    } else {
      angle = Math.PI / 4
      x = outerX - cut + cut * t
      z = outerZ - cut * t
    }
  } else {
    angle = Math.PI / 2
    x = outerX
    z = ((straightX + corner + straightZ - distance) / straightZ) * (outerZ - cut) || 0
  }
  const signX = quadrant < 2 ? 1 : -1
  const signZ = quadrant === 0 || quadrant === 3 ? 1 : -1
  return {
    x: signX * x,
    z: signZ * z,
    yaw: Math.atan2(signX * Math.sin(angle), signZ * Math.cos(angle)),
  }
}

const ARC_SAMPLES = 32

/** Measures the length between from and to. Back rows are longer than the first row at corners. */
export function arcLength(plan: PlanSpec, from: number, to: number, depth: number): number {
  return measureArc(plan, from, to, depth).length
}

/** Returns the length of a span and a function that turns a distance from its start into a turn. */
export function measureArc(plan: PlanSpec, from: number, to: number, depth: number) {
  const turns = sampleTurns(plan, from, to, ARC_SAMPLES)
  const lengths = [0]
  for (let i = 1; i < turns.length; i++) {
    const a = planPoint(plan, turns[i - 1], depth)
    const b = planPoint(plan, turns[i], depth)
    lengths.push(lengths[i - 1] + Math.hypot(b.x - a.x, b.z - a.z))
  }
  return {
    length: lengths[lengths.length - 1],
    turnAt(distance: number) {
      let i = 1
      while (i < lengths.length - 1 && lengths[i] < distance) i++
      const t = (distance - lengths[i - 1]) / (lengths[i] - lengths[i - 1])
      return turns[i - 1] + t * (turns[i] - turns[i - 1])
    },
  }
}

/** Adds straight-corner boundaries to even samples so corners are not cut off. */
export function sampleTurns(plan: PlanSpec, from: number, to: number, count: number): number[] {
  const turns = Array.from({ length: count + 1 }, (_, i) => from + ((to - from) * i) / count)
  for (let lap = Math.floor(from); lap <= Math.floor(to); lap++) {
    for (const turn of planBreaks(plan)) {
      if (lap + turn > from && lap + turn < to) turns.push(lap + turn)
    }
  }
  turns.sort((a, b) => a - b)
  return turns.filter((turn, i) => i === 0 || turn - turns[i - 1] > 1e-9)
}

/** Span of a block at a depth. It is shorter than the block's arc behind a sloped end. */
export function arcAt({ arc, sections, rows, rowDepth, trim }: TierSpec, depth: number) {
  if (!trim) return arc
  const progress = (depth / rowDepth + 1 - trim.row) / (rows - trim.row)
  const lost = ((arc.to - arc.from) / sections.length) * trim.share * Math.min(1, Math.max(0, progress))
  return trim.end === 'from' ? { from: arc.from + lost, to: arc.to } : { from: arc.from, to: arc.to - lost }
}

/** Distance between neighboring seats in the first row. */
export function seatSpacing({ plan, arc, sections, sectionFill, seating }: TierSpec) {
  if (seating.kind === 'pitch') return seating.pitch
  const sectionLength = (planPerimeter(plan) * (arc.to - arc.from)) / sections.length
  return (sectionLength * sectionFill) / seating.seatsPerRow
}

const GROUND_SAMPLES = 32

/**
 * Depth from which a level can be filled down to the ground without covering the levels below it.
 * null when a lower level reaches at least as far out along its whole width.
 */
export function groundedFrom(tier: TierSpec, tiers: TierSpec[]): number | null {
  const { plan, arc, rows, rowDepth, baseHeight } = tier
  const outer = (rows - 0.5) * rowDepth
  let depth = -0.5 * rowDepth
  // Midpoints, because levels side by side share their end lines.
  const lines = Array.from({ length: GROUND_SAMPLES }, (_, i) => {
    const turn = arc.from + ((arc.to - arc.from) * (i + 0.5)) / GROUND_SAMPLES
    return [planPoint(plan, turn, 0), planPoint(plan, turn, 1)]
  })
  for (const other of tiers) {
    if (other.baseHeight >= baseHeight) continue
    const back = (other.rows - 0.5) * other.rowDepth
    const edge = sampleTurns(other.plan, other.arc.from, other.arc.to, 128).map((turn) =>
      planPoint(other.plan, turn, back),
    )
    for (const [origin, next] of lines) {
      const [dx, dz] = [next.x - origin.x, next.z - origin.z]
      for (let i = 1; i < edge.length; i++) {
        const [a, b] = [edge[i - 1], edge[i]]
        // Which side of the line outward from this level each end of the edge is on.
        const sideA = dx * (a.z - origin.z) - dz * (a.x - origin.x)
        const sideB = dx * (b.z - origin.z) - dz * (b.x - origin.x)
        if (sideA > 0 === sideB > 0) continue
        const t = sideA / (sideA - sideB)
        const x = a.x + t * (b.x - a.x) - origin.x
        const z = a.z + t * (b.z - a.z) - origin.z
        // A line may run at a slant, so that it takes more than 1 m to get 1 m deeper.
        depth = Math.max(depth, (x * dx + z * dz) / (dx * dx + dz * dz))
      }
    }
  }
  return depth < outer - 1e-6 ? depth : null
}

/** Horizontal distance and height of the farthest stand point from the origin, including behind the last row. */
export function stadiumExtent({ tiers }: StadiumSpec) {
  let radius = 0
  let height = 0
  for (const { plan, rows, rowDepth, baseHeight, rise } of tiers) {
    const depth = rows * rowDepth
    for (const turn of sampleTurns(plan, 0, 1, 128)) {
      const { x, z } = planPoint(plan, turn, depth)
      radius = Math.max(radius, Math.hypot(x, z))
    }
    height = Math.max(height, baseHeight + rows * rise)
  }
  return { radius, height }
}
