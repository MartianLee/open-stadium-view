import { fieldHeight } from './field'
import { arcAt, arcLength, measureArc, planBreaks, planPoint } from './plan'
import type { Seat, StadiumSpec, TierSpec } from './types'

/** Creates seats in level → section → row → seat number order. */
export function generateSeats(spec: StadiumSpec): Seat[] {
  const seats: Seat[] = []

  for (const tier of spec.tiers) {
    const sectionTurn = (tier.arc.to - tier.arc.from) / tier.sections.length
    tier.sections.forEach((section, index) => {
      const from = tier.arc.from + index * sectionTurn
      for (let row = 1; row <= tier.rows; row++) {
        const depth = (row - 1) * tier.rowDepth
        const eyeY = tier.baseHeight + (row - 1) * tier.rise + tier.eyeHeight
        const arc = arcAt(tier, depth)
        const [start, end] = [Math.max(from, arc.from), Math.min(from + sectionTurn, arc.to)]
        rowTurns(tier, start, end, depth).forEach((turn, seatIndex) => {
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
            lookAt: [0, fieldHeight(spec), 0],
            fov: spec.defaultFov,
          })
        })
      }
    })
  }

  return seats
}

// Kept free on each side of a 45° bend, so that the boxes of the two seats beside it, up to 0.55 m deep, do not meet.
const BEND_CLEARANCE = (0.55 / 2) * Math.tan(Math.PI / 8)

/** Places one row's seats, leaving aisles at both ends of the section. */
function rowTurns({ plan, seating, sectionFill }: TierSpec, from: number, to: number, depth: number) {
  if (seating.kind === 'fixed') {
    const { seatsPerRow } = seating
    return Array.from(
      { length: seatsPerRow },
      (_, i) => (from + to) / 2 + ((to - from) * sectionFill * (i + (1 - seatsPerRow) / 2)) / seatsPerRow,
    )
  }
  const { length, turnAt } = measureArc(plan, from, to, depth)
  const aisle = (length * (1 - sectionFill)) / 2
  const bends =
    plan.kind === 'chamferedRect'
      ? [-1, 0, 1]
          .flatMap((lap) => planBreaks(plan).map((turn) => turn + lap)) // A span may cross turn 0 or 1.
          .filter((turn) => turn > from && turn < to)
          .map((turn) => arcLength(plan, from, turn, depth))
          .filter((distance) => distance > aisle && distance < length - aisle)
      : []
  // A row that bends is filled piece by piece.
  return [...bends, length - aisle].flatMap((distance, i) => {
    const start = i === 0 ? aisle : bends[i - 1] + BEND_CLEARANCE
    const used = (i === bends.length ? distance : distance - BEND_CLEARANCE) - start
    const count = Math.max(0, Math.floor(used / seating.pitch + 1e-9))
    return Array.from({ length: count }, (_, seat) => turnAt(start + (used * (seat + 0.5)) / count))
  })
}
