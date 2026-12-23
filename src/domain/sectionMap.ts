import { fieldOutline } from './field'
import { planPoint, sampleTurns } from './plan'
import type { StadiumSpec } from './types'

type Point = [number, number]

export interface SectionShape {
  section: string
  level: number // 0 for the level with the lowest first-row floor. Used to alternate colors.
  outline: Point[]
  label: Point
  // Width and depth at the middle, and the angle of the width to the horizontal (radians). Sets the label size.
  size: { along: number; depth: number; tilt: number }
}

/** A plan seen from above. X runs across and Z runs down, so +Z is at the bottom. Units are meters. */
export interface SectionMap {
  sections: SectionShape[]
  field: { length: number; width: number; outline: Point[] }
  goalLabels: { plusX: string; minusX: string }
  halfWidth: number
  halfHeight: number
}

// Fine enough for short sections to look curved and for sections longer than one side to keep their corners.
const MIN_SAMPLES = 8
const SAMPLES_PER_LAP = 256
const MARGIN = 2

/** Builds section outlines from the same plan curves as the seats. Upper levels come later and draw on top where they overlap. */
export function sectionMap(spec: StadiumSpec): SectionMap {
  const heights = [...new Set(spec.tiers.map(({ baseHeight }) => baseHeight))].sort((a, b) => a - b)
  const sections = spec.tiers.flatMap(({ plan, arc, sections, rows, rowDepth, baseHeight }) => {
    const level = heights.indexOf(baseHeight)
    const width = (arc.to - arc.from) / sections.length
    const samples = Math.max(MIN_SAMPLES, Math.ceil(width * SAMPLES_PER_LAP))
    // Eyes sit mid-row, so extend half a row before the first row and after the last.
    const front = -rowDepth / 2
    const back = (rows - 0.5) * rowDepth
    const at = (turn: number, depth: number): Point => {
      const { x, z } = planPoint(plan, turn, depth)
      return [x, z]
    }
    return sections.map((section, index): SectionShape => {
      const from = arc.from + index * width
      const turns = sampleTurns(plan, from, from + width, samples)
      const middle = (front + back) / 2
      const [left, right] = [at(from, middle), at(from + width, middle)]
      return {
        section,
        level,
        outline: [
          ...turns.map((turn) => at(turn, front)),
          ...turns.map((turn) => at(turn, back)).reverse(),
        ],
        label: at(from + width / 2, middle),
        size: {
          along: Math.hypot(right[0] - left[0], right[1] - left[1]),
          depth: back - front,
          tilt: Math.atan2(right[1] - left[1], right[0] - left[0]),
        },
      }
    })
  })
  const reach = (axis: 0 | 1) =>
    MARGIN + Math.max(...sections.flatMap(({ outline }) => outline.map((p) => Math.abs(p[axis]))))
  const { goalLabels } = spec
  const field = { ...spec.field, outline: fieldOutline(spec) }
  return { sections, field, goalLabels, halfWidth: reach(0), halfHeight: reach(1) }
}
