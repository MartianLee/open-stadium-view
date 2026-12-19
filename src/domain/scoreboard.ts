import type { StadiumSpec, Vec3 } from './types'

/** One screen on a side of the scoreboard. */
export interface Screen {
  side: 'side' | 'end'
  center: Vec3
  normal: Vec3 // Points outward.
  width: number
  height: number
}

export type Framing = 'full' | 'closeUp'

export interface PlayerSize {
  height: number // Real height of the body part shown on the screen (m)
  angle: number // Visual angle of that part from the eye (degrees)
  courtAngle: number // Visual angle of the same part of a player standing at center court (degrees)
}

/** The reference screen for one seat and the player size for each framing. */
export interface ScreenView {
  side: Screen['side']
  center: Vec3
  sizes: Record<Framing, PlayerSize>
}

export const PLAYER_HEIGHT = 1.8

/**
 * Framings we chose because no public source exists. Heights are meters above the player's feet.
 * cutoff is the lowest visible body part; bottom and height are the vertical range shown on the screen.
 */
export const FRAMINGS: Record<Framing, { cutoff: number; bottom: number; height: number }> = {
  // A full body fills 80% of the screen height, with 10% left above and below.
  full: { cutoff: 0, bottom: -0.1 * (PLAYER_HEIGHT / 0.8), height: PLAYER_HEIGHT / 0.8 },
  // An upper body cut above the legs fills 90%, starting at the bottom edge.
  closeUp: { cutoff: 0.8, bottom: 0.8, height: (PLAYER_HEIGHT - 0.8) / 0.9 },
}

// Gap that keeps the screen from flickering against the body face.
const SCREEN_GAP = 0.05

/** Centers a screen on each of the four sides of the obstacle box. Venues without screens get an empty list. */
export function getScreens({ obstacles, screens }: StadiumSpec): Screen[] {
  if (!screens) return []
  const body = obstacles.find(({ id }) => id === screens.obstacleId)
  if (!body) throw new Error(`There is no obstacle ${screens.obstacleId} to attach screens to.`)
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

/** The screen that faces the eye most directly. */
export function facingScreen(screens: Screen[], eye: Vec3): Screen {
  const facing = ({ center, normal }: Screen) => {
    const toEye = subtract(eye, center)
    return dot(toEye, normal) / Math.hypot(...toEye)
  }
  return screens.reduce((best, screen) => (facing(screen) > facing(best) ? screen : best))
}

/** World positions of the lowest visible point and the top of the head. The player stands at the screen's horizontal center. */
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

/** The screen facing a seat and the player sizes on it. null for venues without screens. */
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

/** Angle between the directions from the eye to two points (degrees). Includes the shrinking seen at a slant. */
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
