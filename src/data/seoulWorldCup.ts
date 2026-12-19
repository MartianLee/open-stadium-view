import { planBreaks } from '../domain/plan'
import type { StadiumSpec, TierSpec } from '../domain/types'

const field = { length: 105, width: 68 } // 확인
const halfX = field.length / 2 + 17 // 계산, 골라인 이격 17m 확인
const halfZ = field.width / 2 + 11 // 계산, 터치라인 이격 11m 확인
const chamfer = 20 // 추정, 하층 첫 열의 45° 절단 길이

// +Z(동)에서 +X(북) 쪽으로 돈다. 공식 구역의 층과 순서가 불명확해 자체 이름을 쓴다.
// 추정, 총 68구역(계산)을 층마다 34개씩 나누고 변 길이에 따라 배분한다.
const sides = [
  ['E', 8], ['NE', 2], ['N', 5], ['NW', 2],
  ['W', 8], ['SW', 2], ['S', 5], ['SE', 2],
] as const

function stands(
  level: number,
  offset: number,
  profile: Pick<TierSpec, 'rows' | 'baseHeight' | 'rise' | 'sectionFill'>,
): TierSpec[] {
  const plan = {
    kind: 'chamferedRect' as const,
    halfX: halfX + offset,
    halfZ: halfZ + offset,
    chamfer: chamfer + (2 - Math.SQRT2) * offset, // 계산, 평행 이동한 팔각형
  }
  const breaks = planBreaks(plan)
  const bounds = [breaks[7] - 1, ...breaks] // 동쪽 변의 시작점은 0바퀴 직전이다.

  return sides.map(([side, count], i) => ({
    id: level + side,
    plan,
    arc: { from: bounds[i], to: bounds[i + 1] },
    sections: Array.from({ length: count }, (_, j) => level + side + (j + 1)),
    ...profile,
    seating: { kind: 'pitch', pitch: 0.48 }, // 추정
    rowDepth: 0.8, // 추정
    eyeHeight: 1.2, // 추정
    underside: 'ground', // 추정, 상층 앞 끝과 하층 뒤 끝 사이에 1m 간격이 있다.
  }))
}

export const seoulWorldCup: StadiumSpec = {
  id: 'seoul-world-cup',
  name: '서울월드컵경기장',
  note: '공개 자료와 추정치로 만든 단순 모델입니다. 실제 좌석에서 보는 시야와 다를 수 있습니다.',
  research: 'docs/venues/seoul-world-cup.md',
  sport: 'football',
  field,
  goalLabels: { plusX: '북쪽 골대', minusX: '남쪽 골대' },
  northTurn: 0.25,
  lighting: {
    indoor: null,
    horizontalLux: 2590, // 확인한 평균 조도, 측정면은 수평으로 추정
    fixtureCount: 336, // 추정, 268등에 증설 68개소를 68등으로 보고 더함
    lights: [ // 추정, 지붕 안쪽 끝
      { position: [37.75, 46, 51], weight: 1 },
      { position: [37.75, 46, -51], weight: 1 },
      { position: [-37.75, 46, 51], weight: 1 },
      { position: [-37.75, 46, -51], weight: 1 },
    ],
    note: '평균 조도 2,590 lux는 공개 자료지만 측정면은 밝혀지지 않았고 조명 위치는 추정입니다.',
  },
  // 확인, 총 66,704석 중 기타 2,138석을 제외한 하층 30,566석과 상층 34,000석이 대상이다.
  tiers: [
    ...stands(1, 0, { // 하층 첫 열 눈 위치가 기준
      rows: 33, // 추정
      baseHeight: 1.5, // 추정
      rise: 0.3625, // 추정, 약 24.4°
      sectionFill: 0.8964, // 추정
    }),
    ...stands(2, 27.4, { // 추정, 상층 첫 열 눈 위치까지의 수평 거리
      rows: 27, // 추정
      baseHeight: 20.2, // 추정
      rise: 0.51, // 추정, 약 32.5°
      sectionFill: 0.9135, // 추정
    }),
  ],
  defaultFov: 60, // 가상 경기장 예시와 같은 화면 설정
  obstacles: [], // 난간, 마스트, 전광판의 위치나 크기가 미확인이다.
}
