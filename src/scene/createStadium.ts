import { CircleGeometry, Group, Mesh, MeshLambertMaterial } from 'three'
import { stadiumExtent } from '../domain/plan'
import type { Seat, StadiumSpec } from '../domain/types'
import { createField } from './field'
import { createObstacleMeshes } from './obstacles'
import { createSeatMesh } from './seats'
import { createStand } from './stands'

export function createStadium(spec: StadiumSpec, seats: Seat[]) {
  const group = new Group()
  const { surface, goals } = createField(spec)
  const { mesh: seatMesh, seatIds } = createSeatMesh(spec, seats)
  const standMeshes = spec.tiers.map(createStand)
  const obstacleMeshes = createObstacleMeshes(spec.obstacles)
  // 화면에서 좌석을 가릴 수 있는 물체다. 시야 판정에는 obstacleMeshes만 쓴다.
  const pickOccluders = [...standMeshes, ...obstacleMeshes, ...goals]
  group.add(createGround(spec), surface, seatMesh, ...pickOccluders)

  return { group, seatMesh, seatIds, standMeshes, obstacleMeshes, pickOccluders }
}

function createGround(spec: StadiumSpec) {
  const ground = new Mesh(
    new CircleGeometry(stadiumExtent(spec).radius + 6, 96),
    new MeshLambertMaterial({ color: 0x59616b }),
  )
  ground.name = 'ground'
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -0.1
  return ground
}
