import type { Diamond, StadiumSpec } from './types'

export type FieldSpec = Pick<StadiumSpec, 'sport' | 'field' | 'diamond'>

type Sport = Pick<StadiumSpec, 'sport'>

/** Cricket, baseball and sumo are played on an oval. Every other field is a rectangle. */
export const isOvalField = ({ sport }: Sport) =>
  sport === 'cricket' || sport === 'baseball' || sport === 'sumo'

/** Corner radius of a rectangular field. NHL rinks have 28 ft corners. */
export const fieldCorner = ({ sport }: Sport) => (sport === 'iceHockey' ? 8.5344 : 0)

/** Height of the playing surface. A sumo ring is a clay platform, 55 cm high in Tokyo since 2026. */
export const fieldHeight = ({ sport }: Sport) => (sport === 'sumo' ? 0.55 : 0)

const backstopX = ({ homeX, backstop = Infinity }: Diamond, margin: number) => homeX - backstop + margin

/** Whether a point is on the field, at least margin inside its boundary. */
export function insideField(spec: FieldSpec, x: number, z: number, margin = 0) {
  const { diamond } = spec
  // The stands along the foul lines cut off two sides of a baseball field.
  if (diamond) {
    const outsideLine = (Math.abs(z) - (x - diamond.homeX)) / Math.SQRT2
    if (outsideLine >= diamond.foulWidth - margin) return false
    if (x <= backstopX(diamond, margin)) return false
  }
  const halfX = spec.field.length / 2 - margin
  const halfZ = spec.field.width / 2 - margin
  if (isOvalField(spec)) return (x / halfX) ** 2 + (z / halfZ) ** 2 < 1
  if (Math.abs(x) >= halfX || Math.abs(z) >= halfZ) return false
  // Distance into the corner square, measured from the center of its arc.
  const corner = Math.max(0, fieldCorner(spec) - margin)
  const [dx, dz] = [Math.abs(x) - halfX + corner, Math.abs(z) - halfZ + corner]
  return dx <= 0 || dz <= 0 || Math.hypot(dx, dz) < corner
}

/** X of the points where the line z = x + offset, parallel to a foul line, meets the oval, from +X to -X. */
export function foulLineX(halfX: number, halfZ: number, offset: number): number[] {
  const [a, b] = [halfX ** 2, halfZ ** 2]
  const root = a + b - offset ** 2
  if (root <= 0) return []
  return [1, -1].map((side) => (-a * offset + side * halfX * halfZ * Math.sqrt(root)) / (a + b))
}

const OUTLINE_POINTS = 360
const CORNER_STEPS = 24

/** The boundary of the same area as insideField, as [x, z] points. Curves become short straight lines. */
export function fieldOutline(spec: FieldSpec, margin = 0): Array<[number, number]> {
  const halfX = spec.field.length / 2 - margin
  const halfZ = spec.field.width / 2 - margin
  const corner = Math.max(0, fieldCorner(spec) - margin)
  if (corner) {
    return [[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([sx, sz], quarter) =>
      Array.from({ length: CORNER_STEPS + 1 }, (_, step): [number, number] => {
        const angle = ((quarter + step / CORNER_STEPS) * Math.PI) / 2
        return [
          sx * (halfX - corner) + corner * Math.cos(angle),
          sz * (halfZ - corner) + corner * Math.sin(angle),
        ]
      }),
    )
  }
  if (!isOvalField(spec)) {
    return [[halfX, halfZ], [-halfX, halfZ], [-halfX, -halfZ], [halfX, -halfZ]]
  }
  const { diamond } = spec
  const angles = Array.from({ length: OUTLINE_POINTS }, (_, index) => (2 * Math.PI * index) / OUTLINE_POINTS)
  if (diamond) {
    // Add the exact corners where the foul ground meets the oval, so they are not cut off.
    const reach = (diamond.foulWidth - margin) * Math.SQRT2 - diamond.homeX
    for (const x of foulLineX(halfX, halfZ, reach)) {
      if (x + reach <= 0) continue // The line has already met its mirror image.
      const angle = Math.atan2(x + reach, x)
      angles.push(angle, 2 * Math.PI - angle)
    }
    if (diamond.backstop !== undefined) {
      const halfBack = (diamond.foulWidth - margin) * Math.SQRT2 - diamond.backstop + margin
      const angle = Math.atan2(halfBack, backstopX(diamond, margin))
      if (halfBack > 0) angles.push(angle, 2 * Math.PI - angle)
    }
    angles.sort((a, b) => a - b)
  }
  return angles.map((angle) => {
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
    let distance = 1 / Math.hypot(cos / halfX, sin / halfZ)
    if (diamond) {
      // How fast this direction moves away from the nearer foul line, times √2.
      const approach = Math.abs(sin) - cos
      const reach = (diamond.foulWidth - margin) * Math.SQRT2 - diamond.homeX
      if (approach > 0) distance = Math.min(distance, reach / approach)
      if (cos < 0) distance = Math.min(distance, backstopX(diamond, margin) / cos)
    }
    return [distance * cos, distance * sin]
  })
}

/** Points spread evenly over the field, as [x, z]. Always the same ones for the same field. */
export function sampleField(spec: FieldSpec, count: number): Array<[number, number]> {
  const points: Array<[number, number]> = []
  // A sequence without rows and columns (R2), which could line up with the rows of seats.
  for (let i = 1; points.length < count; i++) {
    const x = (((i * 0.7548776662466927) % 1) - 0.5) * spec.field.length
    const z = (((i * 0.5698402909980532) % 1) - 0.5) * spec.field.width
    if (insideField(spec, x, z)) points.push([x, z])
  }
  return points
}
