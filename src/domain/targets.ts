import type { StadiumSpec, Vec3 } from './types'

export const GOAL_HEIGHT = 2.44
// NBA rules: the rim is 10 ft high and its center is 5 ft 3 in inside the end line.
export const HOOP = { height: 3.048, inset: 1.6002 }
export const CROSSBAR_HEIGHT = 3.048 // 10 ft
// Laws of Cricket: the wickets are 22 yards apart and 28 inches tall.
export const WICKET = { distance: 10.0584, height: 0.7112 }

// east and west mean the model's +X and -X, not real directions.
export type TargetId = 'center' | 'goal-east' | 'goal-west'

export interface Target {
  id: TargetId
  label: string
  position: Vec3
}

/** Distance from the center and height of the end targets. */
function endTarget({ sport, field }: StadiumSpec): [x: number, y: number] {
  const end = field.length / 2
  switch (sport) {
    case 'football':
      return [end, GOAL_HEIGHT / 2]
    case 'basketball':
      return [end - HOOP.inset, HOOP.height]
    case 'tennis':
      return [end, 0] // Middle of the baseline
    case 'americanFootball':
      return [end, CROSSBAR_HEIGHT]
    case 'cricket':
      return [WICKET.distance, WICKET.height / 2]
  }
}

/** The three points shared by the view check and the look buttons. */
export function getTargets(spec: StadiumSpec): Target[] {
  const [x, y] = endTarget(spec)
  return [
    { id: 'center', label: 'Center', position: [0, 0, 0] },
    { id: 'goal-east', label: spec.goalLabels.plusX, position: [x, y, 0] },
    { id: 'goal-west', label: spec.goalLabels.minusX, position: [-x, y, 0] },
  ]
}
