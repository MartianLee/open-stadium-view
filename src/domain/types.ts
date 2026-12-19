// 길이는 m, 각도는 도 단위다. 원점은 피치 중앙이고
// X는 골대 간 방향, Y는 위, Z는 그와 직각인 옆줄 관중석 방향이다.

export type Vec3 = [number, number, number]

export interface Seat {
  id: string
  stadiumId: string
  section: string
  row: number
  seat: number
  position: Vec3 // 착석한 관객의 눈 위치
  yaw: number // 좌석이 등진 방향의 Y축 회전각(라디안)
  lookAt: Vec3
  fov: number // 수직 시야각
}

export interface Obstacle {
  id: string
  kind: 'rail' | 'pillar' | 'scoreboard'
  center: Vec3
  size: Vec3 // 축에 정렬된 박스의 전체 폭, 높이, 깊이
}

/** 첫 열의 눈 위치가 지나는 평면 곡선이다. */
export type PlanSpec =
  | { kind: 'ellipse'; radiusX: number; radiusZ: number }
  | { kind: 'roundedRect'; halfX: number; halfZ: number; cornerRadius: number }
  | { kind: 'chamferedRect'; halfX: number; halfZ: number; chamfer: number } // 45°로 자른 팔각형

/** 모든 열의 좌석 수가 같거나, 간격을 지키며 열 길이에 맞춰 늘어난다. */
export type SeatingSpec =
  | { kind: 'fixed'; seatsPerRow: number }
  | { kind: 'pitch'; pitch: number }

/** 같은 단면을 쓰는 관중석 한 덩어리다. 층이나 한쪽 스탠드를 나타낸다. */
export interface TierSpec {
  id: string
  plan: PlanSpec
  // 바퀴 단위 구간이다. 0은 +Z, 0.25는 +X, 0.5는 -Z, 0.75는 -X 변의 가운데다.
  arc: { from: number; to: number }
  sections: string[] // from에서 to로 가는 순서의 구역 이름. 경기장 안에서 겹치지 않는다.
  sectionFill: number // 구역 폭에서 좌석이 차지하는 비율. 나머지는 통로다.
  seating: SeatingSpec // 한 구역, 한 열의 좌석 수를 정한다.
  rows: number
  rowDepth: number
  baseHeight: number // 첫 열 바닥 높이
  rise: number
  eyeHeight: number
  underside: 'ground' | 'slab' // 지면까지 채우거나 떠 있는 판으로 만든다.
}

/** 실내는 코트와 관중석을 나눠 천장에서 비춘다. 시간과 날씨의 영향을 받지 않는다. */
export interface IndoorLighting {
  seatingLux: number // 관중석 구역의 평균 수평조도
  grid: { length: number; width: number; height: number } // 조명을 다는 천장 그리드의 X, Z 폭과 높이
}

/** 경기용 조명이다. 여러 등기구를 대표 광원 1~4개로 묶는다. */
export interface MatchLighting {
  indoor: IndoorLighting | null // 실외는 null
  horizontalLux: number // 경기면 평균 수평조도
  fixtureCount: number | null // 등기구 수. 추정일 수 있으며 미상이면 null
  lights: Array<{ position: Vec3; weight: number }> // weight는 상대 출력
  note: string // 조명 값의 근거를 화면에 알리는 문장
}

/** 전광판 박스의 네 옆면에 붙는 화면이다. 표시 전용이며 시야 판정에는 쓰지 않는다. */
export interface ScreenSpec {
  obstacleId: string
  side: { width: number; height: number } // ±Z를 향하는 두 면
  end: { width: number; height: number } // ±X를 향하는 두 면
}

export interface StadiumSpec {
  id: string
  name: string
  note: string // 모델의 근거와 한계를 화면에 알리는 문장
  research: string | null // 값의 근거를 적은 조사 문서의 저장소 경로. 가상 경기장은 null
  sport: 'football' | 'basketball'
  field: { length: number; width: number }
  goalLabels: { plusX: string; minusX: string } // 실제 방위에 맞춘 골대 이름
  northTurn: number // 북쪽의 turn. 해의 방향을 정한다.
  lighting: MatchLighting
  tiers: TierSpec[]
  defaultFov: number
  screens?: ScreenSpec
  obstacles: Obstacle[]
}

export interface StadiumSource {
  list(): Array<{ id: string; name: string }>
  load(id: string): Promise<{ spec: StadiumSpec; seats: Seat[] }>
}

export interface SeatPhotoSource {
  list(seatId: string): Promise<Array<{ url: string; caption: string }>>
}
