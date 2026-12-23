import type { TierSpec } from '../src/domain/types'
import { Matrix4, Raycaster, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { bellCentre } from '../src/data/bellCentre'
import { localStadium } from '../src/data/localStadium'
import { oval } from '../src/data/oval'
import { tottenhamHotspur } from '../src/data/tottenhamHotspur'
import { generateSeats } from '../src/domain/generateSeats'
import { createStadium } from '../src/scene/createStadium'
import { groundedFrom, planPoint } from '../src/domain/plan'
import { createStand } from '../src/scene/stands'

const seats = generateSeats(oval)
const { group, seatMesh, standMeshes } = createStadium(oval, seats)
group.updateMatrixWorld(true)

const down = new Vector3(0, -1, 0)
const topBelow = (x: number, z: number) =>
  new Raycaster(new Vector3(x, 50, z), down).intersectObjects(standMeshes)[0]?.point.y

describe('stepped stands', () => {
  it.each([1, 8])('the floor of row %s is 1.2 below the eye', (row) => {
    for (const seat of seats.filter((item) => item.row === row && item.seat === 6)) {
      const [x, y, z] = seat.position
      expect(topBelow(x, z)).toBeCloseTo(y - 1.2)
    }
  })

  it("the floor of the row behind does not cover the seat's corners", () => {
    seatMesh.geometry.computeBoundingBox()
    const { min, max } = seatMesh.geometry.boundingBox!
    const matrix = new Matrix4()
    seats.forEach((seat, index) => {
      if (![1, 4, 8].includes(seat.row) || ![1, 6, 11].includes(seat.seat)) return
      seatMesh.getMatrixAt(index, matrix)
      for (const x of [min.x, max.x]) {
        const corner = new Vector3(x, min.y, max.z).applyMatrix4(matrix)
        expect(topBelow(corner.x, corner.z) ?? 0).toBeLessThan(seat.position[1] - 1.2 + 0.01)
      }
    })
  })
})

it('a deep stand around a tight corner stays round, so its back rows do not leave the seats floating', () => {
  const tier: TierSpec = {
    id: 'corner',
    plan: { kind: 'roundedRect', halfX: 58, halfZ: 42, cornerRadius: 5 },
    arc: { from: 0, to: 0.5 },
    sections: ['A'],
    sectionFill: 0.9,
    seating: { kind: 'pitch', pitch: 0.5 },
    rows: 60,
    rowDepth: 0.8,
    baseHeight: 1,
    rise: 0.5,
    eyeHeight: 1.2,
    underside: 'ground',
  }
  const position = createStand(tier, [tier]).geometry.getAttribute('position')
  const profile = 60 * 2 + 2
  // Compare the middle of each edge along the last row with the true curve around the corner's center.
  const errors: number[] = []
  for (let i = 60 * 2 - 1; i + profile < position.count; i += profile) {
    const [x, z] = [position.getX(i) + position.getX(i + profile), position.getZ(i) + position.getZ(i + profile)]
    if (x / 2 > 53 && z / 2 > 37) errors.push(5 + 59.5 * 0.8 - Math.hypot(x / 2 - 53, z / 2 - 37))
  }
  expect(errors.length).toBeGreaterThan(0)
  expect(Math.max(...errors)).toBeLessThan(0.1)
})

// A lower level that reaches farther out than the given one.
const below = (tier: TierSpec): TierSpec => ({ ...tier, baseHeight: 1, rise: 0.1, rows: tier.rows + 5, underside: 'ground' })

it.each([bellCentre.tiers[2], bellCentre.tiers[1], { ...bellCentre.tiers[2], rows: 1 }])(
  'the part of a stand of $rows rows above the level below is at least 0.2 m thick under every step',
  (tier) => {
    const stand = createStand(tier, [tier, below(tier)])
    const { halfZ } = tier.plan as { halfZ: number }
    for (let row = 0; row < tier.rows; row++) {
      for (const side of [-0.49, 0, 0.49]) {
        const from = new Vector3(0.1, 100, halfZ + (row + side) * tier.rowDepth)
        const [top, bottom, ...rest] = new Raycaster(from, down).intersectObject(stand)
        expect(rest).toEqual([])
        expect(top.point.y).toBeCloseTo(tier.baseHeight + row * tier.rise)
        expect(top.point.y - bottom.point.y).toBeGreaterThan(0.199)
      }
    }
  },
)

describe('groundedFrom', () => {
  const from = ({ tiers }: { tiers: TierSpec[] }, id: string) =>
    groundedFrom(tiers.find((tier) => tier.id === id)!, tiers)

  it('starts right behind the level below, so it leaves the rows under the overhang free', () => {
    // Level 1 is 24 m deep, and levels 2, 3 and 4 start 18, 22 and 26 m behind its front.
    expect(from(tottenhamHotspur, '2E')).toBeCloseTo(24 - 18.4)
    expect(from(tottenhamHotspur, '3E')).toBeCloseTo(26 - 22.4)
    expect(from(tottenhamHotspur, '4E')).toBeCloseTo(29.2 - 26.4)
  })

  it('is the whole stand when nothing is below, and none of it when a lower level reaches farther out', () => {
    const [tier] = bellCentre.tiers.slice(-1)
    expect(groundedFrom(tier, [tier])).toBe(-tier.rowDepth / 2)
    expect(groundedFrom(tier, [tier, below(tier)])).toBeNull()
  })

  it('leaves only the suites of Chase Center without a wall of their own', async () => {
    const floating: string[] = []
    for (const { id } of localStadium.list()) {
      const { spec } = await localStadium.load(id)
      for (const tier of spec.tiers) {
        if (tier.underside === 'slab' && groundedFrom(tier, spec.tiers) === null) floating.push(`${id} ${tier.id}`)
      }
    }
    expect(floating).toEqual(['chase-center S'])
  })
})

describe.each(['from', 'to'] as const)('a stand whose %s end slopes back', (end) => {
  const tier: TierSpec = {
    id: 'sloped',
    plan: { kind: 'roundedRect', halfX: 58, halfZ: 42, cornerRadius: 5 },
    arc: { from: 0.02, to: 0.12 },
    sections: ['A', 'B'],
    sectionFill: 0.9,
    seating: { kind: 'pitch', pitch: 0.5 },
    rows: 20,
    rowDepth: 0.8,
    baseHeight: 1,
    rise: 0.5,
    eyeHeight: 1.2,
    underside: 'ground',
    trim: { end, row: 8, share: 0.5 },
  }
  const stand = createStand(tier, [tier])
  const own = generateSeats({ ...oval, tiers: [tier] })
  const [outer, inner] = end === 'from' ? ['A', 'B'] : ['B', 'A']
  const row = (section: string, number: number) => own.filter((seat) => seat.section === section && seat.row === number)

  it('loses seats only behind the given row and only in the outer section', () => {
    expect(row(outer, 8)).toHaveLength(row(inner, 8).length)
    expect(row(outer, 14).length).toBeLessThan(row(outer, 8).length)
    expect(row(outer, 20)).toHaveLength(Math.floor(row(inner, 20).length / 2))
  })

  it('keeps a floor under every seat and nothing beyond the slope', () => {
    for (const { position: [x, y, z] } of own) {
      const hit = new Raycaster(new Vector3(x, 50, z), down).intersectObject(stand)[0]
      expect(hit?.point.y).toBeCloseTo(y - 1.2)
    }
    const { from, to } = tier.arc
    const { x, z } = planPoint(tier.plan, end === 'from' ? from + 0.01 : to - 0.01, 19 * tier.rowDepth)
    expect(new Raycaster(new Vector3(x, 50, z), down).intersectObject(stand)).toEqual([])
  })

  it('is closed along the slope', () => {
    const { from, to } = tier.arc
    const turn = end === 'from' ? from + 0.01 : to - 0.01
    const middle = planPoint(tier.plan, (from + to) / 2, 19 * tier.rowDepth)
    const outside = planPoint(tier.plan, turn, 19 * tier.rowDepth)
    for (const height of [0.5, 3, 8]) {
      const origin = new Vector3(outside.x, height, outside.z)
      const direction = new Vector3(middle.x - outside.x, 0, middle.z - outside.z).normalize()
      expect(new Raycaster(origin, direction, 0, 12).intersectObject(stand).length).toBeGreaterThan(0)
    }
  })
})
