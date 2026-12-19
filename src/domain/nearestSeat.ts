import type { Seat } from './types'

const closest = (values: number[], wanted: number) =>
  values.reduce((best, value) =>
    Math.abs(value - wanted) < Math.abs(best - wanted) ? value : best,
  )

/** 구역마다 열 수가, 열마다 좌석 수가 다르므로 없는 열과 번호는 가장 가까운 것으로 맞춘다. */
export function nearestSeat(seats: Seat[], section: string, row: number, number: number) {
  const inSection = seats.filter((seat) => seat.section === section)
  if (!inSection.length) return undefined
  const nearestRow = closest(inSection.map((seat) => seat.row), row)
  const inRow = inSection.filter((seat) => seat.row === nearestRow)
  const nearestNumber = closest(inRow.map((seat) => seat.seat), number)
  return inRow.find((seat) => seat.seat === nearestNumber)
}
