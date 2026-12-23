import { generateSeats } from '../src/domain/generateSeats'
import type { StadiumSpec } from '../src/domain/types'

/** Full length and width of the area covered by seats, and the smallest opening they leave along both axes. */
export function seatOutline(spec: StadiumSpec) {
  const box = { minX: Infinity, maxX: -Infinity, minZ: Infinity, maxZ: -Infinity }
  const inner = { x: Infinity, z: Infinity }
  let top = 0
  for (const { position: [x, y, z] } of generateSeats(spec)) {
    box.minX = Math.min(box.minX, x)
    box.maxX = Math.max(box.maxX, x)
    box.minZ = Math.min(box.minZ, z)
    box.maxZ = Math.max(box.maxZ, z)
    top = Math.max(top, y)
    if (Math.abs(z) < 5) inner.x = Math.min(inner.x, Math.abs(x))
    if (Math.abs(x) < 5) inner.z = Math.min(inner.z, Math.abs(z))
  }
  return { length: box.maxX - box.minX, width: box.maxZ - box.minZ, inner, top }
}
