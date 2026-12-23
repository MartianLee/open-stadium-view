import { type InstancedMesh, Matrix4, Mesh, Raycaster, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { bellCentre } from '../src/data/bellCentre'
import { jamsilBaseball } from '../src/data/jamsilBaseball'
import { kokugikan } from '../src/data/kokugikan'
import { michiganStadium } from '../src/data/michiganStadium'
import { oval } from '../src/data/oval'
import { tottenhamHotspur } from '../src/data/tottenhamHotspur'
import type { OccupancyId } from '../src/domain/crowd'
import { sampleField } from '../src/domain/field'
import { generateSeats } from '../src/domain/generateSeats'
import type { Seat, StadiumSpec, Vec3 } from '../src/domain/types'
import { createCrowd } from '../src/scene/crowd'
import { createStadium } from '../src/scene/createStadium'
import { createSpectator } from '../src/scene/spectators'
import { hiddenByStands } from '../src/scene/standSight'
import { createStand } from '../src/scene/stands'
import { findBlocker } from '../src/scene/visibility'

type Crowd = ReturnType<typeof createCrowd>

const seats = generateSeats(oval)
const seatOf = (id: string, list = seats) => list.find((seat) => seat.id === id)!

const bodies = ({ group }: Crowd) =>
  group.children.filter(({ name }) => name.endsWith('bodies')) as InstancedMesh[]
const keyOf = ({ position }: Seat) => position.map((value) => Math.fround(value).toFixed(3)).join()

/** Eye positions of everyone drawn, and how often each is drawn. */
function drawn(crowd: Crowd) {
  const people = new Map<string, number>()
  const matrix = new Matrix4()
  const position = new Vector3()
  for (const mesh of bodies(crowd)) {
    for (let index = 0; index < mesh.count; index++) {
      mesh.getMatrixAt(index, matrix)
      if (matrix.determinant() === 0) continue // Shrunk to a point
      position.setFromMatrixPosition(matrix)
      const key = position.toArray().map((value) => value.toFixed(3)).join()
      people.set(key, (people.get(key) ?? 0) + 1)
    }
  }
  return people
}

/** The example with one kind of stand all around. */
const withTier = (change: Partial<StadiumSpec['tiers'][number]>): StadiumSpec => ({
  ...oval,
  tiers: oval.tiers.map((tier) => ({ ...tier, ...change })),
})
const report = (spec: StadiumSpec, id: string, occupancy: OccupancyId) => {
  const list = generateSeats(spec)
  return createCrowd(spec, list).show(seatOf(id, list), occupancy)!
}

describe('createCrowd', () => {
  it('draws nobody when empty', () => {
    const crowd = createCrowd(oval, seats)
    expect(crowd.show(seatOf('oval-A-3-6'), 'empty')).toBeNull()
    expect(crowd.group.visible).toBe(false)
  })

  it('fills every seat but the own one when full, each once', () => {
    const crowd = createCrowd(oval, seats)
    const own = seatOf('oval-A-3-6')
    crowd.show(own, 'full')
    const people = drawn(crowd)
    expect(crowd.group.visible).toBe(true)
    expect(people.size).toBe(seats.length - 1)
    expect(new Set(people.values())).toEqual(new Set([1]))
    expect(people.has(keyOf(own))).toBe(false)
  })

  it('moves nobody else when stepping to the next seat or changing the occupancy', () => {
    const crowd = createCrowd(oval, seats)
    const [first, second] = [seatOf('oval-A-5-5'), seatOf('oval-A-5-6')]
    crowd.show(first, '80')
    const before = drawn(crowd)
    crowd.show(second, '80')
    const after = drawn(crowd)
    const own = [keyOf(first), keyOf(second)]
    const others = (people: Map<string, number>) =>
      [...people.keys()].filter((key) => !own.includes(key)).sort()
    expect(others(after)).toEqual(others(before))
    expect(after.has(own[1])).toBe(false)

    crowd.show(second, '30')
    const few = drawn(crowd)
    expect(few.size).toBeLessThan(after.size)
    expect([...few.keys()].every((key) => after.has(key))).toBe(true)
  })

  it('agrees with a ray cast against everything that is drawn', () => {
    // Low enough that people hide part of the field, and with two eye heights in one venue.
    const [tier] = withTier({ rise: 0.05 }).tiers
    const half = tier.sections.length / 2
    const spec: StadiumSpec = {
      ...oval,
      tiers: [
        { ...tier, arc: { from: 0, to: 0.5 }, sections: tier.sections.slice(0, half) },
        { ...tier, id: 'mats', eyeHeight: 0.8, arc: { from: 0.5, to: 1 }, sections: tier.sections.slice(half) },
      ],
    }
    const list = generateSeats(spec)
    const crowd = createCrowd(spec, list)
    const samples = sampleField(spec, 40).map(([x, z]): Vec3 => [x, 0, z])
    const all: boolean[] = []
    for (const id of ['oval-A-2-6', 'oval-C-4-9', 'oval-K-6-3']) {
      const seat = seatOf(id, list)
      crowd.show(seat, '80')
      // Three.js would reuse the bounds it measured for the seat before.
      for (const mesh of crowd.group.children as InstancedMesh[]) mesh.boundingSphere = null
      const eye = new Vector3(...seat.position)
      const expected = samples.map((point) => {
        const way = new Vector3(...point).sub(eye)
        const ray = new Raycaster(eye, way.clone().normalize(), 0.001, way.length() - 0.001)
        return ray.intersectObjects(crowd.group.children, false).length > 0
      })
      expect(crowd.hides(seat, samples), id).toEqual(expected)
      all.push(...expected)
    }
    expect(new Set(all).size).toBe(2)
  })
})

describe('what people hide', () => {
  it('a person straight in front hides the center on flat rows but not in a steep stand', () => {
    const flat = report(withTier({ rise: 0 }), 'oval-A-4-6', 'full')
    const steep = report(withTier({ rise: 0.6 }), 'oval-A-4-6', 'full')
    expect(flat.targets[0]).toMatchObject({ id: 'center', hiddenBy: 'people' })
    expect(steep.targets.map(({ hiddenBy }) => hiddenBy)).toEqual([null, null, null])
    expect(flat.fieldHidden).toBeGreaterThan(0.1)
    expect(steep.fieldHidden).toBe(0)
  })

  it('nobody hides the center from the first row', () => {
    expect(report(oval, 'oval-E-1-6', 'full').targets[0].hiddenBy).toBeNull()
  })

  it('more people hide more', () => {
    const spec = withTier({ rise: 0.05 })
    expect(report(spec, 'oval-A-6-6', '30').fieldHidden).toBeLessThan(
      report(spec, 'oval-A-6-6', 'full').fieldHidden,
    )
  })

  it('the hidden share hardly changes with more sample points', () => {
    const list = generateSeats(michiganStadium)
    const crowd = createCrowd(michiganStadium, list)
    const many = sampleField(michiganStadium, 5000).map(([x, z]): Vec3 => [x, 0, z])
    for (const index of [500, 20000, 50000, 90000]) {
      const shown = crowd.show(list[index], '80')!
      const hidden = crowd.hides(list[index], many).filter(Boolean).length / many.length
      expect(Math.abs(shown.fieldHidden - hidden), list[index].id).toBeLessThan(0.03)
    }
  })
})

it('measures the hidden share on the raised ring in a sumo hall, not on the ground below it', () => {
  const list = generateSeats(kokugikan)
  const crowd = createCrowd(kokugikan, list)
  const ring = sampleField(kokugikan, 600).map(([x, z]): Vec3 => [x, 0.55, z])
  const box = list.filter(({ section, row }) => section.startsWith('Box') && row > 4)
  for (const seat of [box[0], box[900], box[3000]]) {
    const shown = crowd.show(seat, 'full')!
    expect(shown.fieldHidden, seat.id).toBe(crowd.hides(seat, ring).filter(Boolean).length / ring.length)
  }
})

describe('people and stands together', () => {
  // Rays against a whole stand are slow, so these take a few seats high up in a deep level.
  // Without the sloped ends of the south stand, the side stands hide part of the pitch from its ends.
  const spec = { ...tottenhamHotspur, tiers: tottenhamHotspur.tiers.map((tier) => ({ ...tier, trim: undefined })) }
  const list = generateSeats(spec)
  const stands = spec.tiers.map((tier) => createStand(tier, spec.tiers))
  const none = { obstacleMeshes: [], barrierMeshes: [] }
  const high = [seatOf('tottenham-hotspur-1SW1-61-1', list), ...[0.4, 0.8].map((at) => list[Math.floor(list.length * at)])]

  it('finds what a stand hides like a test against all of its faces', () => {
    const points = sampleField(spec, 40).map(([x, z]): Vec3 => [x, 0, z])
    const all: boolean[] = []
    for (const { id, position } of high) {
      const expected = points.map((point) => findBlocker(position, point, stands) !== null)
      expect(hiddenByStands(position, points, stands), id).toEqual(expected)
      all.push(...expected)
    }
    expect(new Set(all).size).toBe(2)
  })

  it('does not blame people for what a stand hides anyway', () => {
    const [seat] = high
    const alone = createCrowd(spec, list).show(seat, 'full')!.fieldHidden
    const { fieldHidden } = createCrowd(spec, list, { ...none, standMeshes: stands }).show(seat, 'full')!
    expect(fieldHidden).toBeGreaterThan(0)
    expect(fieldHidden).toBeLessThan(alone / 2)
  })

  it('names the venue and not people when a stand hides a target', () => {
    const seat = seatOf('tottenham-hotspur-1SW1-45-1', list)
    const [, north] = createCrowd(spec, list, { ...none, standMeshes: stands }).show(seat, 'full')!.targets
    expect(findBlocker(seat.position, [52.5, 1.22, 0], stands)).toBe('stand-4W')
    expect(north).toMatchObject({ id: 'goal-east', hiddenBy: 'venue' })
  })
})

it.each([
  [bellCentre, 'bell-centre-Red1-2-2', 'boards'],
  [jamsilBaseball, 'jamsil-baseball-Left6-13-5', 'fence'],
] as const)('does not blame people for the field that the edge of $name hides', (spec, id, name) => {
  const list = generateSeats(spec)
  const seat = seatOf(id, list)
  const stadium = createStadium(spec, list)
  const { standMeshes, barrierMeshes } = stadium
  expect(new Set(barrierMeshes.map((mesh) => mesh.name))).toEqual(new Set([name]))
  const without = createCrowd(spec, list, { ...stadium, barrierMeshes: [] }).show(seat, 'full')!.fieldHidden
  const crowd = createCrowd(spec, list, stadium)
  const { fieldHidden } = crowd.show(seat, 'full')!
  const points = sampleField(spec, 600).map(([x, z]): Vec3 => [x, 0, z])
  const people = crowd.hides(seat, points)
  const expected = points.filter(
    (point, index) => people[index] && findBlocker(seat.position, point, [...standMeshes, ...barrierMeshes]) === null,
  )
  expect(fieldHidden).toBeCloseTo(expected.length / points.length)
  expect(fieldHidden).toBeLessThan(without)
}, 60_000)

// The tightest rows on chairs, and people sitting on the floor as in a sumo arena.
const ROWS = [
  { posture: 'on a seat', eyeHeight: 1.2, rowDepth: 0.7, pitch: 0.457, rise: 0.212 },
  { posture: 'on the floor', eyeHeight: 0.8, rowDepth: 0.65, pitch: 0.65, rise: 0.15 },
]
const FIGURES = ROWS.flatMap((row) => [true, false].map((detailed) => ({ ...row, detailed })))

describe.each(FIGURES)(
  'figure $posture, detailed: $detailed',
  ({ detailed, eyeHeight, rowDepth, pitch, rise }) => {
    const { skin: head, hair, clothes: body } = createSpectator(detailed, eyeHeight)
    head.computeBoundingBox()
    const headBox = head.boundingBox!.clone()
    if (hair) {
      hair.computeBoundingBox()
      headBox.union(hair.boundingBox!)
    }
    body.computeBoundingBox()
    const box = headBox.clone().union(body.boundingBox!)

    it('has its eyes at the eye position, the crown 0.12 m above it and its lowest point on the floor', () => {
      expect(box.max.y).toBeCloseTo(0.12)
      // -Z is the way the seat faces, so the head is behind the eyes.
      expect(headBox.min.z).toBeCloseTo(0)
      expect(headBox.max.z).toBeCloseTo(0.2)
      expect(box.min.y).toBeCloseTo(-eyeHeight)
    })

    it('stays inside its own seat and row, above the floor of the stand', () => {
      expect(box.max.x - box.min.x).toBeLessThan(pitch)
      const [tier] = withTier({ eyeHeight, rowDepth, rise }).tiers
      const stand = createStand(tier, [tier])
      const seat = generateSeats({ ...oval, tiers: [tier] }).find(({ id }) => id === 'oval-A-5-6')!
      for (const z of [box.min.z, box.max.z]) {
        expect(Math.abs(z)).toBeLessThan(rowDepth / 2)
        const [x, y, eyeZ] = seat.position
        const down = new Raycaster(new Vector3(x, y, eyeZ + z), new Vector3(0, -1, 0))
        expect(down.intersectObject(stand)[0].distance).toBeCloseTo(eyeHeight, 2)
      }
    })

    it('is hit by rays from every side', () => {
      const parts = [head, body].map((geometry) => new Mesh(geometry))
      for (const [part, y] of [[parts[0], 0], [parts[1], -0.4]] as const) {
        for (let turn = 0; turn < 8; turn++) {
          const from = new Vector3(Math.sin((turn * Math.PI) / 4), 0, Math.cos((turn * Math.PI) / 4))
          const start = new Vector3(0, y, 0.1).addScaledVector(from, 2)
          const hit = new Raycaster(start, from.clone().negate()).intersectObject(part)[0]
          expect(hit.distance).toBeLessThan(2)
        }
      }
    })
  },
)

it('the detailed figure has hair on top and behind, but not over the face, ears or neck', () => {
  const { skin, hair, clothes } = createSpectator(true, 1.2)
  const parts = { skin, hair: hair!, clothes }
  const meshes = Object.entries(parts).map(([name, geometry]) => Object.assign(new Mesh(geometry), { name }))
  const seen = (from: [number, number, number], to: [number, number, number]) => {
    const start = new Vector3(...from)
    const way = new Vector3(...to).sub(start).normalize()
    return new Raycaster(start, way).intersectObjects(meshes)[0]?.object.name
  }
  expect(seen([0, 2, 0.1], [0, 0, 0.1])).toBe('hair')
  expect(seen([0, 0.02, 2], [0, 0.02, 0])).toBe('hair')
  expect(seen([0, 0, -2], [0, 0, 0])).toBe('skin')
  expect(seen([2, -0.012, 0.11], [0, -0.012, 0.11])).toBe('skin')
  expect(seen([0, -0.13, 2], [0, -0.13, 0])).toBe('skin')
  expect(seen([0, -0.3, 2], [0, -0.3, 0])).toBe('clothes')
})
