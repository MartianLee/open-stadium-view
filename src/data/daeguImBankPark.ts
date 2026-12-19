import { planBreaks } from '../domain/plan'
import type { StadiumSpec, TierSpec } from '../domain/types'

const field = { length: 105, width: 68 } // 추정, 경기선은 K리그 권고 규격
const setback = 7 // 확인, 보도된 거리의 기준을 네 면의 경기선으로 추정
const rowDepth = 0.8 // 추정
const lowerRows = 7 // 추정
const upperStart = lowerRows * rowDepth + 2 // 계산, 층 사이 통로 폭은 2m로 추정

// N석 5구역은 확인, 나머지 구역 수와 층별 배치는 추정.
// W석 700석 보도가 전체를 뜻하는지 불명확해 E석과 대칭으로 둔다.
const sides = [
  ['E', 10], ['NE', 1], ['N', 5], ['NW', 1],
  ['W', 10], ['SW', 1], ['S', 5], ['SE', 1],
] as const

function stands(
  level: number,
  start: number,
  profile: Pick<TierSpec, 'rows' | 'baseHeight' | 'rise'>,
): TierSpec[] {
  const offset = start + rowDepth / 2 // 계산, 1층 앞 끝부터 해당 층 첫 열 눈까지
  const plan = {
    kind: 'chamferedRect' as const,
    halfX: field.length / 2 + setback + offset, // 계산
    halfZ: field.width / 2 + setback + offset, // 계산
    chamfer: 10.5 + (2 - Math.SQRT2) * offset, // 계산, 추정한 앞 끝 절단 길이에 평행 이동분을 더한다.
  }
  const breaks = planBreaks(plan)
  // E석 양 끝을 정확히 대칭으로 둬 중앙 구역 경계가 반올림 오차로 0바퀴를 벗어나지 않게 한다.
  const bounds = [-breaks[0], ...breaks]

  return sides.map(([side, count], i) => ({
    id: level + side,
    plan,
    arc: { from: bounds[i], to: bounds[i + 1] },
    // 공식 번호의 층과 순서가 미확인이라 층, 방위, 순번으로 자체 이름을 만든다.
    sections: Array.from({ length: count }, (_, j) => level + side + (j + 1)),
    sectionFill: 0.813, // 추정, 뒷열이 길어지는 배치에서 개장 시 12,415석에 맞춘 비율
    seating: { kind: 'pitch', pitch: 0.5 }, // 추정
    ...profile,
    rowDepth,
    eyeHeight: 1.2, // 추정, S석 스탠딩도 착석 기준으로 단순화
    underside: 'ground', // 추정, 두 층 사이에 통로가 있어 겹치지 않는다.
  }))
}

export const daeguImBankPark: StadiumSpec = {
  id: 'daegu-im-bank-park',
  name: '대구iM뱅크파크',
  note: '개장 당시 공개 자료와 추정치로 만든 단순 모델입니다. 실제 좌석에서 보는 시야와 다를 수 있습니다.',
  research: 'docs/venues/daegu-im-bank-park.md',
  sport: 'football',
  field,
  goalLabels: { plusX: '북쪽 골대', minusX: '남쪽 골대' },
  northTurn: 0.25,
  lighting: {
    indoor: null,
    horizontalLux: 1200, // 추정, K리그 규정의 하한
    fixtureCount: null,
    lights: [ // 추정, 지붕 앞 끝
      { position: [29.75, 20, 41], weight: 1 },
      { position: [29.75, 20, -41], weight: 1 },
      { position: [-29.75, 20, 41], weight: 1 },
      { position: [-29.75, 20, -41], weight: 1 },
    ],
    note: '공개된 조명 자료가 없어 K리그 하한 1,200 lux와 추정 위치를 씁니다.',
  },
  tiers: [
    ...stands(1, 0, { rows: lowerRows, baseHeight: 1.5, rise: 0.4 }), // 추정, 경사 26.6°(계산)
    ...stands(2, upperStart, { rows: 11, baseHeight: 5.5, rise: 0.52 }), // 추정, 경사 33.0°(계산)
  ],
  defaultFov: 60, // 공통 화면 설정
  obstacles: [], // 난간 치수와 보조 전광판의 좌표는 미확인이고, 최상단 펜스 뒤의 추가 원정석은 제외한다.
}
