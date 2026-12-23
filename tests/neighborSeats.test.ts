import { describe, expect, it } from 'vitest'
import { jamsilBaseball } from '../src/data/jamsilBaseball'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'
import { neighborSeats } from '../src/domain/neighborSeats'

describe('neighborSeats', () => {
  const seats = generateSeats(oval)
  const seatById = (id: string) => seats.find((seat) => seat.id === id)!
  const row = seats.filter(({ section, row }) => section === 'A' && row === 1)

  it('returns the seats on both sides', () => {
    const { previous, next } = neighborSeats(seats, seatById('oval-A-1-6'))
    expect([previous?.id, next?.id]).toEqual(['oval-A-1-5', 'oval-A-1-7'])
  })

  it('stops at both ends of the row', () => {
    expect(neighborSeats(seats, row[0])).toEqual({ previous: null, next: row[1] })
    expect(neighborSeats(seats, row.at(-1)!)).toEqual({ previous: row.at(-2), next: null })
  })

  it('goes by number, whatever the order and however large the gaps', () => {
    const shuffled = [row[7], row[0], row[3], seatById('oval-A-2-5'), seatById('oval-B-1-5')]
    expect(neighborSeats(shuffled, row[3])).toEqual({ previous: row[0], next: row[7] })
  })

  it('walks a whole row of a real venue without leaving it', () => {
    const all = generateSeats(jamsilBaseball)
    const last = all.at(-1)!
    const inRow = all.filter(({ section, row }) => section === last.section && row === last.row)
    const walked = [inRow[0]]
    for (let next = neighborSeats(all, inRow[0]).next; next; next = neighborSeats(all, next).next) {
      walked.push(next)
    }
    expect(walked).toEqual(inRow)
  })
})
