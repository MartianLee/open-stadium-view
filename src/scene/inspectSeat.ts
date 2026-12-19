import type { Mesh } from 'three'
import { LIMITS, type SeatReport } from '../domain/seatReport'
import { getTargets } from '../domain/targets'
import type { Seat, StadiumSpec } from '../domain/types'
import { obstacleName } from './obstacles'
import { checkVisibility } from './visibility'

/** Checks the three points from the eye, whatever the current look direction and field of view. Shared by the app and the command line. */
export function inspectSeat(spec: StadiumSpec, seat: Seat, obstacleMeshes: Mesh[]): SeatReport {
  const targets = getTargets(spec)
  const results = checkVisibility(seat.position, targets, obstacleMeshes)
  const blocked = results.some(({ obstacleId }) => obstacleId !== null)
  return {
    stadium: {
      id: spec.id,
      name: spec.name,
      model: spec.research ? 'approximate' : 'fictional',
      note: spec.note,
      research: spec.research,
    },
    seat: { id: seat.id, section: seat.section, row: seat.row, number: seat.seat },
    verdict: blocked ? 'blocked' : obstacleMeshes.length ? 'clear' : 'no-obstacles',
    checkedObstacles: obstacleMeshes.length,
    targets: targets.map(({ id, label, position }, index) => {
      const obstacle = spec.obstacles.find((item) => item.id === results[index].obstacleId)
      return {
        id,
        label,
        distance: Math.hypot(...position.map((value, axis) => value - seat.position[axis])),
        obstacle: obstacle ? { id: obstacle.id, name: obstacleName(obstacle) } : null,
      }
    }),
    limits: LIMITS,
  }
}
