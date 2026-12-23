import { BufferGeometry, DoubleSide, Mesh, MeshBasicMaterial } from 'three'
import type { Vec3 } from '../domain/types'
import { findBlocker } from './visibility'

/**
 * For each point on the field, whether a stand is between the eye and it, such as the edge of the
 * viewer's own level. The stands must not be moved or turned. They have too many faces to test each
 * line against all of them, so faces that no line can reach are left out first.
 */
export function hiddenByStands(eye: Vec3, points: Vec3[], stands: Mesh[]): boolean[] {
  if (!points.length) return []
  const height = Math.min(...points.map(([, y]) => y))
  const nearest = Math.min(...points.map(([x, , z]) => Math.hypot(x - eye[0], z - eye[2])))
  // At each distance, every line is at least this high, because the steepest one ends at the nearest point.
  const lowest = (distance: number) => eye[1] + ((height - eye[1]) * distance) / nearest

  // Every line stays inside the box around the eye and the points, seen from above.
  const [xs, zs] = [0, 2].map((axis) => [eye[axis], ...points.map((point) => point[axis])])
  const [minX, maxX, minZ, maxZ] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]

  const material = new MeshBasicMaterial({ side: DoubleSide })
  const reachable = stands.map(({ geometry }) => {
    const position = geometry.getAttribute('position')
    const index = geometry.getIndex()!
    const above = new Uint8Array(position.count)
    const over = new Uint8Array(position.count)
    const outside = new Uint8Array(position.count) // One bit for each side of the box
    for (let i = 0; i < position.count; i++) {
      const [x, z] = [position.getX(i), position.getZ(i)]
      outside[i] = Number(x < minX) | (Number(x > maxX) << 1) | (Number(z < minZ) << 2) | (Number(z > maxZ) << 3)
      above[i] = Number(position.getY(i) > eye[1])
      over[i] = Number(
        position.getY(i) >= lowest(Math.hypot(x - eye[0], z - eye[2])),
      )
    }
    const kept: number[] = []
    for (let i = 0; i < index.count; i += 3) {
      const [a, b, c] = [index.getX(i), index.getX(i + 1), index.getX(i + 2)]
      if (outside[a] & outside[b] & outside[c]) continue
      if (above[a] && above[b] && above[c]) continue
      if (over[a] || over[b] || over[c]) kept.push(a, b, c)
    }
    const part = new BufferGeometry()
    part.setAttribute('position', position)
    part.setIndex(kept)
    return new Mesh(part, material)
  })
  const hidden = points.map((point) => findBlocker(eye, point, reachable) !== null)
  material.dispose()
  return hidden
}
