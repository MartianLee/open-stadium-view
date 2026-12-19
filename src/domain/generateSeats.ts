import { planPoint } from './plan'
import type { Seat, StadiumSpec } from './types'

/** 층 → 구역 → 열 → 좌석 번호 순서로 좌석을 만든다. */
export function generateSeats(spec: StadiumSpec): Seat[] {
  const seats: Seat[] = []

  for (const tier of spec.tiers) {
    const sectionTurn = (tier.arc.to - tier.arc.from) / tier.sections.length
    tier.sections.forEach((section, index) => {
      const centerTurn = tier.arc.from + (index + 0.5) * sectionTurn
      for (let row = 1; row <= tier.rows; row++) {
        const depth = (row - 1) * tier.rowDepth
        const eyeY = tier.baseHeight + (row - 1) * tier.rise + tier.eyeHeight
        for (let seat = 1; seat <= tier.seatsPerRow; seat++) {
          const offset = (seat - (tier.seatsPerRow + 1) / 2) / tier.seatsPerRow
          const turn = centerTurn + sectionTurn * tier.sectionFill * offset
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
        }
      }
    })
  }

  return seats
}
