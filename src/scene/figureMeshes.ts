import { InstancedBufferAttribute, InstancedMesh, type MeshLambertMaterial } from 'three'
import type { createSpectator } from './spectators'

/** One kind of figure for many people. Heads and bodies share one list of positions, uploaded once. */
export function createFigureMeshes(
  name: string,
  { head, body }: ReturnType<typeof createSpectator>,
  material: MeshLambertMaterial,
  size: number,
) {
  const heads = new InstancedMesh(head, material, size)
  const bodies = new InstancedMesh(body, material, size)
  heads.name = `${name}-heads`
  bodies.name = `${name}-bodies`
  bodies.instanceMatrix = heads.instanceMatrix
  const skin = new InstancedBufferAttribute(new Float32Array(size * 3), 3)
  const clothes = new InstancedBufferAttribute(new Float32Array(size * 3), 3)
  heads.instanceColor = skin
  bodies.instanceColor = clothes
  const meshes = [heads, bodies]
  // People surround the viewer, and their bounds would have to be measured again at every step.
  for (const mesh of meshes) mesh.frustumCulled = false

  return {
    meshes,
    geometries: [head, body],
    matrices: heads.instanceMatrix,
    skin,
    clothes,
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
