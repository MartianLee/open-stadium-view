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

  const material = new MeshBasicMaterial({ side: DoubleSide })
  const reachable = stands.map(({ geometry }) => {
    const position = geometry.getAttribute('position')
    const index = geometry.getIndex()!
    const above = new Uint8Array(position.count)
    const over = new Uint8Array(position.count)
    for (let i = 0; i < position.count; i++) {
      above[i] = Number(position.getY(i) > eye[1])
      over[i] = Number(
        position.getY(i) >= lowest(Math.hypot(position.getX(i) - eye[0], position.getZ(i) - eye[2])),
      )
    }
    const kept: number[] = []
    for (let i = 0; i < index.count; i += 3) {
      const [a, b, c] = [index.getX(i), index.getX(i + 1), index.getX(i + 2)]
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
