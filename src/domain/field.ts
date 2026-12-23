import type { StadiumSpec } from './types'

/** Cricket is played on an oval. Every other field is a rectangle. */
export const isOvalField = ({ sport }: Pick<StadiumSpec, 'sport'>) => sport === 'cricket'

/** Whether a point is on the field, at least margin inside its boundary. */
export function insideField(
  spec: Pick<StadiumSpec, 'sport' | 'field'>,
  x: number,
  z: number,
  margin = 0,
) {
  const halfX = spec.field.length / 2 - margin
  const halfZ = spec.field.width / 2 - margin
  return isOvalField(spec)
    ? (x / halfX) ** 2 + (z / halfZ) ** 2 < 1
    : Math.abs(x) < halfX && Math.abs(z) < halfZ
}
