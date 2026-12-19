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
