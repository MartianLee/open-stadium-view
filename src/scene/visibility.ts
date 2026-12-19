import { type Mesh, Raycaster, Vector3 } from 'three'
import type { Target, TargetId } from '../domain/targets'
import type { Vec3 } from '../domain/types'

const EPSILON = 0.001

/** Returns the ID of the first obstacle between the eye and the target. */
export function findBlocker(eye: Vec3, target: Vec3, obstacleMeshes: Mesh[]): string | null {
  for (const mesh of obstacleMeshes) mesh.updateWorldMatrix(true, false)
  const origin = new Vector3(...eye)
  const direction = new Vector3(...target).sub(origin)
  const distance = direction.length()
  const raycaster = new Raycaster(origin, direction.normalize(), EPSILON, distance - EPSILON)
  return raycaster.intersectObjects(obstacleMeshes, false)[0]?.object.name ?? null
}

export interface TargetVisibility {
  targetId: TargetId
  obstacleId: string | null
}

export function checkVisibility(
  eye: Vec3,
  targets: Target[],
  obstacleMeshes: Mesh[],
): TargetVisibility[] {
  return targets.map(({ id, position }) => ({
    targetId: id,
    obstacleId: findBlocker(eye, position, obstacleMeshes),
  }))
}
