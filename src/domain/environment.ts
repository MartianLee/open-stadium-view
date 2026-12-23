import type { StadiumSpec, Vec3 } from './types'

export const TIMES = [
  { id: 'day', label: 'Day' },
  { id: 'evening', label: 'Evening' },
  { id: 'night', label: 'Night' },
] as const

export const WEATHERS = [
  { id: 'clear', label: 'Clear' },
  { id: 'cloudy', label: 'Cloudy' },
  { id: 'rain', label: 'Rain' },
  { id: 'fog', label: 'Fog' },
] as const

export type TimeId = (typeof TIMES)[number]['id']
export type WeatherId = (typeof WEATHERS)[number]['id']
export interface Conditions {
  time: TimeId
  weather: WeatherId
}

export const DEFAULT_CONDITIONS: Conditions = { time: 'day', weather: 'clear' }

// Map 1500 lux to intensity 2 so it looks similar to the daytime sun at intensity 2.
const INTENSITY_PER_LUX = 2 / 1500
const GRID = 5

// Sun and sky intensity and match-light output. All are assumptions for visual comparison.
const LEVELS = {
  day: { sun: 2, sky: 2, match: 0 },
  evening: { sun: 0.6, sky: 0.8, match: 0.5 },
  night: { sun: 0, sky: 0.25, match: 1 },
}
const SUN_THROUGH = { clear: 1, cloudy: 0.35, rain: 0.2, fog: 0.15 }

export function lightLevels(spec: StadiumSpec, { time, weather }: Conditions) {
  const { indoor } = spec.lighting
  // Seating lights cover the whole ceiling, so treat them as even light from above, like the sky.
  if (indoor) return { sun: 0, sky: indoor.seatingLux * INTENSITY_PER_LUX, match: 1 }
  const level = LEVELS[time]
  return { ...level, sun: level.sun * SUN_THROUGH[weather] }
}

/** Unit vector toward the sun. Assumes south (north in the southern hemisphere) at 50° by day and west at 10° in the evening. */
export function sunDirection({ northTurn, southern }: StadiumSpec, time: TimeId): Vec3 {
  // turn increases in the order north, west, south, east.
  const turn = 2 * Math.PI * (northTurn + (time === 'evening' ? 0.25 : southern ? 0 : 0.5))
  const elevation = ((time === 'evening' ? 10 : 50) * Math.PI) / 180
  const level = Math.cos(elevation)
  return [Math.sin(turn) * level, Math.sin(elevation), Math.cos(turn) * level]
}

/** Sets each light's intensity so average horizontal illuminance on the field is proportional to the source figure. */
export function matchLightIntensities({ field, lighting }: StadiumSpec, output: number) {
  let sum = 0
  for (let i = 0; i < GRID; i++) {
    for (let j = 0; j < GRID; j++) {
      const x = ((i + 0.5) / GRID - 0.5) * field.length
      const z = ((j + 0.5) / GRID - 0.5) * field.width
      for (const { position, weight } of lighting.lights) {
        // Falls off with distance squared, and with height ÷ distance because light hits the field at an angle.
        const distance = Math.hypot(position[0] - x, position[1], position[2] - z)
        sum += (weight * position[1]) / distance ** 3
      }
    }
  }
  const scale = (lighting.horizontalLux * INTENSITY_PER_LUX * output) / (sum / GRID ** 2)
  return lighting.lights.map(({ weight }) => weight * scale)
}
