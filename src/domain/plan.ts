import type { PlanSpec, StadiumSpec, TierSpec } from './types'

const TAU = 2 * Math.PI
// 팔각형을 바깥으로 1m 옮길 때 45° 절단 길이가 늘어나는 양이다.
const MITRE = 2 - Math.SQRT2

/** 첫 열 곡선의 둘레다. 타원은 라마누잔 근사를 쓴다. */
export function planPerimeter(plan: PlanSpec): number {
  if (plan.kind === 'ellipse') {
    const { radiusX: a, radiusZ: b } = plan
    return Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)))
  }
  const { straightX, corner, straightZ } = quarterLengths(plan)
  return 4 * (straightX + corner + straightZ)
}

/** 한 사분면을 이루는 직선, 모서리, 직선의 첫 열 길이다. */
function quarterLengths(plan: Exclude<PlanSpec, { kind: 'ellipse' }>) {
  const cut = plan.kind === 'roundedRect' ? plan.cornerRadius : plan.chamfer
  return {
    straightX: plan.halfX - cut,
    corner: plan.kind === 'roundedRect' ? (Math.PI / 2) * cut : Math.SQRT2 * cut,
    straightZ: plan.halfZ - cut,
  }
}

/** 직선과 모서리가 만나는 지점의 turn이다. 타원에는 없다. */
export function planBreaks(plan: PlanSpec): number[] {
  if (plan.kind === 'ellipse') return []
  const { straightX, corner } = quarterLengths(plan)
  const perimeter = planPerimeter(plan)
  const first = straightX / perimeter
  const second = (straightX + corner) / perimeter
  return [first, second, 0.5 - second, 0.5 - first, 0.5 + first, 0.5 + second, 1 - second, 1 - first]
}

/**
 * +Z 변의 가운데에서 +X 쪽으로 turn바퀴 돈 지점을 바깥으로 depth만큼 옮긴 위치다.
 * yaw는 바깥 방향의 Y축 회전각이다.
 */
export function planPoint(plan: PlanSpec, turn: number, depth: number) {
  if (plan.kind === 'ellipse') {
    const sin = Math.sin(TAU * turn)
    const cos = Math.cos(TAU * turn)
    const radiusX = plan.radiusX + depth
    const radiusZ = plan.radiusZ + depth
    return { x: radiusX * sin, z: radiusZ * cos, yaw: Math.atan2(sin / radiusX, cos / radiusZ) }
  }

  // 네 사분면의 길이가 같으므로 한 사분면에서 구한 뒤 대칭으로 옮긴다.
  // 0보다 아주 조금 작은 값은 빼기에서 1로 반올림되므로 한 번 더 나눈다.
  const wrapped = (turn - Math.floor(turn)) % 1
  const quadrant = Math.floor(wrapped * 4) % 4
  const local = wrapped * 4 - quadrant
  const { straightX, corner, straightZ } = quarterLengths(plan)
  const distance = (quadrant % 2 === 1 ? 1 - local : local) * (straightX + corner + straightZ)

  const outerX = plan.halfX + depth
  const outerZ = plan.halfZ + depth
  // 바깥으로 옮긴 곡선에서 모서리가 차지하는 길이다.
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

/** from에서 to까지의 길이를 잰다. 뒷열은 모서리에서 첫 열보다 길다. */
export function arcLength(plan: PlanSpec, from: number, to: number, depth: number): number {
  return measureArc(plan, from, to, depth).length
}

/** 구간의 길이와, 시작점부터 잰 거리를 turn으로 바꾸는 함수를 만든다. */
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

/** 균등한 지점에 직선과 모서리의 경계를 더해 모서리가 깎이지 않게 한다. */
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

/** 첫 열에서 이웃한 좌석 사이의 간격이다. */
export function seatSpacing({ plan, arc, sections, sectionFill, seating }: TierSpec) {
  if (seating.kind === 'pitch') return seating.pitch
  const sectionLength = (planPerimeter(plan) * (arc.to - arc.from)) / sections.length
  return (sectionLength * sectionFill) / seating.seatsPerRow
}

/** 마지막 열 뒤까지 포함해 원점에서 가장 먼 관중석의 수평 거리와 높이다. */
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
