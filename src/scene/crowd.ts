import { Group, type Mesh } from 'three'
import { OCCUPANCIES, type OccupancyId } from '../domain/crowd'
import type { CrowdReport } from '../domain/crowdReport'
import { fieldHeight, sampleField } from '../domain/field'
import { getTargets } from '../domain/targets'
import type { Seat, StadiumSpec, Vec3 } from '../domain/types'
import { createPeople } from './people'
import { hiddenByStands } from './standSight'

const FIELD_SAMPLES = 600

/** People in the seats, for the view from a seat only. Nothing is built until someone is shown. */
export function createCrowd(spec: StadiumSpec, seats: Seat[], stands: Mesh[] = []) {
  const group = new Group()
  group.name = 'crowd'
  group.visible = false
  const targets = getTargets(spec)
  const height = fieldHeight(spec)
  const fieldPoints = sampleField(spec, FIELD_SAMPLES).map(([x, z]): Vec3 => [x, height, z])
  let crowds: Array<ReturnType<typeof createPeople>> = []

  const build = () => {
    const eyeHeights = new Map(
      spec.tiers.flatMap((tier) => tier.sections.map((section) => [section, tier.eyeHeight] as const)),
    )
    // The figure depends on the eye height: people sit on seats or on the floor.
    crowds = [...new Set(eyeHeights.values())].map((eyeHeight) =>
      createPeople(seats.filter(({ section }) => eyeHeights.get(section) === eyeHeight), eyeHeight),
    )
    group.add(...crowds.flatMap(({ meshes }) => meshes))
  }

  /** Whether the people shown last hide each point. */
  const hides = ({ position }: Seat, points: Vec3[]) => {
    const results = crowds.map((people) => people.hides(position, points))
    return points.map((_, index) => results.some((hidden) => hidden[index]))
  }

  return {
    group,
    hides,
    /** Seats people around the viewer and tells what they hide. null when all seats are empty. */
    show(seat: Seat, occupancy: OccupancyId): CrowdReport | null {
      group.visible = occupancy !== 'empty'
      if (!group.visible) return null
      if (!crowds.length) build()
      const level = OCCUPANCIES.findIndex(({ id }) => id === occupancy)
      for (const people of crowds) people.show(seat, level)
      const hidden = hides(seat, [...targets.map(({ position }) => position), ...fieldPoints])
      const behindPeople = fieldPoints.filter((_, index) => hidden[targets.length + index])
      // What a stand hides anyway is not the fault of the people.
      const behindStands = hiddenByStands(seat.position, behindPeople, stands).filter(Boolean).length
      return {
        seatId: seat.id,
        occupancy,
        targets: targets.map(({ id, label }, index) => ({ id, label, hidden: hidden[index] })),
        fieldHidden: (behindPeople.length - behindStands) / fieldPoints.length,
      }
    },
    hide() {
      group.visible = false
    },
    dispose() {
      for (const people of crowds) people.dispose()
      crowds = []
      group.clear()
    },
  }
}
