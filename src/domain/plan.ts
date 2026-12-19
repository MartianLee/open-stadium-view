import type { PlanSpec, StadiumSpec, TierSpec } from './types'

const TAU = 2 * Math.PI

/** 첫 열 곡선의 둘레다. 타원은 라마누잔 근사를 쓴다. */
export function planPerimeter(plan: PlanSpec): number {
  if (plan.kind === 'ellipse') {
    const { radiusX: a, radiusZ: b } = plan
    return Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)))
  }
  const { halfX, halfZ, cornerRadius } = plan
  return 4 * (halfX + halfZ - 2 * cornerRadius) + TAU * cornerRadius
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

  const { halfX, halfZ, cornerRadius } = plan
  const straightX = halfX - cornerRadius
  const straightZ = halfZ - cornerRadius
  const wrapped = turn - Math.floor(turn)
  // 네 사분면의 길이가 같으므로 한 사분면에서 구한 뒤 대칭으로 옮긴다.
  const quadrant = Math.floor(wrapped * 4) % 4
  const mirrored = quadrant % 2 === 1
  const local = wrapped * 4 - quadrant
  const quarter = planPerimeter(plan) / 4
  const distance = (mirrored ? 1 - local : local) * quarter

  const cornerLength = (Math.PI / 2) * cornerRadius
  let x: number
  let z: number
  let angle: number
  if (distance <= straightX) {
    angle = 0
    x = distance
    z = halfZ + depth
  } else if (distance < straightX + cornerLength) {
    angle = (distance - straightX) / cornerRadius
    x = straightX + (cornerRadius + depth) * Math.sin(angle)
    z = straightZ + (cornerRadius + depth) * Math.cos(angle)
  } else {
    angle = Math.PI / 2
    x = halfX + depth
    z = quarter - distance
  }
  const signX = quadrant < 2 ? 1 : -1
  const signZ = quadrant === 0 || quadrant === 3 ? 1 : -1
  return {
    x: signX * x,
    z: signZ * z,
    yaw: Math.atan2(signX * Math.sin(angle), signZ * Math.cos(angle)),
  }
}

/** 구역 안에서 이웃한 좌석 사이의 간격이다. */
export function seatSpacing({ plan, arc, sections, sectionFill, seatsPerRow }: TierSpec) {
  const sectionLength = (planPerimeter(plan) * (arc.to - arc.from)) / sections.length
  return (sectionLength * sectionFill) / seatsPerRow
}

/** 마지막 열 뒤까지 포함해 원점에서 가장 먼 관중석의 수평 거리와 높이다. */
export function stadiumExtent({ tiers }: StadiumSpec) {
  let radius = 0
  let height = 0
  for (const { plan, rows, rowDepth, baseHeight, rise } of tiers) {
    const depth = rows * rowDepth
    const reach =
      plan.kind === 'ellipse'
        ? Math.max(plan.radiusX, plan.radiusZ)
        : Math.hypot(plan.halfX - plan.cornerRadius, plan.halfZ - plan.cornerRadius) +
          plan.cornerRadius
    radius = Math.max(radius, reach + depth)
    height = Math.max(height, baseHeight + rows * rise)
  }
  return { radius, height }
}
