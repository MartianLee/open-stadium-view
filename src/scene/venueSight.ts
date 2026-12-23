import type { Mesh } from 'three'
import { fieldHeight, sampleField } from '../domain/field'
import type { StadiumSpec, Vec3 } from '../domain/types'
import { hiddenByStands } from './standSight'
import { findBlocker } from './visibility'

/** What can hide the field even when nobody sits in front. */
export interface VenueMeshes {
  standMeshes: Mesh[]
  obstacleMeshes: Mesh[]
  barrierMeshes: Mesh[] // Outfield fence and rink boards
}

const FIELD_SAMPLES = 600

/** Points spread evenly over the surface of the field. The share of hidden ones is the share of the field. */
export function fieldPoints(spec: StadiumSpec): Vec3[] {
  const height = fieldHeight(spec)
  return sampleField(spec, FIELD_SAMPLES).map(([x, z]) => [x, height, z])
}

/** For each point, whether the venue itself is between the eye and it. */
export function hiddenByVenue(eye: Vec3, points: Vec3[], venue: VenueMeshes): boolean[] {
  const barriers = [...venue.obstacleMeshes, ...venue.barrierMeshes]
  return hiddenByStands(eye, points, venue.standMeshes).map(
    (hidden, index) => hidden || findBlocker(eye, points[index], barriers) !== null,
  )
}
