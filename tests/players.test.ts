import { describe, expect, it } from 'vitest'
import { localStadium } from '../src/data/localStadium'
import { fieldHeight, insideField } from '../src/domain/field'
import { placePlayers } from '../src/domain/players'

const TEAMS = {
  football: [11, 11],
  basketball: [5, 5],
  tennis: [1, 1],
  americanFootball: [11, 11],
  cricket: [11, 2], // Fielders and batters
  baseball: [9, 1], // Fielders and the batter
  handball: [7, 7],
  rugby: [15, 15],
  iceHockey: [6, 6],
  sumo: [1, 1],
}

const venues = await Promise.all(
  localStadium.list().map(async ({ id }) => (await localStadium.load(id)).spec),
)

describe.each(venues)('$name player placement', (spec) => {
  const basketball = spec.sport === 'basketball'
  // Two wrestlers per layout are too few to judge the spread from 50 layouts.
  const layouts = Array.from({ length: spec.sport === 'sumo' ? 250 : 50 }, (_, seed) => placePlayers(spec, seed))

  it('both teams have the right number of players for the sport', () => {
    for (const players of layouts) {
      const sizes = [0, 1].map((team) => players.filter((player) => player.team === team).length)
      expect(sizes).toEqual(TEAMS[spec.sport])
    }
  })

  it('players stand on the ground, clear of the goals and boundary lines', () => {
    const maxX = spec.field.length / 2 - (basketball ? 2.5 : 0.5)
    const maxZ = spec.field.width / 2 - 0.5
    for (const { position: [x, y, z] } of layouts.flat()) {
      expect(y).toBe(fieldHeight(spec))
      expect(Math.abs(x)).toBeLessThanOrEqual(maxX)
      expect(Math.abs(z)).toBeLessThanOrEqual(maxZ)
      expect(insideField(spec, x, z)).toBe(true)
      if (spec.sport === 'cricket') expect(Math.hypot(Math.abs(x) - 10.06, z)).toBeGreaterThan(0.5)
    }
  })

  it('tennis players stay on their own side of the net', () => {
    if (spec.sport !== 'tennis') return
    for (const { team, position } of layouts.flat()) {
      expect(Math.sign(position[0])).toBe(team === 0 ? 1 : -1)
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
