// 길이는 m, 각도는 도 단위다. 원점은 피치 중앙이고
// X는 골대 간 방향, Y는 위, Z는 관중석 A 방향이다.

export type Vec3 = [number, number, number]

export interface Seat {
  id: string
  stadiumId: string
  section: string
  row: number
  seat: number
  position: Vec3 // 착석한 관객의 눈 위치
  lookAt: Vec3
  fov: number // 수직 시야각
}

export interface Obstacle {
  id: string
  kind: 'rail' | 'pillar'
  center: Vec3
  size: Vec3 // 축에 정렬된 박스의 전체 폭, 높이, 깊이
}

export interface StadiumSpec {
  id: string
  field: { length: number; width: number }
  stands: {
    radiusX: number
    radiusZ: number
    sections: number
    rows: number
    seatsPerRow: number
    rowDepth: number
    baseHeight: number
    rise: number
    eyeHeight: number
  }
  defaultFov: number
  obstacles: Obstacle[]
}

export interface StadiumSource {
  load(id: string): Promise<{ spec: StadiumSpec; seats: Seat[] }>
}

export interface SeatPhotoSource {
  list(seatId: string): Promise<Array<{ url: string; caption: string }>>
}
