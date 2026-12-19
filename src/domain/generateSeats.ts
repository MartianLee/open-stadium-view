import { measureArc, planPoint } from './plan'
import type { Seat, StadiumSpec, TierSpec } from './types'

/** 층 → 구역 → 열 → 좌석 번호 순서로 좌석을 만든다. */
export function generateSeats(spec: StadiumSpec): Seat[] {
  const seats: Seat[] = []

  for (const tier of spec.tiers) {
    const sectionTurn = (tier.arc.to - tier.arc.from) / tier.sections.length
    tier.sections.forEach((section, index) => {
      const from = tier.arc.from + index * sectionTurn
      for (let row = 1; row <= tier.rows; row++) {
        const depth = (row - 1) * tier.rowDepth
        const eyeY = tier.baseHeight + (row - 1) * tier.rise + tier.eyeHeight
        rowTurns(tier, from, from + sectionTurn, depth).forEach((turn, seatIndex) => {
          const seat = seatIndex + 1
          const { x, z, yaw } = planPoint(tier.plan, turn, depth)
          seats.push({
            id: `${spec.id}-${section}-${row}-${seat}`,
            stadiumId: spec.id,
            section,
            row,
            seat,
            position: [x, eyeY, z],
            yaw,
            lookAt: [0, 0, 0],
            fov: spec.defaultFov,
          })
        })
      }
    })
  }

  return seats
}

/** 구역의 양 끝에 통로를 남기고 한 열의 좌석이 놓일 지점을 정한다. */
function rowTurns({ plan, seating, sectionFill }: TierSpec, from: number, to: number, depth: number) {
  if (seating.kind === 'fixed') {
    const { seatsPerRow } = seating
    return Array.from(
      { length: seatsPerRow },
      (_, i) => (from + to) / 2 + ((to - from) * sectionFill * (i + (1 - seatsPerRow) / 2)) / seatsPerRow,
    )
  }
  const { length, turnAt } = measureArc(plan, from, to, depth)
  const used = length * sectionFill
  const count = Math.floor(used / seating.pitch + 1e-9)
  return Array.from({ length: count }, (_, i) =>
    turnAt((length - used) / 2 + (used * (i + 0.5)) / count),
  )
}
