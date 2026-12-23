import { Group, type Mesh } from 'three'
import { OCCUPANCIES, type OccupancyId } from '../domain/crowd'
import type { CrowdReport } from '../domain/crowdReport'
import { fieldHeight, sampleField } from '../domain/field'
import { getTargets } from '../domain/targets'
import type { Seat, StadiumSpec, Vec3 } from '../domain/types'
import { createPeople } from './people'
import { hiddenByStands } from './standSight'
import { findBlocker } from './visibility'

const FIELD_SAMPLES = 600

/**
 * People in the seats, for the view from a seat only. Nothing is built until someone is shown.
 * Stands and barriers, such as fences and obstacles, are what hides a point even without people.
 */
export function createCrowd(spec: StadiumSpec, seats: Seat[], stands: Mesh[] = [], barriers: Mesh[] = []) {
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

  const hiddenByVenue = ({ position }: Seat, points: Vec3[]) =>
    hiddenByStands(position, points, stands).map(
      (hidden, index) => hidden || findBlocker(position, points[index], barriers) !== null,
    )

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
      const behindVenue = hiddenByVenue(seat, [...targets.map(({ position }) => position), ...behindPeople])
      const onlyPeople = behindPeople.filter((_, index) => !behindVenue[targets.length + index])
      return {
        seatId: seat.id,
        occupancy,
        targets: targets.map(({ id, label }, index) => ({
          id,
          label,
          hiddenBy: behindVenue[index] ? 'venue' : hidden[index] ? 'people' : null,
        })),
        fieldHidden: onlyPeople.length / fieldPoints.length,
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
