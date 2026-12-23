import { Group } from 'three'
import { OCCUPANCIES, type OccupancyId } from '../domain/crowd'
import type { CrowdReport } from '../domain/crowdReport'
import { getTargets } from '../domain/targets'
import type { Seat, StadiumSpec, Vec3 } from '../domain/types'
import { createPeople } from './people'
import { fieldPoints, hiddenByVenue, type VenueMeshes } from './venueSight'

const NO_VENUE: VenueMeshes = { standMeshes: [], obstacleMeshes: [], barrierMeshes: [] }

/**
 * People in the seats, for the view from a seat only. Nothing is built until someone is shown.
 * What the venue hides even without people is not counted as hidden by them.
 */
export function createCrowd(spec: StadiumSpec, seats: Seat[], venue = NO_VENUE) {
  const group = new Group()
  group.name = 'crowd'
  group.visible = false
  const targets = getTargets(spec)
  const samples = fieldPoints(spec)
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
      const hidden = hides(seat, [...targets.map(({ position }) => position), ...samples])
      const behindPeople = samples.filter((_, index) => hidden[targets.length + index])
      const behindVenue = hiddenByVenue(
        seat.position,
        [...targets.map(({ position }) => position), ...behindPeople],
        venue,
      )
      const onlyPeople = behindPeople.filter((_, index) => !behindVenue[targets.length + index])
      return {
        seatId: seat.id,
        occupancy,
        targets: targets.map(({ id, label }, index) => ({
          id,
          label,
          hiddenBy: behindVenue[index] ? 'venue' : hidden[index] ? 'people' : null,
        })),
        fieldHidden: onlyPeople.length / samples.length,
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
