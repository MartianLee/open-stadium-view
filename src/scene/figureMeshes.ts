import { InstancedBufferAttribute, InstancedMesh, type MeshLambertMaterial } from 'three'
import type { Spectator } from './spectators'

/** One kind of figure for many people. All parts share one list of positions, uploaded once. */
export function createFigureMeshes(
  name: string,
  parts: Spectator,
  material: MeshLambertMaterial,
  size: number,
) {
  const heads = new InstancedMesh(parts.skin, material, size)
  const bodies = new InstancedMesh(parts.clothes, material, size)
  const hairs = parts.hair && new InstancedMesh(parts.hair, material, size)
  heads.name = `${name}-heads`
  bodies.name = `${name}-bodies`
  const colors = () => new InstancedBufferAttribute(new Float32Array(size * 3), 3)
  const skin = (heads.instanceColor = colors())
  const clothes = (bodies.instanceColor = colors())
  const hair = hairs && (hairs.instanceColor = colors())
  const meshes = [heads, bodies]
  if (hairs) {
    hairs.name = `${name}-hair`
    meshes.push(hairs)
  }
  for (const mesh of meshes) mesh.instanceMatrix = heads.instanceMatrix
  // People surround the viewer, and their bounds would have to be measured again at every step.
  for (const mesh of meshes) mesh.frustumCulled = false

  return {
    meshes,
    geometries: meshes.map(({ geometry }) => geometry),
    matrices: heads.instanceMatrix,
    skin,
    clothes,
    hair, // null when the figure has no separate hair
    setCount(count: number) {
      for (const mesh of meshes) mesh.count = count
    },
    dispose() {
      for (const mesh of meshes) {
        mesh.dispose()
        mesh.geometry.dispose()
      }
    },
  }
}
