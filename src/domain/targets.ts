import type { StadiumSpec, Vec3 } from './types'

export const GOAL_HEIGHT = 2.44

export type TargetId = 'center' | 'goal-east' | 'goal-west'

export interface Target {
  id: TargetId
  label: string
  position: Vec3
}

/** 시야 판정과 시선 전환에 함께 쓰는 세 지점이다. +X를 동쪽으로 부른다. */
export function getTargets({ field }: StadiumSpec): Target[] {
  const goalX = field.length / 2
  return [
    { id: 'center', label: '중앙', position: [0, 0, 0] },
    { id: 'goal-east', label: '동쪽 골대', position: [goalX, GOAL_HEIGHT / 2, 0] },
    { id: 'goal-west', label: '서쪽 골대', position: [-goalX, GOAL_HEIGHT / 2, 0] },
  ]
}
