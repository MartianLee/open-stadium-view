import type { StadiumSpec } from './types'

export type FieldSpec = Pick<StadiumSpec, 'sport' | 'field' | 'diamond'>

/** Cricket and baseball are played on an oval. Every other field is a rectangle. */
export const isOvalField = ({ sport }: Pick<StadiumSpec, 'sport'>) =>
  sport === 'cricket' || sport === 'baseball'

/** Whether a point is on the field, at least margin inside its boundary. */
export function insideField(spec: FieldSpec, x: number, z: number, margin = 0) {
  const { diamond } = spec
  // The stands along the foul lines cut off two sides of a baseball field.
  if (diamond) {
    const outsideLine = (Math.abs(z) - (x - diamond.homeX)) / Math.SQRT2
    if (outsideLine >= diamond.foulWidth - margin) return false
  }
  const halfX = spec.field.length / 2 - margin
  const halfZ = spec.field.width / 2 - margin
  return isOvalField(spec)
    ? (x / halfX) ** 2 + (z / halfZ) ** 2 < 1
    : Math.abs(x) < halfX && Math.abs(z) < halfZ
}

const OUTLINE_POINTS = 360

/** The boundary of the same area as insideField, as [x, z] points. Curves become short straight lines. */
export function fieldOutline(spec: FieldSpec, margin = 0): Array<[number, number]> {
  const halfX = spec.field.length / 2 - margin
  const halfZ = spec.field.width / 2 - margin
  if (!isOvalField(spec)) {
    return [[halfX, halfZ], [-halfX, halfZ], [-halfX, -halfZ], [halfX, -halfZ]]
  }
  const { diamond } = spec
  const angles = Array.from({ length: OUTLINE_POINTS }, (_, index) => (2 * Math.PI * index) / OUTLINE_POINTS)
  if (diamond) {
    // Add the exact corners where the foul ground meets the circle, so they are not cut off.
    const ratio = ((diamond.foulWidth - margin) * Math.SQRT2 - diamond.homeX) / (halfX * Math.SQRT2)
    if (ratio < 1) {
      const turn = Math.asin(ratio)
      for (const angle of [Math.PI / 4 + turn, (5 * Math.PI) / 4 - turn]) angles.push(angle, 2 * Math.PI - angle)
      angles.sort((a, b) => a - b)
    }
  }
  return angles.map((angle) => {
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
    let distance = 1 / Math.hypot(cos / halfX, sin / halfZ)
    if (diamond) {
      // How fast this direction moves away from the nearer foul line, times √2.
      const approach = Math.abs(sin) - cos
      const reach = (diamond.foulWidth - margin) * Math.SQRT2 - diamond.homeX
      if (approach > 0) distance = Math.min(distance, reach / approach)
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
