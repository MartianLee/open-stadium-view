import { fieldOutline } from './field'
import { arcAt, planPoint, sampleTurns } from './plan'
import type { StadiumSpec } from './types'

type Point = [number, number]

export interface SectionShape {
  section: string
  level: number // 0 for the level with the lowest first-row floor. Used to alternate colors.
  outline: Point[]
  label: Point
  // Width and visible depth at the label, and the angle of the width to the horizontal (radians). Sets the label size.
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
const DEPTH_STEPS = 40 // Steps for finding the part of a section that upper levels leave visible

/** Tells inside from outside by counting how often a ray to the right crosses the edges. */
function contains(outline: Point[], [x, y]: Point) {
  let inside = false
  outline.forEach(([ax, ay], index) => {
    const [bx, by] = outline[(index + 1) % outline.length]
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside
  })
  return inside
}

/** The longest run of depths where the test holds, or the whole range if it never does. */
function longestRun(front: number, back: number, visible: (depth: number) => boolean) {
  const step = (back - front) / DEPTH_STEPS
  let best = { from: front, to: front }
  let from = front
  for (let i = 0; i < DEPTH_STEPS; i++) {
    const to = front + (i + 1) * step
    if (!visible(to - step / 2)) from = to
    else if (to - from > best.to - best.from) best = { from, to }
  }
  return best.to > best.from ? best : { from: front, to: back }
}

/** Builds section outlines from the same plan curves as the seats. Upper levels come later and draw on top where they overlap. */
export function sectionMap(spec: StadiumSpec): SectionMap {
  const heights = [...new Set(spec.tiers.map(({ baseHeight }) => baseHeight))].sort((a, b) => a - b)
  const drafts = spec.tiers.flatMap((tier) => {
    const { plan, arc, sections, rows, rowDepth, baseHeight, trim } = tier
    const level = heights.indexOf(baseHeight)
    const width = (arc.to - arc.from) / sections.length
    const samples = Math.max(MIN_SAMPLES, Math.ceil(width * SAMPLES_PER_LAP))
    // Eyes sit mid-row, so extend half a row before the first row and after the last.
    const front = -rowDepth / 2
    const back = (rows - 0.5) * rowDepth
    // A sloped end bends where it starts and curves around a corner, so it needs a point per row.
    const slope = trim ? Array.from({ length: rows - trim.row + 1 }, (_, i) => (trim.row - 1 + i) * rowDepth) : []
    const at = (turn: number, depth: number): Point => {
      const { from, to } = arcAt(tier, depth)
      const { x, z } = planPoint(plan, Math.min(to, Math.max(from, turn)), depth)
      return [x, z]
    }
    return sections.map((section, index) => {
      const from = arc.from + index * width
      const turns = sampleTurns(plan, from, from + width, samples)
      return {
        section,
        level,
        outline: [
          ...turns.map((turn) => at(turn, front)),
          ...slope.map((depth) => at(from + width, depth)),
          ...turns.map((turn) => at(turn, back)).reverse(),
          ...slope.map((depth) => at(from, depth)).reverse(),
        ],
        front,
        back,
        // A point by its share of the section's width and its depth.
        at: (share: number, depth: number) => at(from + width * share, depth),
      }
    })
  })
  const sections = drafts.map(({ section, level, outline, front, back, at }, index): SectionShape => {
    const above = drafts.slice(index + 1).filter((other) => other.level > level)
    const run = longestRun(front, back, (depth) => {
      const point = at(0.5, depth)
      return !above.some((other) => contains(other.outline, point))
    })
    const middle = (run.from + run.to) / 2
    const [left, right] = [at(0, middle), at(1, middle)]
    return {
      section,
      level,
      outline,
      label: at(0.5, middle),
      size: {
        along: Math.hypot(right[0] - left[0], right[1] - left[1]),
        depth: run.to - run.from,
        tilt: Math.atan2(right[1] - left[1], right[0] - left[0]),
      },
    }
  })
  const reach = (axis: 0 | 1) =>
    MARGIN + Math.max(...sections.flatMap(({ outline }) => outline.map((p) => Math.abs(p[axis]))))
  const { goalLabels } = spec
  const field = { ...spec.field, outline: fieldOutline(spec) }
  return { sections, field, goalLabels, halfWidth: reach(0), halfHeight: reach(1) }
}
