import type { TierSpec } from '../src/domain/types'
import { Matrix4, Raycaster, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { bellCentre } from '../src/data/bellCentre'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'
import { createStadium } from '../src/scene/createStadium'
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
  const position = createStand(tier).geometry.getAttribute('position')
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

it.each([bellCentre.tiers[2], bellCentre.tiers[1], { ...bellCentre.tiers[2], rows: 1 }])(
  'a floating stand of $rows rows is at least 0.2 m thick under every step',
  (tier) => {
    const stand = createStand(tier)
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
