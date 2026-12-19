import type { StadiumSpec, Vec3 } from './types'

export const GOAL_HEIGHT = 2.44
// NBA rules: the rim is 10 ft high and its center is 5 ft 3 in inside the end line.
export const HOOP = { height: 3.048, inset: 1.6002 }

// east and west mean the model's +X and -X, not real directions.
export type TargetId = 'center' | 'goal-east' | 'goal-west'

export interface Target {
  id: TargetId
  label: string
  position: Vec3
}

/** The three points shared by the view check and the look buttons. */
export function getTargets({ sport, field, goalLabels }: StadiumSpec): Target[] {
  const basketball = sport === 'basketball'
  const x = field.length / 2 - (basketball ? HOOP.inset : 0)
  const y = basketball ? HOOP.height : GOAL_HEIGHT / 2
  return [
    { id: 'center', label: 'Center', position: [0, 0, 0] },
    { id: 'goal-east', label: goalLabels.plusX, position: [x, y, 0] },
    { id: 'goal-west', label: goalLabels.minusX, position: [-x, y, 0] },
  ]
}
