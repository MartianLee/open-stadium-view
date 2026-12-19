import { expect, it } from 'vitest'
import { oval } from '../src/data/oval'
import { getTargets } from '../src/domain/targets'

it('중앙과 양 골대 중앙을 타겟으로 쓴다', () => {
  expect(getTargets(oval).map(({ id, position }) => [id, position])).toEqual([
    ['center', [0, 0, 0]],
    ['goal-east', [52.5, 1.22, 0]],
    ['goal-west', [-52.5, 1.22, 0]],
  ])
})

it('농구는 림 중심을 골대 타겟으로 쓴다', () => {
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
