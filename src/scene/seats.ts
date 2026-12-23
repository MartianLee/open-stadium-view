import { BoxGeometry, InstancedMesh, MeshLambertMaterial, Object3D } from 'three'
import { seatSpacing } from '../domain/plan'
import type { Seat, StadiumSpec } from '../domain/types'

const SEAT_HEIGHT = 0.8
const BELOW_EYE = 0.4 // Keeps the seat below the eye where people sit on the floor
const MAX_WIDTH = 0.8
const MAX_DEPTH = 0.55

/** Groups seats into one mesh. seatIds[instanceId] is the seat ID of that instance. */
export function createSeatMesh(spec: StadiumSpec, seats: Seat[]) {
  const mesh = new InstancedMesh(
    new BoxGeometry(1, 1, 1),
    new MeshLambertMaterial({ color: 0x3f7fd1 }),
    seats.length,
  )
  mesh.name = 'seats'

  // Seat pitch and row depth differ by level, so size the boxes per level.
  const bySection = new Map(
    spec.tiers.flatMap((tier) => {
      const width = Math.min(MAX_WIDTH, seatSpacing(tier) * 0.85)
      const depth = Math.min(MAX_DEPTH, tier.rowDepth * 0.65)
      return tier.sections.map((section) => [
        section,
        { width, depth, height: Math.min(SEAT_HEIGHT, tier.eyeHeight - BELOW_EYE), eyeHeight: tier.eyeHeight },
      ] as const)
    }),
  )

  const placement = new Object3D()
  seats.forEach((seat, index) => {
    const shape = bySection.get(seat.section)
    if (!shape) throw new Error(`No level contains section ${seat.section}.`)
    const [x, eyeY, z] = seat.position
    placement.position.set(x, eyeY - shape.eyeHeight + shape.height / 2, z)
    placement.rotation.y = seat.yaw
    placement.scale.set(shape.width, shape.height, shape.depth)
    placement.updateMatrix()
    mesh.setMatrixAt(index, placement.matrix)
  })
  mesh.instanceMatrix.needsUpdate = true
  mesh.computeBoundingSphere()

  return { mesh, seatIds: seats.map((seat) => seat.id) }
}
