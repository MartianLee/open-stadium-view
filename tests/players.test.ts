import { describe, expect, it } from 'vitest'
import { localStadium } from '../src/data/localStadium'
import { placePlayers } from '../src/domain/players'

const venues = await Promise.all(
  localStadium.list().map(async ({ id }) => (await localStadium.load(id)).spec),
)

describe.each(venues)('$name 선수 배치', (spec) => {
  const basketball = spec.sport === 'basketball'
  const layouts = Array.from({ length: 50 }, (_, seed) => placePlayers(spec, seed))

  it('두 팀의 인원이 종목에 맞다', () => {
    for (const players of layouts) {
      for (const team of [0, 1]) {
        expect(players.filter((player) => player.team === team)).toHaveLength(basketball ? 5 : 11)
      }
    }
  })

  it('지면에 서고 골대와 경계선에서 떨어져 있다', () => {
    const maxX = spec.field.length / 2 - (basketball ? 2.5 : 0.5)
    const maxZ = spec.field.width / 2 - 0.5
    for (const { position: [x, y, z] } of layouts.flat()) {
      expect(y).toBe(0)
      expect(Math.abs(x)).toBeLessThanOrEqual(maxX)
      expect(Math.abs(z)).toBeLessThanOrEqual(maxZ)
    }
  })

  it('선수끼리 1m 이상 떨어져 있다', () => {
    for (const players of layouts) {
      players.forEach(({ position: [x, , z] }, index) => {
        for (const { position: [otherX, , otherZ] } of players.slice(index + 1)) {
          expect(Math.hypot(x - otherX, z - otherZ)).toBeGreaterThanOrEqual(1)
        }
      })
    }
  })

  it('같은 시드는 같은 배치를, 다른 시드는 다른 배치를 만든다', () => {
    expect(placePlayers(spec, 1)).toEqual(placePlayers(spec, 1))
    expect(placePlayers(spec, 1)).not.toEqual(placePlayers(spec, 2))
  })

  it('경기 공간의 네 사분면에 고루 흩어진다', () => {
    const all = layouts.flat()
    for (const signX of [-1, 1]) {
      for (const signZ of [-1, 1]) {
        const count = all.filter(({ position: [x, , z] }) => x * signX > 0 && z * signZ > 0).length
        expect(count / all.length).toBeGreaterThan(0.15)
      }
    }
  })
})
