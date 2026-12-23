import { Matrix4, Mesh, Raycaster, Vector3 } from 'three'
import { beforeAll, describe, expect, it } from 'vitest'
import { generateSeats } from '../src/domain/generateSeats'
import { insideField } from '../src/domain/field'
import { arcAt, groundedFrom, planPoint } from '../src/domain/plan'
import { getTargets } from '../src/domain/targets'
import type { Seat, StadiumSpec } from '../src/domain/types'
import { createStadium } from '../src/scene/createStadium'
import { createSeatMesh } from '../src/scene/seats'
import { findBlocker } from '../src/scene/visibility'

interface Expectation {
  capacity: number // Seat count confirmed by a document
  tolerance: number // Allowed relative error
}

const SAMPLE_SIZE = 300

/** Checks the conditions every venue model must meet. */
export function describeVenue(spec: StadiumSpec, { capacity, tolerance }: Expectation) {
  describe(`${spec.name} model`, () => {
    let seats: Seat[]
    let sample: Seat[]
    let stands: Mesh[]
    const eyeHeights = new Map(
      spec.tiers.flatMap((tier) => tier.sections.map((section) => [section, tier.eyeHeight])),
    )

    beforeAll(() => {
      seats = generateSeats(spec)
      const stadium = createStadium(spec, seats)
      stadium.group.updateMatrixWorld(true)
      stands = stadium.standMeshes
      // Sample each level evenly, but always include its first and last rows.
      sample = spec.tiers.flatMap((tier) => {
        const own = seats.filter((seat) => tier.sections.includes(seat.section))
        const step = Math.max(1, Math.floor((own.length * spec.tiers.length) / SAMPLE_SIZE))
        const edges = own.filter(
          ({ row, seat }) => (row === 1 || row === tier.rows) && seat === 1,
        )
        return [...own.filter((_, index) => index % step === 0), ...edges]
      })
    })

    it('the seat count is close to the confirmed capacity', () => {
      expect(Math.abs(seats.length - capacity) / capacity).toBeLessThanOrEqual(tolerance)
    })

    it('section names and seat IDs are unique and coordinates are valid', () => {
      const sections = spec.tiers.flatMap((tier) => tier.sections)
      expect(new Set(sections).size).toBe(sections.length)
      expect(new Set(seats.map((seat) => seat.id)).size).toBe(seats.length)
      expect(seats.every((seat) => seat.position.every(Number.isFinite))).toBe(true)
    })

    it('neighboring seats in a row are at least 0.4 m apart', () => {
      const tight = seats.filter((seat, index) => {
        const next = seats[index + 1]
        if (next?.section !== seat.section || next.row !== seat.row) return false
        const [x, , z] = seat.position
        const [nextX, , nextZ] = next.position
        return Math.hypot(nextX - x, nextZ - z) < 0.4
      })
      expect(tight.map((seat) => seat.id)).toEqual([])
    })

    it('neighboring seats in a row do not run into each other, not even where the row bends', () => {
      const { mesh } = createSeatMesh(spec, seats)
      const [a, b] = [new Matrix4(), new Matrix4()]
      // Width and depth axes of a seat as seen from above, each half as long as the seat.
      const axes = ({ elements: e }: Matrix4) => [[e[0] / 2, e[2] / 2], [e[8] / 2, e[10] / 2]]
      const overlapping = seats.filter((seat, index) => {
        const next = seats[index + 1]
        if (next?.section !== seat.section || next.row !== seat.row || next.yaw === seat.yaw) return false
        mesh.getMatrixAt(index, a)
        mesh.getMatrixAt(index + 1, b)
        const [own, other] = [axes(a), axes(b)]
        const [dx, dz] = [b.elements[12] - a.elements[12], b.elements[14] - a.elements[14]]
        // Two rectangles are apart if they are apart along one of their axes.
        return [...own, ...other].every(([x, z]) => {
          const reach = [...own, ...other].reduce((sum, [u, w]) => sum + Math.abs(u * x + w * z), 0)
          return Math.abs(dx * x + dz * z) < reach - 1e-6
        })
      })
      expect(overlapping.map((seat) => seat.id)).toEqual([])
    })

    it('seats are outside the field', () => {
      const inside = seats.filter(({ position: [x, , z] }) => insideField(spec, x, z))
      expect(inside.map((seat) => seat.id)).toEqual([])
    })

    it("the seat's own row floor is below the eye, with at least 1 m of space overhead", () => {
      const down = new Vector3(0, -1, 0)
      const up = new Vector3(0, 1, 0)
      const bad = sample.filter((seat) => {
        const eye = new Vector3(...seat.position)
        const floor = new Raycaster(eye, down).intersectObjects(stands, false)[0]?.distance
        const ceiling = new Raycaster(eye, up, 0, 1).intersectObjects(stands, false).length
        return Math.abs((floor ?? 0) - eyeHeights.get(seat.section)!) > 0.02 || ceiling > 0
      })
      expect(bad.map((seat) => seat.id)).toEqual([])
    })

    it('every level has its own wall down to the ground, so none floats', () => {
      const open = spec.tiers.flatMap((tier, index) => {
        // Nothing to fill where a lower level reaches farther out. tests/stands.test.ts lists those levels.
        if (tier.underside === 'slab' && groundedFrom(tier, spec.tiers) === null) return []
        const { from, to } = arcAt(tier, tier.rows * tier.rowDepth) // A sloped end is shortest at the back.
        return [0.02, 0.3, 0.5, 0.7, 0.98].flatMap((share) => {
          const turn = from + (to - from) * share
          const back = (tier.rows - 0.5) * tier.rowDepth
          const outside = planPoint(tier.plan, turn, back + 60)
          const inside = planPoint(tier.plan, turn, back - tier.rowDepth / 2)
          const inward = new Vector3(inside.x - outside.x, 0, inside.z - outside.z)
          const distance = inward.length()
          inward.normalize()
          const floor = tier.baseHeight + (tier.rows - 1) * tier.rise
          return [floor * 0.1, floor * 0.5]
            .filter((height) => {
              const origin = new Vector3(outside.x, height, outside.z)
              return !new Raycaster(origin, inward, 0, distance).intersectObject(stands[index], false).length
            })
            .map((height) => `${tier.id} at ${share}, height ${height}`)
        })
      })
      expect(open).toEqual([])
    })

    it('the stands do not hide the three targets', () => {
      const targets = getTargets(spec)
      const blocked = sample.flatMap((seat) =>
        targets
          .filter(({ position }) => findBlocker(seat.position, position, stands) !== null)
          .map(({ id }) => `${seat.id}:${id}`),
      )
      expect(blocked).toEqual([])
    })
  })
}
