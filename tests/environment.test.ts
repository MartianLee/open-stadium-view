import { describe, expect, it } from 'vitest'
import { allianzArena } from '../src/data/allianzArena'
import { chaseCenter } from '../src/data/chaseCenter'
import { daeguImBankPark } from '../src/data/daeguImBankPark'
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

/** 구현과 다른 촘촘한 격자로 경기면의 평균 수평조도를 다시 구한다. */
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

describe('경기 조명', () => {
  it.each(venues)('$name의 평균 조도가 공개·추정 값에 비례한다', (spec) => {
    const average = averageIlluminance(spec, matchLightIntensities(spec, 1))
    const expected = (spec.lighting.horizontalLux * 2) / 1500
    expect(Math.abs(average / expected - 1)).toBeLessThan(0.05)
  })

  it('출력 비율에 비례하고 가중치의 공통 배수에는 영향을 받지 않는다', () => {
    const full = matchLightIntensities(oval, 1)
    const half = matchLightIntensities(oval, 0.5)
    half.forEach((value, i) => expect(value).toBeCloseTo(full[i] / 2, 8))

    const lights = oval.lighting.lights.map((light) => ({ ...light, weight: light.weight * 7 }))
    const scaled = { ...oval, lighting: { ...oval.lighting, lights } }
    matchLightIntensities(scaled, 1).forEach((value, i) => expect(value).toBeCloseTo(full[i], 8))
  })

  it('가중치가 큰 광원이 그만큼 세다', () => {
    const lights = oval.lighting.lights.map((light, i) => ({ ...light, weight: i === 0 ? 3 : 1 }))
    const [first, second] = matchLightIntensities({ ...oval, lighting: { ...oval.lighting, lights } }, 1)
    expect(first / second).toBeCloseTo(3, 8)
  })
})

describe('실내 조명', () => {
  it('코트 구역은 FIBA 균일도(최소 ÷ 평균 0.8)를 만족한다', () => {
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

describe('해의 방향', () => {
  it('낮에는 남쪽 고도 50도다', () => {
    // 북쪽이 +X인 경기장의 남쪽은 -X다.
    const [x, y, z] = sunDirection(seoulWorldCup, 'day')
    expect(x).toBeCloseTo(-Math.cos((50 * Math.PI) / 180), 8)
    expect(y).toBeCloseTo(Math.sin((50 * Math.PI) / 180), 8)
    expect(z).toBeCloseTo(0, 8)
  })

  it('저녁에는 서쪽 고도 10도다', () => {
    // 서울은 동쪽 스탠드가 +Z, 타원은 서쪽 골대가 -X다.
    const seoul = sunDirection(seoulWorldCup, 'evening')
    expect(seoul[0]).toBeCloseTo(0, 8)
    expect(seoul[1]).toBeCloseTo(Math.sin(Math.PI / 18), 8)
    expect(seoul[2]).toBeLessThan(-0.9)
    expect(sunDirection(oval, 'evening')[0]).toBeLessThan(-0.9)
  })
})

describe('시간과 날씨의 밝기', () => {
  it('낮, 저녁, 밤의 기본 밝기를 정한다', () => {
    expect(DEFAULT_CONDITIONS).toEqual({ time: 'day', weather: 'clear' })
    const levels = TIMES.map(({ id }) => lightLevels(oval, { time: id, weather: 'clear' }))
    expect(levels).toEqual([
      { sun: 2, sky: 2, match: 0 },
      { sun: 0.6, sky: 0.8, match: 0.5 },
      { sun: 0, sky: 0.25, match: 1 },
    ])
  })

  it('날씨는 해의 세기만 낮춘다', () => {
    const levels = WEATHERS.map(({ id }) => lightLevels(oval, { time: 'day', weather: id }))
    expect(levels.map(({ sun }) => sun)).toEqual([2, 0.7, 0.4, 0.3])
    for (const { sky, match } of levels) expect([sky, match]).toEqual([2, 0])
  })

  it('실내는 모든 조합에서 같고 관중석 구역의 조도를 따로 쓴다', () => {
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
