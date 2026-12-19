import type { StadiumSpec, Vec3 } from './types'

export interface Player {
  team: 0 | 1
  position: Vec3 // Center between the feet
  yaw: number // Y rotation of the body direction (radians)
}

const TEAM_SIZE = { football: 11, basketball: 5 }
// Basketball hoops stand inside the end lines, so keep that area clear.
const END_MARGIN = { football: 0.5, basketball: 2.5 }
const SIDE_MARGIN = 0.5

/** Picks spots on a 1 m grid without overlap. The same seed always gives the same placement. */
export function placePlayers(
  { sport, field }: Pick<StadiumSpec, 'sport' | 'field'>,
  seed: number,
): Player[] {
  const random = createRandom(seed)
  const maxX = Math.floor(field.length / 2 - END_MARGIN[sport])
  const maxZ = Math.floor(field.width / 2 - SIDE_MARGIN)
  const spots: Vec3[] = []
  for (let x = -maxX; x <= maxX; x++) {
    for (let z = -maxZ; z <= maxZ; z++) spots.push([x, 0, z])
  }

  return Array.from({ length: TEAM_SIZE[sport] * 2 }, (_, index) => {
    const [position] = spots.splice(Math.floor(random() * spots.length), 1)
    return { team: index % 2 === 0 ? 0 : 1, position, yaw: random() * 2 * Math.PI }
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
