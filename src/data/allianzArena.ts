import { planBreaks } from '../domain/plan'
import type { Obstacle, StadiumSpec, TierSpec } from '../domain/types'

const rowDepth = 0.8 // 추정
const sides = ['E', 'NE', 'N', 'NW', 'W', 'SW', 'S', 'SE'] // +Z에서 +X(북) 방향

function stands(
  level: number,
  angle: number,
  d0: number,
  corners: number,
  profile: Pick<TierSpec, 'rows' | 'baseHeight' | 'sectionFill'>,
): TierSpec[] {
  // 공용 모델은 눈을 열 중앙에 두므로 문서 추정 0.5m 대신 0.4m를 더해 앞 끝 이격을 유지한다.
  const d = d0 + rowDepth / 2
  const plan = {
    kind: 'roundedRect' as const,
    halfX: 60 + d, // 계산, 내부 길이 120m 기준
    halfZ: 41.5 + d, // 계산, 내부 폭 83m 기준
    cornerRadius: 7.5 + d, // 추정, 모서리에도 같은 이격 적용
  }
  const breaks = planBreaks(plan)
  const bounds = [breaks[7] - 1, ...breaks]
  const counts = [7, corners, 5, corners] // 추정, 긴 변과 짧은 변 사이에 모서리 배치

  return sides.map((side, i) => ({
    id: level + side,
    plan,
    arc: { from: bounds[i], to: bounds[i + 1] },
    // 공식 블록 위치는 일부만 확인돼 층과 방향을 조합한 자체 이름을 쓴다.
    sections: Array.from({ length: counts[i % 4] }, (_, j) => level + side + (j + 1)),
    ...profile,
    seating: { kind: 'pitch', pitch: 0.5 }, // 추정
    rowDepth,
    rise: rowDepth * Math.tan(angle * Math.PI / 180), // 계산, 확인된 경사와 추정 열 깊이
    eyeHeight: 1.2, // 추정
    underside: level === 1 ? 'ground' : 'slab',
  }))
}

function scoreboard(id: string, x: number): Obstacle {
  // 축에 정렬된 상자라 확인된 전방 기울기 10°는 생략한다.
  return {
    id,
    kind: 'scoreboard',
    center: [x, 42.5, 0], // 확인 높이 42.5m를 중심으로 추정
    size: [0.5, 9.2, 21.6], // 두께 추정, 높이와 폭 확인
  }
}

export const allianzArena: StadiumSpec = {
  id: 'allianz-arena',
  name: '알리안츠 아레나',
  note: '공개 자료와 추정치로 만든 단순 모델입니다. 실제 좌석에서 보는 시야와 다를 수 있습니다.',
  research: 'docs/venues/allianz-arena.md',
  sport: 'football',
  field: { length: 105, width: 68 }, // 확인
  goalLabels: { plusX: '북쪽 골대', minusX: '남쪽 골대' },
  northTurn: 0.25,
  lighting: {
    indoor: null,
    horizontalLux: 2500, // 추정, 확인한 주 카메라 방향 조도를 대신 씀
    fixtureCount: 296,
    lights: [ // 높이 확인, 평면 위치 추정
      { position: [32.5, 45, 46.5], weight: 1 },
      { position: [32.5, 45, -46.5], weight: 1 },
      { position: [-32.5, 45, 46.5], weight: 1 },
      { position: [-32.5, 45, -46.5], weight: 1 },
    ],
    note: '조명 296등과 높이 45m는 공개 자료이고 평면 위치와 수평조도는 추정입니다.',
  },
  // 확인, 전 좌석제 70,000석 기준. 리그 경기 75,024명은 입석 포함.
  tiers: [
    ...stands(1, 24, 0, 2, { // 경사 24° 확인, 시작 거리와 모서리 구역 수 추정
      rows: 26, // 추정
      baseHeight: 1, // 추정
      sectionFill: 0.895, // 추정
    }),
    ...stands(2, 30, 18, 5, { // 경사 30° 확인, 시작 거리와 모서리 구역 수 추정
      rows: 25, // 추정
      baseHeight: 11.8, // 추정
      sectionFill: 0.865, // 추정
    }),
    ...stands(3, 34, 37, 6, { // 경사 34° 확인, 시작 거리와 모서리 구역 수 추정
      rows: 22, // 추정
      baseHeight: 25.5, // 추정
      sectionFill: 0.85, // 추정
    }),
  ],
  defaultFov: 60, // 공용 예시와 같은 화면 설정
  obstacles: [scoreboard('north', 64), scoreboard('south', -64)], // X 위치 추정
}
