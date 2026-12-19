import { planPoint, sampleTurns } from './plan'
import type { StadiumSpec } from './types'

type Point = [number, number]

export interface SectionShape {
  section: string
  level: number // 첫 열 바닥이 낮은 층부터 0이다. 색을 나누는 데 쓴다.
  outline: Point[]
  label: Point
  // 가운데에서 잰 폭과 깊이, 폭 방향이 가로축과 이루는 각(라디안)이다. 이름표 크기를 정한다.
  size: { along: number; depth: number; tilt: number }
}

/** 위에서 본 평면이다. 가로는 X, 세로는 Z라 아래쪽이 +Z다. 단위는 m다. */
export interface SectionMap {
  sections: SectionShape[]
  field: { length: number; width: number }
  goalLabels: { plusX: string; minusX: string }
  halfWidth: number
  halfHeight: number
}

// 짧은 구역도 휘어 보이고, 한 변을 넘는 긴 구역도 모서리가 깎이지 않게 나눈다.
const MIN_SAMPLES = 8
const SAMPLES_PER_LAP = 256
const MARGIN = 2

/** 좌석과 같은 평면 곡선으로 구역의 바닥 모양을 만든다. 층이 겹치면 뒤에 오는 위층을 위에 그린다. */
export function sectionMap(spec: StadiumSpec): SectionMap {
  const heights = [...new Set(spec.tiers.map(({ baseHeight }) => baseHeight))].sort((a, b) => a - b)
  const sections = spec.tiers.flatMap(({ plan, arc, sections, rows, rowDepth, baseHeight }) => {
    const level = heights.indexOf(baseHeight)
    const width = (arc.to - arc.from) / sections.length
    const samples = Math.max(MIN_SAMPLES, Math.ceil(width * SAMPLES_PER_LAP))
    // 눈은 열 가운데에 있으므로 첫 열 앞과 마지막 열 뒤로 반 열씩 넓힌다.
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
  const { field, goalLabels } = spec
  return { sections, field, goalLabels, halfWidth: reach(0), halfHeight: reach(1) }
}
