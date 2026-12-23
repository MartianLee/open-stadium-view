import { type FieldSpec, insideField, isOvalField } from './field'
import { WICKET } from './targets'
import type { StadiumSpec, Vec3 } from './types'

export interface Player {
  team: 0 | 1
  position: Vec3 // Center between the feet
  yaw: number // Y rotation of the body direction (radians)
}

const TEAMS: Record<StadiumSpec['sport'], [number, number]> = {
  football: [11, 11],
  basketball: [5, 5],
  tennis: [1, 1],
  americanFootball: [11, 11],
  cricket: [11, 2], // Fielders and batters
  baseball: [9, 1], // Fielders and the batter
  handball: [7, 7],
}
// Basketball hoops stand inside the end lines, so keep that area clear.
const HOOP_MARGIN = 2.5
const MARGIN = 0.5

/** Picks spots on a 1 m grid without overlap. The same seed always gives the same placement. */
export function placePlayers(spec: FieldSpec, seed: number): Player[] {
  const { sport, field } = spec
  const random = createRandom(seed)
  const maxX = Math.floor(field.length / 2 - (sport === 'basketball' ? HOOP_MARGIN : MARGIN))
  const maxZ = Math.floor(field.width / 2 - MARGIN)
  const spots: Vec3[] = []
  for (let x = -maxX; x <= maxX; x++) {
    for (let z = -maxZ; z <= maxZ; z++) {
      // The grid already keeps the margin on rectangles, so this only trims the corners of ovals.
      if (isOvalField(spec) && !insideField(spec, x, z, MARGIN)) continue
      if (sport === 'cricket' && Math.hypot(Math.abs(x) - WICKET.distance, z) <= MARGIN) continue
      spots.push([x, 0, z])
    }
  }

  const [first, second] = TEAMS[sport]
  return Array.from({ length: first + second }, (_, index) => {
    // Teams take turns until the smaller one is complete.
    const team = index % 2 === 1 && index < second * 2 ? 1 : 0
    // Tennis players stay on their own side of the net.
    const side = team === 0 ? 1 : -1
    const open = sport === 'tennis' ? spots.filter(([x]) => x * side > 0) : spots
    const position = open[Math.floor(random() * open.length)]
    spots.splice(spots.indexOf(position), 1)
    return { team, position, yaw: random() * 2 * Math.PI }
  })
}

/** Random numbers in [0, 1) that a seed can reproduce (mulberry32). */
function createRandom(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32
  }
}
