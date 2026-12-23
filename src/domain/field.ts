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
