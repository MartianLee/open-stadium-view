import { BoxGeometry, Mesh, MeshLambertMaterial } from 'three'
import type { Obstacle } from '../domain/types'

const KIND_LABEL: Record<Obstacle['kind'], string> = {
  rail: 'rail',
  pillar: 'pillar',
  scoreboard: 'scoreboard',
}

export const obstacleName = ({ kind, id }: Obstacle) => `${KIND_LABEL[kind]} ${id}`

/** Meshes shared by the display and the view check. mesh.name is the obstacle ID. */
export function createObstacleMeshes(obstacles: Obstacle[]): Mesh[] {
  return obstacles.map(({ id, kind, center, size }) => {
    const mesh = new Mesh(
      new BoxGeometry(...size),
      new MeshLambertMaterial({ color: kind === 'scoreboard' ? 0x2b3440 : 0xd9822b }),
    )
    mesh.name = id
    mesh.position.set(...center)
    return mesh
  })
}
