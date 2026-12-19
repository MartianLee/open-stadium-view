import type { StadiumSpec, Vec3 } from './types'

export const GOAL_HEIGHT = 2.44
// NBA 규정: 림 높이 10ft, 림 중심은 엔드라인에서 5ft 3in 안쪽이다.
export const HOOP = { height: 3.048, inset: 1.6002 }

export type TargetId = 'center' | 'goal-east' | 'goal-west'

export interface Target {
  id: TargetId
  label: string
  position: Vec3
}

/** 시야 판정과 시선 전환에 함께 쓰는 세 지점이다. +X를 동쪽으로 부른다. */
export function getTargets({ sport, field }: StadiumSpec): Target[] {
  const basketball = sport === 'basketball'
  const x = field.length / 2 - (basketball ? HOOP.inset : 0)
  const y = basketball ? HOOP.height : GOAL_HEIGHT / 2
  return [
    { id: 'center', label: '중앙', position: [0, 0, 0] },
    { id: 'goal-east', label: '동쪽 골대', position: [x, y, 0] },
    { id: 'goal-west', label: '서쪽 골대', position: [-x, y, 0] },
  ]
}
