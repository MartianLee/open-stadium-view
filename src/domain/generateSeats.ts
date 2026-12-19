import type { Seat, StadiumSpec } from './types'

const FIRST_SECTION_CODE = 'A'.charCodeAt(0)
// 구역 각도의 90%에만 좌석을 놓고 나머지는 통로로 남긴다.
const SECTION_FILL = 0.9

/** 구역 → 열 → 좌석 번호 순서로 좌석을 만든다. */
export function generateSeats(spec: StadiumSpec): Seat[] {
  const { stands } = spec
  const seats: Seat[] = []

  for (let i = 0; i < stands.sections; i++) {
    const section = String.fromCharCode(FIRST_SECTION_CODE + i)
    for (let row = 1; row <= stands.rows; row++) {
      const depth = (row - 1) * stands.rowDepth
      const eyeY = stands.baseHeight + (row - 1) * stands.rise + stands.eyeHeight
      for (let seat = 1; seat <= stands.seatsPerRow; seat++) {
        const offset = (seat - (stands.seatsPerRow + 1) / 2) / stands.seatsPerRow
        const theta = (2 * Math.PI * (i + SECTION_FILL * offset)) / stands.sections
        seats.push({
          id: `${spec.id}-${section}-${row}-${seat}`,
          stadiumId: spec.id,
          section,
          row,
          seat,
          position: [
            (stands.radiusX + depth) * Math.sin(theta),
            eyeY,
            (stands.radiusZ + depth) * Math.cos(theta),
          ],
          lookAt: [0, 0, 0],
          fov: spec.defaultFov,
        })
      }
    }
  }

  return seats
}
