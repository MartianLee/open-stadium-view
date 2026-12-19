import type { StadiumSpec, Vec3 } from './types'

/** 전광판 옆면에 붙는 화면 하나다. */
export interface Screen {
  side: 'side' | 'end'
  center: Vec3
  normal: Vec3 // 바깥을 향한다.
  width: number
  height: number
}

export type Framing = 'full' | 'closeUp'

export interface PlayerSize {
  height: number // 화면에 나온 부위의 실제 높이(m)
  angle: number // 눈에서 본 그 부위의 시각(도)
  courtAngle: number // 코트 중앙에 선 선수의 같은 부위를 본 시각(도)
}

/** 한 좌석에서 기준으로 삼는 화면과 구도별 선수 크기다. */
export interface ScreenView {
  side: Screen['side']
  center: Vec3
  sizes: Record<Framing, PlayerSize>
}

export const PLAYER_HEIGHT = 1.8

/**
 * 공개 자료에 근거가 없어 정한 구도다. 높이는 선수 발밑에서 잰 m다.
 * cutoff는 화면에 보이는 가장 낮은 신체 부위, bottom과 height는 화면에 담는 세로 범위다.
 */
export const FRAMINGS: Record<Framing, { cutoff: number; bottom: number; height: number }> = {
  // 전신이 화면 높이의 80%를 채우고 위아래에 10%씩 남는다.
  full: { cutoff: 0, bottom: -0.1 * (PLAYER_HEIGHT / 0.8), height: PLAYER_HEIGHT / 0.8 },
  // 다리 위에서 자른 상반신이 아래 끝부터 90%를 채운다.
  closeUp: { cutoff: 0.8, bottom: 0.8, height: (PLAYER_HEIGHT - 0.8) / 0.9 },
}

// 본체 면과 겹쳐 깜빡이지 않도록 띄우는 거리다.
const SCREEN_GAP = 0.05

/** 장애물 박스의 네 옆면 중앙에 화면을 놓는다. 화면이 없는 경기장은 빈 목록이다. */
export function getScreens({ obstacles, screens }: StadiumSpec): Screen[] {
  if (!screens) return []
  const body = obstacles.find(({ id }) => id === screens.obstacleId)
  if (!body) throw new Error(`화면을 붙일 ${screens.obstacleId} 장애물이 없습니다.`)
  const [x, y, z] = body.center
  const dx = body.size[0] / 2 + SCREEN_GAP
  const dz = body.size[2] / 2 + SCREEN_GAP
  return [
    { side: 'side', center: [x, y, z + dz], normal: [0, 0, 1], ...screens.side },
    { side: 'side', center: [x, y, z - dz], normal: [0, 0, -1], ...screens.side },
    { side: 'end', center: [x + dx, y, z], normal: [1, 0, 0], ...screens.end },
    { side: 'end', center: [x - dx, y, z], normal: [-1, 0, 0], ...screens.end },
  ]
}

/** 눈에서 가장 정면에 가깝게 보이는 화면이다. */
export function facingScreen(screens: Screen[], eye: Vec3): Screen {
  const facing = ({ center, normal }: Screen) => {
    const toEye = subtract(eye, center)
    return dot(toEye, normal) / Math.hypot(...toEye)
  }
  return screens.reduce((best, screen) => (facing(screen) > facing(best) ? screen : best))
}

/** 화면 속 선수가 보이는 아래 끝과 정수리의 월드 좌표다. 선수는 화면 가로 중앙에 선다. */
export function playerOnScreen({ center, height }: Screen, framing: Framing): [Vec3, Vec3] {
  const view = FRAMINGS[framing]
  const at = (bodyHeight: number): Vec3 => [
    center[0],
    center[1] + height * ((bodyHeight - view.bottom) / view.height - 0.5),
    center[2],
  ]
  return [at(view.cutoff), at(PLAYER_HEIGHT)]
}

export function measurePlayer(screen: Screen, framing: Framing, eye: Vec3): PlayerSize {
  const [low, top] = playerOnScreen(screen, framing)
  return {
    height: top[1] - low[1],
    angle: visualAngle(eye, low, top),
    courtAngle: visualAngle(eye, [0, FRAMINGS[framing].cutoff, 0], [0, PLAYER_HEIGHT, 0]),
  }
}

/** 좌석에서 마주 보는 화면과 그 속의 선수 크기다. 화면이 없는 경기장은 null이다. */
export function viewScreen(spec: StadiumSpec, eye: Vec3): ScreenView | null {
  const screens = getScreens(spec)
  if (!screens.length) return null
  const screen = facingScreen(screens, eye)
  return {
    side: screen.side,
    center: screen.center,
    sizes: {
      full: measurePlayer(screen, 'full', eye),
      closeUp: measurePlayer(screen, 'closeUp', eye),
    },
  }
}

/** 눈에서 두 점으로 가는 방향 사이의 각(도)이다. 비스듬히 볼 때 줄어드는 크기까지 반영된다. */
function visualAngle(eye: Vec3, from: Vec3, to: Vec3) {
  const a = subtract(from, eye)
  const b = subtract(to, eye)
  const cross = Math.hypot(
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  )
  return (Math.atan2(cross, dot(a, b)) * 180) / Math.PI
}

const subtract = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
