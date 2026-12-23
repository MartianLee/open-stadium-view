import { type FieldSpec, fieldCorner, fieldHeight, insideField, isOvalField } from './field'
import { RINK_GOAL, RUGBY, WICKET } from './targets'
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
  rugby: [15, 15],
  iceHockey: [6, 6],
  sumo: [1, 1],
}
// Basketball hoops stand inside the end lines, so keep that area clear.
const HOOP_MARGIN = 2.5
const MARGIN = 0.5

/** Goals that stand inside the field, with room for a player's body. */
function hitsGoal({ sport, field }: FieldSpec, x: number, z: number) {
  if (sport === 'cricket') return Math.hypot(Math.abs(x) - WICKET.distance, z) <= MARGIN
  if (sport === 'rugby') return Math.abs(Math.abs(x) - RUGBY.tryLine) < 1 && Math.abs(z) < 4
  if (sport === 'iceHockey') {
    const behindLine = Math.abs(x) - (field.length / 2 - RINK_GOAL.inset)
    return behindLine > -MARGIN && behindLine < 1.5 && Math.abs(z) < 1.5
  }
  return false
}

/** Picks spots on a grid without overlap, 1 m apart except on the small sumo ring. The same seed always gives the same placement. */
export function placePlayers(spec: FieldSpec, seed: number): Player[] {
  const { sport, field } = spec
  const random = createRandom(seed)
  const step = sport === 'sumo' ? 0.5 : 1 // A ring has only a few whole meters to stand on.
  const reach = (size: number, margin: number) => Math.floor((size / 2 - margin) / step) * step
  const maxX = reach(field.length, sport === 'basketball' ? HOOP_MARGIN : MARGIN)
  const maxZ = reach(field.width, MARGIN)
  const spots: Vec3[] = []
  for (let x = -maxX; x <= maxX; x += step) {
    for (let z = -maxZ; z <= maxZ; z += step) {
      // The grid already keeps the margin on rectangles, so this only trims round edges and corners.
      if ((isOvalField(spec) || fieldCorner(spec)) && !insideField(spec, x, z, MARGIN)) continue
      if (hitsGoal(spec, x, z)) continue
      spots.push([x, fieldHeight(spec), z])
    }
  }

  const [first, second] = TEAMS[sport]
  return Array.from({ length: first + second }, (_, index) => {
    // Teams take turns until the smaller one is complete.
    const team = index % 2 === 1 && index < second * 2 ? 1 : 0
    // Tennis players stay on their own side of the net, and sumo wrestlers start on opposite sides.
    const side = team === 0 ? 1 : -1
    const open = sport === 'tennis' || sport === 'sumo' ? spots.filter(([x]) => x * side > 0) : spots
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
