import { fieldHeight } from './field'
import type { StadiumSpec, Vec3 } from './types'

export const GOAL_HEIGHT = 2.44
// NBA rules: the rim is 10 ft high and its center is 5 ft 3 in inside the end line.
export const HOOP = { height: 3.048, inset: 1.6002 }
export const CROSSBAR_HEIGHT = 3.048 // 10 ft
// Laws of Cricket: the wickets are 22 yards apart and 28 inches tall.
export const WICKET = { distance: 10.0584, height: 0.7112 }

export const HANDBALL_GOAL = { width: 3, height: 2 }
// Laws of Rugby: at most 100 m between the try lines, where the posts stand, and 3 m to the top of the crossbar.
// The thickness of the bar is an estimate.
const RUGBY_BAR = 0.15
export const RUGBY = { tryLine: 50, tube: RUGBY_BAR, barCenter: 3 - RUGBY_BAR / 2 }
// NHL rules: the goal line is 11 ft from the end boards and the goal is 6 × 4 ft.
export const RINK_GOAL = { inset: 3.3528, width: 1.8288, height: 1.2192 }
// About where a center fielder stands, measured from home plate. Estimated.
const CENTER_FIELD = 100

// east and west mean the model's +X and -X, not real directions.
export type TargetId = 'center' | 'goal-east' | 'goal-west'

export interface Target {
  id: TargetId
  label: string
  position: Vec3
}

/** The targets toward +X and -X. They mirror each other except in baseball. */
function endTargets(spec: StadiumSpec): [Vec3, Vec3] {
  if (spec.diamond) {
    const { homeX } = spec.diamond
    return [[homeX + CENTER_FIELD, 0, 0], [homeX, 0, 0]]
  }
  const [x, y] = endTarget(spec)
  return [[x, y, 0], [-x, y, 0]]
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
    case 'handball':
      return [end, HANDBALL_GOAL.height / 2]
    case 'rugby':
      return [RUGBY.tryLine, RUGBY.barCenter]
    case 'iceHockey':
      return [end - RINK_GOAL.inset, RINK_GOAL.height / 2]
    case 'sumo':
      return [end, fieldHeight({ sport })] // The straw edge of the ring
    case 'baseball':
      throw new Error('Baseball venues need a diamond')
  }
}

/** The three points shared by the view check and the look buttons. */
export function getTargets(spec: StadiumSpec): Target[] {
  const [plusX, minusX] = endTargets(spec)
  return [
    { id: 'center', label: 'Center', position: [0, fieldHeight(spec), 0] },
    { id: 'goal-east', label: spec.goalLabels.plusX, position: plusX },
    { id: 'goal-west', label: spec.goalLabels.minusX, position: minusX },
  ]
}
