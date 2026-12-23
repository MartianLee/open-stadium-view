import type { Seat } from './types'

/** The nearest lower and higher numbers in the same row. null at the ends, because it never leaves the row. */
export function neighborSeats(seats: Seat[], { section, row, seat }: Seat) {
  let previous: Seat | null = null
  let next: Seat | null = null
  for (const other of seats) {
    if (other.section !== section || other.row !== row) continue
    if (other.seat < seat && (!previous || other.seat > previous.seat)) previous = other
    if (other.seat > seat && (!next || other.seat < next.seat)) next = other
  }
  return { previous, next }
}
