import { planPerimeter } from '../domain/plan'
import type { PlanSpec, StadiumSpec } from '../domain/types'

// 조사 문서 4.1의 추정 기준선에서 첫 열 눈 위치까지 평행 이동한다.
function plan(d0: number): PlanSpec {
  return { kind: 'roundedRect', halfX: 17.2 + d0, halfZ: 9.6 + d0, cornerRadius: 2 + d0 }
}

// 공식 번호의 위치가 불분명해 층 이름에 일련번호를 붙인 자체 구역명을 쓴다.
function ring(name: string, count: number, d0: number) {
  return {
    plan: plan(d0),
    arc: { from: 0, to: 1 },
    sections: Array.from({ length: count }, (_, i) => name + (i + 1)),
    eyeHeight: 1.2, // 추정
  }
}

// 계산, 전체 열의 평균 구역 길이에서 통로 1.2m(추정)를 제외하고 개방률을 적용한다.
function generalSeats(
  name: string,
  count: number,
  d0: number,
  rows: number,
  rowDepth: number,
  openness: number,
) {
  const averageLength = planPerimeter(plan(d0 + (rows - 1) * rowDepth / 2)) / count
  return {
    ...ring(name, count, d0),
    rows,
    rowDepth,
    sectionFill: (1 - 1.2 / averageLength) * openness,
    underside: 'ground' as const,
  }
}

// 계산, 실마다 첫 열 좌석 간격을 0.60m(추정)로 맞춘다.
function rooms(name: string, count: number, d0: number, seatsPerRow: number) {
  const tier = ring(name, count, d0)
  return {
    ...tier,
    sectionFill: (seatsPerRow * 0.6 * count) / planPerimeter(tier.plan),
    seating: { kind: 'fixed' as const, seatsPerRow },
    underside: 'slab' as const,
  }
}

const standardPitch = 0.51 // 추정, 하단과 상단의 일반 좌석 간격

export const chaseCenter: StadiumSpec = {
  id: 'chase-center',
  name: '체이스 센터',
  note: '공개 자료와 추정치로 만든 단순 모델로 실제 좌석 시야와 다를 수 있습니다. 전광판 하단 높이 12m는 추정값이며, 실제로 더 낮으면 상단 좌석의 판정이 달라질 수 있습니다.',
  research: 'docs/venues/chase-center.md',
  sport: 'basketball',
  field: { length: 28.651, width: 15.24 }, // 확인
  goalLabels: { plusX: '북쪽 골대', minusX: '남쪽 골대' },
  northTurn: 0.25,
  lighting: {
    indoor: {
      seatingLux: 1200, // 추정, 관중석 전용 구역이 있다는 사실만 확인
      grid: { length: 84.4, width: 54.9, height: 29.4 }, // 확인, 277 × 180ft와 96ft 6in. 긴 쪽을 X로 추정
    },
    horizontalLux: 2150, // 추정, NBA 기준 충족을 보증한 다른 경기장의 200fc
    fixtureCount: null,
    lights: [ // 추정, 확인한 그리드 높이에 달린다고 가정
      { position: [15, 29.4, 15], weight: 1 },
      { position: [15, 29.4, -15], weight: 1 },
      { position: [-15, 29.4, 15], weight: 1 },
      { position: [-15, 29.4, -15], weight: 1 },
    ],
    note: '코트와 관중석을 나눠 비추는 방식은 공개 자료이고 조명의 위치와 밝기는 추정입니다.',
  },
  // 4.2의 구역 수, 시작 거리, 열 수, 단 깊이, 개방률, 좌석 간격과 단면은 별도 표기 외 추정이다.
  tiers: [
    {
      id: 'F',
      ...generalSeats('코트사이드', 4, 0, 3, 0.9, 0.6),
      seating: { kind: 'pitch', pitch: 0.56 },
      baseHeight: 0,
      rise: 0.2,
    },
    {
      id: 'L1',
      ...generalSeats('하단앞', 22, 3, 13, 0.86, 0.95),
      seating: { kind: 'pitch', pitch: standardPitch },
      baseHeight: 0.8,
      rise: 0.36,
    },
    {
      id: 'L2',
      ...generalSeats('하단뒤', 24, 14.4, 22, 0.84, 0.96),
      seating: { kind: 'pitch', pitch: standardPitch },
      baseHeight: 5.54,
      rise: 0.42,
    },
    {
      id: 'S',
      ...rooms('스위트', 44, 30, 8), // 확인 44실, 계산 실당 16석을 두 열로 배분
      rows: 2,
      rowDepth: 0.95,
      baseHeight: 16.8,
      rise: 0.45,
    },
    {
      id: 'B',
      ...rooms('시어터박스', 60, 32, 4), // 확인 60실 × 4석
      rows: 1,
      rowDepth: 1,
      baseHeight: 18.2,
      rise: 0,
    },
    {
      id: 'U',
      ...generalSeats('상단', 25, 33, 11, 0.84, 0.78),
      seating: { kind: 'pitch', pitch: standardPitch },
      baseHeight: 19.5,
      rise: 0.58,
    },
  ],
  defaultFov: 60, // 예시와 같은 화면 설정
  // 패널 크기 확인, 박스 옆면 중앙이라는 위치는 추정
  screens: {
    obstacleId: 'SB-body',
    side: { width: 17.49, height: 10.59 },
    end: { width: 8.34, height: 10.59 },
  },
  obstacles: [
    // 패널 크기는 확인했으나 하단 높이 12m와 두 박스로 근사한 외형은 추정이다.
    { id: 'SB-body', kind: 'scoreboard', center: [0, 17.97, 0], size: [20.3, 11.93, 11.1] },
    // 최대 폭 25.22m와 링 높이 2.60m 확인, 깊이 16.05m 추정
    { id: 'SB-halo', kind: 'scoreboard', center: [0, 25.23, 0], size: [25.22, 2.6, 16.05] },
  ],
}
