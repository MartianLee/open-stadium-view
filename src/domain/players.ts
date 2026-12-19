import type { StadiumSpec, Vec3 } from './types'

export interface Player {
  team: 0 | 1
  position: Vec3 // 발밑 중심
  yaw: number // 몸 방향의 Y축 회전각(라디안)
}

const TEAM_SIZE = { football: 11, basketball: 5 }
// 농구 골대는 엔드라인 안쪽에 있으므로 그 자리를 비운다.
const END_MARGIN = { football: 0.5, basketball: 2.5 }
const SIDE_MARGIN = 0.5

/** 1m 격자에서 겹치지 않게 뽑는다. 같은 seed는 항상 같은 배치를 만든다. */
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

/** 시드로 재현할 수 있는 0 이상 1 미만의 난수다(mulberry32). */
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
