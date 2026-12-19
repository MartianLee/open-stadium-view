import type { StadiumSpec, Vec3 } from './types'

export const TIMES = [
  { id: 'day', label: '낮' },
  { id: 'evening', label: '저녁' },
  { id: 'night', label: '밤' },
] as const

export const WEATHERS = [
  { id: 'clear', label: '맑음' },
  { id: 'cloudy', label: '흐림' },
  { id: 'rain', label: '비' },
  { id: 'fog', label: '안개' },
] as const

export type TimeId = (typeof TIMES)[number]['id']
export type WeatherId = (typeof WEATHERS)[number]['id']
export interface Conditions {
  time: TimeId
  weather: WeatherId
}

export const DEFAULT_CONDITIONS: Conditions = { time: 'day', weather: 'clear' }

// 화면에서 낮의 태양 세기 2와 비슷하게 보이도록 1500 lux를 세기 2로 맞춘다.
const INTENSITY_PER_LUX = 2 / 1500
const GRID = 5

// 해와 하늘의 세기, 경기 조명의 출력 비율이다. 모두 화면 비교용 가정값이다.
const LEVELS = {
  day: { sun: 2, sky: 2, match: 0 },
  evening: { sun: 0.6, sky: 0.8, match: 0.5 },
  night: { sun: 0, sky: 0.25, match: 1 },
}
const SUN_THROUGH = { clear: 1, cloudy: 0.35, rain: 0.2, fog: 0.15 }

export function lightLevels(spec: StadiumSpec, { time, weather }: Conditions) {
  const { indoor } = spec.lighting
  // 관중석 조명은 천장 전체에 퍼져 있어 하늘처럼 위에서 고르게 내려오는 빛으로 다룬다.
  if (indoor) return { sun: 0, sky: indoor.seatingLux * INTENSITY_PER_LUX, match: 1 }
  const level = LEVELS[time]
  return { ...level, sun: level.sun * SUN_THROUGH[weather] }
}

/** 해를 향한 단위 벡터다. 낮에는 남쪽 50도, 저녁에는 서쪽 10도로 가정한다. */
export function sunDirection({ northTurn }: StadiumSpec, time: TimeId): Vec3 {
  // turn은 북, 서, 남, 동의 순서로 늘어난다.
  const turn = 2 * Math.PI * (northTurn + (time === 'evening' ? 0.25 : 0.5))
  const elevation = ((time === 'evening' ? 10 : 50) * Math.PI) / 180
  const level = Math.cos(elevation)
  return [Math.sin(turn) * level, Math.sin(elevation), Math.cos(turn) * level]
}

/** 경기면 평균 수평조도가 자료의 값에 비례하도록 광원별 세기를 정한다. */
export function matchLightIntensities({ field, lighting }: StadiumSpec, output: number) {
  let sum = 0
  for (let i = 0; i < GRID; i++) {
    for (let j = 0; j < GRID; j++) {
      const x = ((i + 0.5) / GRID - 0.5) * field.length
      const z = ((j + 0.5) / GRID - 0.5) * field.width
      for (const { position, weight } of lighting.lights) {
        // 거리 제곱에 반비례하고, 수평면에 비스듬히 닿는 만큼(높이 ÷ 거리) 약해진다.
        const distance = Math.hypot(position[0] - x, position[1], position[2] - z)
        sum += (weight * position[1]) / distance ** 3
      }
    }
  }
  const scale = (lighting.horizontalLux * INTENSITY_PER_LUX * output) / (sum / GRID ** 2)
  return lighting.lights.map(({ weight }) => weight * scale)
}
