import { describe, expect, it } from 'vitest'
import { allianzArena } from '../src/data/allianzArena'
import { chaseCenter } from '../src/data/chaseCenter'
import { daeguImBankPark } from '../src/data/daeguImBankPark'
import { mcg } from '../src/data/mcg'
import { oval } from '../src/data/oval'
import { seoulWorldCup } from '../src/data/seoulWorldCup'
import {
  DEFAULT_CONDITIONS,
  lightLevels,
  matchLightIntensities,
  sunDirection,
  TIMES,
  WEATHERS,
} from '../src/domain/environment'
import type { StadiumSpec } from '../src/domain/types'

const venues = [oval, seoulWorldCup, daeguImBankPark, allianzArena, chaseCenter]

/** Recomputes the field's average horizontal illuminance on a finer grid than the implementation uses. */
function averageIlluminance(spec: StadiumSpec, intensities: number[], cells = 40) {
  const { length, width } = spec.field
  let total = 0
  for (let i = 0; i < cells; i++) {
    for (let j = 0; j < cells; j++) {
      const x = ((i + 0.5) / cells - 0.5) * length
      const z = ((j + 0.5) / cells - 0.5) * width
      spec.lighting.lights.forEach(({ position: [lx, ly, lz] }, index) => {
        const distance = Math.hypot(lx - x, ly, lz - z)
        total += (intensities[index] * ly) / distance ** 3
      })
    }
  }
  return total / cells ** 2
}

describe('match lights', () => {
  it.each(venues)('average illuminance at $name is proportional to the published or estimated figure', (spec) => {
    const average = averageIlluminance(spec, matchLightIntensities(spec, 1))
    const expected = (spec.lighting.horizontalLux * 2) / 1500
    expect(Math.abs(average / expected - 1)).toBeLessThan(0.05)
  })

  it('is proportional to output and unaffected by a common factor in the weights', () => {
    const full = matchLightIntensities(oval, 1)
    const half = matchLightIntensities(oval, 0.5)
    half.forEach((value, i) => expect(value).toBeCloseTo(full[i] / 2, 8))

    const lights = oval.lighting.lights.map((light) => ({ ...light, weight: light.weight * 7 }))
    const scaled = { ...oval, lighting: { ...oval.lighting, lights } }
    matchLightIntensities(scaled, 1).forEach((value, i) => expect(value).toBeCloseTo(full[i], 8))
  })

  it('a light with more weight is stronger by that much', () => {
    const lights = oval.lighting.lights.map((light, i) => ({ ...light, weight: i === 0 ? 3 : 1 }))
    const [first, second] = matchLightIntensities({ ...oval, lighting: { ...oval.lighting, lights } }, 1)
    expect(first / second).toBeCloseTo(3, 8)
  })
})

describe('indoor lighting', () => {
  it('the court zone meets FIBA uniformity (minimum ÷ average of 0.8)', () => {
    const { length, width } = chaseCenter.field
    const intensities = matchLightIntensities(chaseCenter, 1)
    const levels: number[] = []
    for (let i = 0; i <= 20; i++) {
      for (let j = 0; j <= 20; j++) {
        const x = (i / 20 - 0.5) * length
        const z = (j / 20 - 0.5) * width
        levels.push(
          chaseCenter.lighting.lights.reduce((sum, { position: [lx, ly, lz] }, index) => {
            return sum + (intensities[index] * ly) / Math.hypot(lx - x, ly, lz - z) ** 3
          }, 0),
        )
      }
    }
    const average = levels.reduce((sum, level) => sum + level) / levels.length
    expect(Math.min(...levels) / average).toBeGreaterThan(0.8)
  })
})

describe('sun direction', () => {
  it('is 50 degrees above the south by day', () => {
    // In a venue where north is +X, south is -X.
    const [x, y, z] = sunDirection(seoulWorldCup, 'day')
    expect(x).toBeCloseTo(-Math.cos((50 * Math.PI) / 180), 8)
    expect(y).toBeCloseTo(Math.sin((50 * Math.PI) / 180), 8)
    expect(z).toBeCloseTo(0, 8)
  })

  it('is above the north by day in the southern hemisphere, and still sets in the west', () => {
    expect(sunDirection(mcg, 'day')[0]).toBeCloseTo(Math.cos((50 * Math.PI) / 180), 8)
    expect(sunDirection(mcg, 'evening')[2]).toBeLessThan(-0.9)
  })

  it('is 10 degrees above the west in the evening', () => {
    // In Seoul the east stand is +Z; in the oval the west goal is -X.
    const seoul = sunDirection(seoulWorldCup, 'evening')
    expect(seoul[0]).toBeCloseTo(0, 8)
    expect(seoul[1]).toBeCloseTo(Math.sin(Math.PI / 18), 8)
    expect(seoul[2]).toBeLessThan(-0.9)
    expect(sunDirection(oval, 'evening')[0]).toBeLessThan(-0.9)
  })
})

describe('brightness by time and weather', () => {
  it('sets the base brightness for day, evening and night', () => {
    expect(DEFAULT_CONDITIONS).toEqual({ time: 'day', weather: 'clear' })
    const levels = TIMES.map(({ id }) => lightLevels(oval, { time: id, weather: 'clear' }))
    expect(levels).toEqual([
      { sun: 2, sky: 2, match: 0 },
      { sun: 0.6, sky: 0.8, match: 0.5 },
      { sun: 0, sky: 0.25, match: 1 },
    ])
  })

  it("weather lowers only the sun's intensity", () => {
    const levels = WEATHERS.map(({ id }) => lightLevels(oval, { time: 'day', weather: id }))
    expect(levels.map(({ sun }) => sun)).toEqual([2, 0.7, 0.4, 0.3])
    for (const { sky, match } of levels) expect([sky, match]).toEqual([2, 0])
  })

  it('indoor venues are the same in every combination and use a separate seating zone illuminance', () => {
    const { seatingLux } = chaseCenter.lighting.indoor!
    const sky = (seatingLux * 2) / 1500
    const indoor = { sun: 0, sky: expect.closeTo(sky, 8), match: 1 }
    const night = lightLevels(oval, { time: 'night', weather: 'clear' })
    expect(sky).toBeGreaterThan(night.sky * 4)
    for (const { id: time } of TIMES) {
      for (const { id: weather } of WEATHERS) {
        expect(lightLevels(chaseCenter, { time, weather })).toEqual(indoor)
      }
    }
  })
})
