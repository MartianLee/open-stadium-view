import { expect, it } from 'vitest'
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
