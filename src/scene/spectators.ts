import {
  BoxGeometry,
  type BufferGeometry,
  CapsuleGeometry,
  CylinderGeometry,
  Float32BufferAttribute,
  Quaternion,
  SphereGeometry,
  Vector3,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Assumed size of an average seated adult. The origin is at the eyes and -Z is the way the seat faces.
export const CROWN = 0.12 // From the eyes to the top of the head
const HEAD = { width: 0.16, height: 2 * CROWN, depth: 0.2 }
const TORSO = { width: 0.44, depth: 0.24, top: -0.2, bottom: -0.75 }
const LEGS = { width: 0.34, front: -0.32, back: -0.14, top: -0.6, minHeight: 0.15 }
const MIDDLE = 0.1 // The head and torso are this far behind the eyes.

const HAIR = 0.1
const TROUSERS = 0.45
const SEGMENTS = 20

export interface Spectator {
  skin: BufferGeometry
  hair: BufferGeometry | null // null when vertex colors darken the hair on the head instead
  clothes: BufferGeometry
}

/**
 * A seated person in parts, so each can have its own color. Vertex colors darken the trousers.
 * Everything ends at the floor, so with a low eye height only folded legs are left.
 * The simple figure, for people far away, is two boxes. The lower one leans back.
 */
export function createSpectator(detailed: boolean, eyeHeight: number): Spectator {
  return detailed
    ? { skin: roundHead(), hair: roundHair(), clothes: roundBody(eyeHeight) }
    : { skin: boxHead(), hair: null, clothes: boxBody(eyeHeight) }
}

/** A rounded shape as large as the head times scale, fuller than an egg and narrower toward the chin. */
function egg(scale: (y: number, z: number) => number) {
  const geometry = new SphereGeometry(1, 24, 18)
  const position = geometry.getAttribute('position')
  for (let i = 0; i < position.count; i++) {
    const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)]
    const size = scale(y, z)
    const around = Math.max(Math.hypot(x, z), 0.01) ** -0.25 * (1 - 0.2 * Math.max(0, -y) ** 1.5)
    position.setXYZ(
      i,
      (x * HEAD.width * size * around) / 2,
      (y * HEAD.height * size) / 2,
      (z * HEAD.depth * size * around) / 2,
    )
  }
  return geometry
}

function roundHead() {
  const skull = egg(() => 0.94)
  const ears = [-1, 1].map((side) =>
    new SphereGeometry(1, 8, 6).scale(0.012, 0.03, 0.018).translate(side * 0.077, -0.012, 0.01),
  )
  const nose = new SphereGeometry(1, 6, 5).scale(0.013, 0.02, 0.014).translate(0, -0.03, -0.086)
  const neck = loft([
    { y: -0.05, width: 0.055, depth: 0.058 },
    { y: -0.12, width: 0.052, depth: 0.055 },
    { y: -0.2, width: 0.052, depth: 0.055 },
  ]).translate(0, 0, 0.015)
  const head = merge(skull, ...ears, nose, neck)
  shade(head, () => 1)
  return finish(head)
}

/** A cap of short hair. It comes out of the skull above a line that runs from the forehead to the nape. */
function roundHair() {
  const hair = egg((y, z) => {
    const line = z < 0 ? 0.1 - 0.45 * z : 0.1 - 0.75 * z
    return 0.9 + 0.1 * Math.min(1, Math.max(0, (y - line) / 0.15 + 0.5))
  })
  // Shorter and darker toward the nape.
  shade(hair, (y) => 0.8 + 2 * Math.max(-0.1, Math.min(0.1, y)))
  return finish(hair)
}

/** Moves a part behind the eyes and smooths it. */
function finish(geometry: BufferGeometry) {
  geometry.computeVertexNormals()
  return geometry.translate(0, 0, MIDDLE)
}

/** A closed-side tube through ellipses at the given heights, from top to bottom. */
function loft(rings: Array<{ y: number; width: number; depth: number }>) {
  const tube = new CylinderGeometry(1, 1, 1, SEGMENTS, rings.length - 1, true)
  const position = tube.getAttribute('position')
  for (let i = 0; i < position.count; i++) {
    const { y, width, depth } = rings[Math.floor(i / (SEGMENTS + 1))]
    position.setXYZ(i, position.getX(i) * width, y, position.getZ(i) * depth)
  }
  return tube
}

/** A rounded limb between two points. */
function limb(radius: number, from: Vector3, to: Vector3) {
  const way = to.clone().sub(from)
  const geometry = new CapsuleGeometry(radius, way.length(), 3, 10)
  geometry.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), way.normalize()))
  return geometry.translate(...from.add(to).multiplyScalar(0.5).toArray())
}

function roundBody(eyeHeight: number) {
  const { top } = TORSO
  const bottom = Math.max(TORSO.bottom, -eyeHeight)
  const torso = loft([
    { y: top + 0.065, width: 0.062, depth: 0.066 }, // Collar
    { y: top + 0.045, width: 0.074, depth: 0.074 },
    { y: top + 0.02, width: 0.115, depth: 0.084 },
    { y: top - 0.01, width: 0.165, depth: 0.096 },
    { y: top - 0.04, width: 0.195, depth: 0.106 },
    { y: top - 0.09, width: 0.2, depth: 0.114 },
    { y: top - 0.2, width: 0.182, depth: TORSO.depth / 2 },
    { y: top - 0.36, width: 0.16, depth: 0.115 },
    { y: bottom, width: 0.17, depth: TORSO.depth / 2 },
  ])
  // Upper arms hang from the shoulders, and the forearms rest on the lap.
  const radius = 0.045
  const outside = TORSO.width / 2 - radius
  const arms = [-1, 1].flatMap((side) => {
    const shoulder = new Vector3(side * (outside - 0.012), top - 0.085, 0)
    const elbow = new Vector3(side * outside, top - 0.31, -0.03)
    const hand = new Vector3(side * 0.09, top - 0.35, LEGS.front + 0.06 - MIDDLE)
    return [limb(radius, shoulder, elbow.clone()), limb(radius * 0.85, elbow, hand)]
  })
  const upper = merge(torso, ...arms)
  shade(upper, () => 1)

  const height = Math.max(eyeHeight + LEGS.top, LEGS.minHeight)
  const legs = new BoxGeometry(LEGS.width, height, LEGS.back - LEGS.front)
  legs.translate(0, height / 2 - eyeHeight, (LEGS.front + LEGS.back) / 2)
  shade(legs, () => TROUSERS)
  return merge(finish(upper), legs)
}

function boxHead() {
  const head = new BoxGeometry(HEAD.width, HEAD.height, HEAD.depth)
  // The face in front, hair behind and a mix of both on the sides.
  shade(head, (_, z, normalZ) => (normalZ < -0.5 ? 1 : z > 0 ? HAIR : 0.5))
  return head.translate(0, 0, MIDDLE)
}

function boxBody(eyeHeight: number) {
  const back = MIDDLE + TORSO.depth / 2
  const body = new BoxGeometry(TORSO.width, eyeHeight + TORSO.top, back - LEGS.front)
  body.translate(0, (TORSO.top - eyeHeight) / 2, (back + LEGS.front) / 2)
  // Lean the front back from the feet to the chest.
  const position = body.getAttribute('position')
  const middle = (TORSO.top - eyeHeight) / 2
  for (let i = 0; i < position.count; i++) {
    if (position.getZ(i) < 0 && position.getY(i) > middle) position.setZ(i, back - TORSO.depth)
  }
  body.computeVertexNormals()
  shade(body, (y) => (y < middle ? TROUSERS : 1))
  return body
}

function shade(
  geometry: BufferGeometry,
  brightness: (y: number, z: number, normalZ: number) => number,
) {
  const position = geometry.getAttribute('position')
  const normal = geometry.getAttribute('normal')
  const colors: number[] = []
  for (let i = 0; i < position.count; i++) {
    const value = brightness(position.getY(i), position.getZ(i), normal.getZ(i))
    colors.push(value, value, value)
  }
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
}

function merge(...parts: BufferGeometry[]) {
  const merged = mergeGeometries(parts)
  for (const part of parts) part.dispose()
  return merged
}
