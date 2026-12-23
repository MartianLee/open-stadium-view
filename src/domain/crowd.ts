import type { Seat } from './types'

/** Shares of taken seats to choose from, in rising order. The IDs are also the values in the address. */
export const OCCUPANCIES = [
  { id: 'empty', label: 'Empty', share: 0 },
  { id: '30', label: '30%', share: 0.3 },
  { id: '50', label: '50%', share: 0.5 },
  { id: '80', label: '80%', share: 0.8 },
  { id: 'full', label: 'Full', share: 1 },
] as const

export type OccupancyId = (typeof OCCUPANCIES)[number]['id']

const BLOCK = 10 // Rows are split into blocks of this many seats, and each full one holds the exact share.

/**
 * For each seat, the index of the first occupancy at which it is taken. Whoever is there at 30% is
 * therefore also there at 50%, 80% and full. Only the seat IDs decide, so the result never changes.
 * Expects the seats of a row next to each other, as generateSeats returns them.
 */
export function arrivals(seats: Seat[]): Uint8Array {
  const result = new Uint8Array(seats.length)
  const blockOf = ({ seat }: Seat) => Math.floor((seat - 1) / BLOCK)
  for (let start = 0, end = 0; start < seats.length; start = end) {
    const first = seats[start]
    while (
      end < seats.length &&
      seats[end].row === first.row &&
      seats[end].section === first.section &&
      blockOf(seats[end]) === blockOf(first)
    ) {
      end++
    }
    // Deciding seat by seat would leave some rows far too full, so the seats of a block take turns.
    const turns = Array.from({ length: end - start }, (_, i) => ({
      index: start + i,
      lot: hashId(seats[start + i].id),
    })).sort((a, b) => a.lot - b.lot)
    // Short blocks at the end of a row cannot hold the exact share, so each one is rounded its own way.
    const offset = (turns[0].lot * 7919) % 1
    turns.forEach(({ index }, turn) => {
      const place = (turn + offset) / turns.length
      result[index] = OCCUPANCIES.findIndex(({ share }) => place < share)
    })
  }
  return result
}

/** A number in [0, 1) that depends only on the text (FNV-1a with a final mix). */
export function hashId(id: string): number {
  let hash = 0x811c9dc5
  for (let i = 0; i < id.length; i++) hash = Math.imul(hash ^ id.charCodeAt(i), 0x01000193)
  hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b)
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35)
  return ((hash ^ (hash >>> 16)) >>> 0) / 2 ** 32
}
