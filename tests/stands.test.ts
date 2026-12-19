import { Matrix4, Raycaster, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'
import { createStadium } from '../src/scene/createStadium'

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
