import { expect, it } from 'vitest'
import { arthurAshe } from '../src/data/arthurAshe'
import { jamsilBaseball } from '../src/data/jamsilBaseball'
import { kspoDome } from '../src/data/kspoDome'
import { mcg } from '../src/data/mcg'
import { michiganStadium } from '../src/data/michiganStadium'
import { oval } from '../src/data/oval'
import { getTargets } from '../src/domain/targets'

it('the targets are the center and the middle of both goals', () => {
  expect(getTargets(oval).map(({ id, position }) => [id, position])).toEqual([
    ['center', [0, 0, 0]],
    ['goal-east', [52.5, 1.22, 0]],
    ['goal-west', [-52.5, 1.22, 0]],
  ])
})

it('basketball uses the rim centers as goal targets', () => {
  const targets = getTargets({
    ...oval,
    sport: 'basketball',
    field: { length: 28.6512, width: 15.24 },
  })
  const [, east, west] = targets.map(({ position }) => position)
  expect(east[0]).toBeCloseTo(12.7254)
  expect(east[1]).toBeCloseTo(3.048)
  expect(west[0]).toBeCloseTo(-12.7254)
})

it('goal names use the directions the venue defines', () => {
  const labels = getTargets({ ...oval, goalLabels: { plusX: 'North goal', minusX: 'South goal' } })
  expect(labels.map(({ label }) => label)).toEqual(['Center', 'North goal', 'South goal'])
})

it('other sports aim at the middle of each baseline, crossbar or wicket', () => {
  const ends = [arthurAshe, michiganStadium, mcg].map((spec) => getTargets(spec)[1].position)
  expect(ends[0]).toEqual([11.885, 0, 0]) // Half of 23.77 m
  expect(ends[1][0]).toBeCloseTo(54.864) // 60 yards
  expect(ends[1][1]).toBeCloseTo(3.048) // 10 ft
  expect(ends[2][0]).toBeCloseTo(10.0584) // Half of 22 yards
  expect(ends[2][1]).toBeCloseTo(0.3556) // Half of 28 inches
})

it('handball aims at the middle of each goal', () => {
  const [, east, west] = getTargets(kspoDome).map(({ position }) => position)
  expect(east).toEqual([20, 1, 0])
  expect(west).toEqual([-20, 1, 0])
})

it('baseball aims at home plate and a point 100 m from it in center field', () => {
  const [, center, home] = getTargets(jamsilBaseball)
  expect([center.label, home.label]).toEqual(['Center field', 'Home plate'])
  expect(home.position[0]).toBeCloseTo(-51.8)
  expect(center.position[0] - home.position[0]).toBeCloseTo(100)
  expect([center.position[1], home.position[1]]).toEqual([0, 0])
})
