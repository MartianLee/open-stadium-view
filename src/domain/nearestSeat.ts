import type { Seat } from './types'

const closest = (values: number[], wanted: number) =>
  values.reduce((best, value) =>
    Math.abs(value - wanted) < Math.abs(best - wanted) ? value : best,
  )

/** Sections differ in rows and rows differ in seats, so a missing row or number snaps to the nearest one. */
export function nearestSeat(seats: Seat[], section: string, row: number, number: number) {
  const inSection = seats.filter((seat) => seat.section === section)
  if (!inSection.length) return undefined
  const nearestRow = closest(inSection.map((seat) => seat.row), row)
  const inRow = inSection.filter((seat) => seat.row === nearestRow)
  const nearestNumber = closest(inRow.map((seat) => seat.seat), number)
  return inRow.find((seat) => seat.seat === nearestNumber)
}
