import { CircleGeometry, Group, Mesh, MeshLambertMaterial } from 'three'
import { stadiumExtent } from '../domain/plan'
import { placePlayers } from '../domain/players'
import type { Seat, StadiumSpec } from '../domain/types'
import { createField } from './field'
import { createObstacleMeshes } from './obstacles'
import { createPlayerFigures } from './players'
import { createSeatMesh } from './seats'
import { createStand } from './stands'

/** Player placement is set once when the scene is created and lasts until the scene is gone. */
export function createStadium(
  spec: StadiumSpec,
  seats: Seat[],
  playerSeed = Math.floor(Math.random() * 2 ** 32),
) {
  const group = new Group()
  const { surface, goals } = createField(spec)
  const { mesh: seatMesh, seatIds } = createSeatMesh(spec, seats)
  const standMeshes = spec.tiers.map((tier) => createStand(tier, spec.tiers))
  const obstacleMeshes = createObstacleMeshes(spec.obstacles)
  // Objects that hide seats in the overview. The view check uses only obstacleMeshes.
  // The scoreboard is see-through in the overview, so leave it out and let seats behind it be picked.
  // Players only help judge size, so they belong to neither list.
  const solidObstacles = obstacleMeshes.filter((_, i) => spec.obstacles[i].kind !== 'scoreboard')
  const pickOccluders = [...standMeshes, ...solidObstacles, ...goals]
  // The parts of the field's edge that hide the field behind them. They never change the verdict.
  const barrierMeshes = goals.flatMap(({ children }) =>
    children.filter((child): child is Mesh => child.name === 'boards' || child.name === 'fence'),
  )
  const players = createPlayerFigures(placePlayers(spec, playerSeed))
  group.add(createGround(spec), surface, players, seatMesh)
  group.add(...standMeshes, ...obstacleMeshes, ...goals)

  return { group, seatMesh, seatIds, standMeshes, obstacleMeshes, barrierMeshes, pickOccluders }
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
