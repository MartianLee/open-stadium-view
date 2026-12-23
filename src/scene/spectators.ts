import {
  BoxGeometry,
  type BufferGeometry,
  CylinderGeometry,
  Float32BufferAttribute,
  LatheGeometry,
  SphereGeometry,
  Vector2,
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

/**
 * A seated person as a head and a body, so each can have its own color. Vertex colors darken the hair
 * and trousers. Everything ends at the floor, so with a low eye height only folded legs are left.
 * The simple figure, for people far away, is two boxes. The lower one leans back.
 */
export function createSpectator(
  detailed: boolean,
  eyeHeight: number,
): { head: BufferGeometry; body: BufferGeometry } {
  return detailed
    ? { head: roundHead(), body: roundBody(eyeHeight) }
    : { head: boxHead(), body: boxBody(eyeHeight) }
}

function roundHead() {
  const skull = new SphereGeometry(0.5, 12, 8)
  skull.scale(HEAD.width, HEAD.height, HEAD.depth)
  shade(skull, (y, z) => (z > 0.02 || y > 0.07 ? HAIR : 1))
  const neck = new CylinderGeometry(0.055, 0.055, 0.14, 8, 1, true)
  neck.translate(0, -0.15, 0)
  shade(neck, () => 1)
  return merge(skull, neck).translate(0, 0, MIDDLE)
}

function boxHead() {
  const head = new BoxGeometry(HEAD.width, HEAD.height, HEAD.depth)
  // The face in front, hair behind and a mix of both on the sides.
  shade(head, (_, z, normalZ) => (normalZ < -0.5 ? 1 : z > 0 ? HAIR : 0.5))
  return head.translate(0, 0, MIDDLE)
}

function roundBody(eyeHeight: number) {
  const half = TORSO.width / 2
  const torso = new LatheGeometry(
    [
      new Vector2(half * 0.85, Math.max(TORSO.bottom, -eyeHeight)),
      new Vector2(half, TORSO.top - 0.16),
      new Vector2(half * 0.92, TORSO.top - 0.07),
      new Vector2(half * 0.65, TORSO.top - 0.02),
      new Vector2(0, TORSO.top),
    ],
    12,
  )
  torso.scale(1, 1, TORSO.depth / TORSO.width)
  torso.translate(0, 0, MIDDLE)
  shade(torso, () => 1)
  const height = Math.max(eyeHeight + LEGS.top, LEGS.minHeight)
  const legs = new BoxGeometry(LEGS.width, height, LEGS.back - LEGS.front)
  legs.translate(0, height / 2 - eyeHeight, (LEGS.front + LEGS.back) / 2)
  shade(legs, () => TROUSERS)
  return merge(torso, legs)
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
