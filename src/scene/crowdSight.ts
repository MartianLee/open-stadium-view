import { type BufferGeometry, Mesh } from 'three'
import type { Vec3 } from '../domain/types'
import { CROWN } from './spectators'
import { findBlocker } from './visibility'

/** The parts of one figure, moved to whoever is tested. */
export type Probe = Mesh[]

export function createProbe(geometries: BufferGeometry[]): Probe {
  return geometries.map((geometry) => {
    const mesh = new Mesh(geometry)
    mesh.matrixAutoUpdate = false
    return mesh
  })
}

/** Farthest any part of a figure is from the vertical line through its eyes. */
export function figureReach(probe: Probe) {
  return Math.max(
    ...probe.map(({ geometry }) => {
      geometry.computeBoundingBox()
      const { min, max } = geometry.boundingBox!
      return Math.hypot(Math.max(-min.x, max.x), Math.max(-min.z, max.z))
    }),
  )
}

export interface People {
  matrices: Float32Array // 16 numbers per person. The figure's origin is the eye position.
  count: number
  own: number // Index of the viewer, who is not tested. -1 when the viewer is not among them.
  eyeHeight: number
  reach: number
  probeOf: (index: number) => Probe // The figure this person is drawn as
}

/**
 * For each point, whether someone is between the eye and it. A venue can hold 100,000 people, so cheap
 * tests first leave only those near a line of sight, and only they are tested as the figures drawn.
 */
export function hiddenPoints(eye: Vec3, points: Vec3[], people: People): boolean[] {
  const { matrices, count, own, eyeHeight, reach, probeOf } = people
  const lines = points.map((point) => {
    const x = point[0] - eye[0]
    const z = point[2] - eye[2]
    const length = Math.hypot(x, z)
    return { x: x / length, z: z / length, length, slope: (point[1] - eye[1]) / length }
  })
  const farthest = Math.max(...lines.map(({ length }) => length))
  const steepest = Math.min(...lines.map(({ slope }) => slope))
  const flattest = Math.max(...lines.map(({ slope }) => slope))
  const hidden = points.map(() => false)

  for (let index = 0; index < count; index++) {
    if (index === own) continue
    const offset = index * 16 + 12
    const x = matrices[offset] - eye[0]
    const z = matrices[offset + 2] - eye[2]
    const distance = Math.sqrt(x * x + z * z)
    if (distance > farthest + reach) continue
    const top = matrices[offset + 1] + CROWN - eye[1]
    const bottom = matrices[offset + 1] - eyeHeight - eye[1]
    const near = Math.max(0, distance - reach)
    const far = distance + reach
    // Below every line of sight, like the rows of a steep stand, or above them all, like the stand opposite.
    if (top < Math.min(steepest * near, steepest * far)) continue
    if (bottom > Math.max(flattest * near, flattest * far)) continue

    let probe: Probe | null = null
    for (let i = 0; i < lines.length; i++) {
      if (hidden[i]) continue
      const line = lines[i]
      const along = x * line.x + z * line.z
      if (along < -reach || along > line.length + reach) continue
      if (Math.abs(x * line.z - z * line.x) > reach) continue
      const from = line.slope * (along - reach)
      const to = line.slope * (along + reach)
      if (top < Math.min(from, to) || bottom > Math.max(from, to)) continue
      if (!probe) {
        probe = probeOf(index)
        for (const mesh of probe) {
          mesh.matrix.fromArray(matrices, index * 16)
          mesh.matrixWorldNeedsUpdate = true
        }
      }
      hidden[i] = findBlocker(eye, points[i], probe) !== null
    }
  }
  return hidden
}
