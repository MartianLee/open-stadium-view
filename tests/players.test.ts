import { describe, expect, it } from 'vitest'
import { localStadium } from '../src/data/localStadium'
import { placePlayers } from '../src/domain/players'

const venues = await Promise.all(
  localStadium.list().map(async ({ id }) => (await localStadium.load(id)).spec),
)

describe.each(venues)('$name player placement', (spec) => {
  const basketball = spec.sport === 'basketball'
  const layouts = Array.from({ length: 50 }, (_, seed) => placePlayers(spec, seed))

  it('both teams have the right number of players for the sport', () => {
    for (const players of layouts) {
      for (const team of [0, 1]) {
        expect(players.filter((player) => player.team === team)).toHaveLength(basketball ? 5 : 11)
      }
    }
  })

  it('players stand on the ground, clear of the goals and boundary lines', () => {
    const maxX = spec.field.length / 2 - (basketball ? 2.5 : 0.5)
    const maxZ = spec.field.width / 2 - 0.5
    for (const { position: [x, y, z] } of layouts.flat()) {
      expect(y).toBe(0)
      expect(Math.abs(x)).toBeLessThanOrEqual(maxX)
      expect(Math.abs(z)).toBeLessThanOrEqual(maxZ)
    }
  })

  it('players are at least 1 m apart', () => {
    for (const players of layouts) {
      players.forEach(({ position: [x, , z] }, index) => {
        for (const { position: [otherX, , otherZ] } of players.slice(index + 1)) {
          expect(Math.hypot(x - otherX, z - otherZ)).toBeGreaterThanOrEqual(1)
        }
      })
    }
  })

  it('the same seed gives the same placement and different seeds give different ones', () => {
    expect(placePlayers(spec, 1)).toEqual(placePlayers(spec, 1))
    expect(placePlayers(spec, 1)).not.toEqual(placePlayers(spec, 2))
  })

  it('players spread over all four quadrants of the field', () => {
    const all = layouts.flat()
    for (const signX of [-1, 1]) {
      for (const signZ of [-1, 1]) {
        const count = all.filter(({ position: [x, , z] }) => x * signX > 0 && z * signZ > 0).length
        expect(count / all.length).toBeGreaterThan(0.15)
      }
    }
  })
})
