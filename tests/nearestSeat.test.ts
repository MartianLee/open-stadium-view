import { describe, expect, it } from 'vitest'
import { daeguImBankPark } from '../src/data/daeguImBankPark'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'
import { nearestSeat } from '../src/domain/nearestSeat'

describe('nearestSeat', () => {
  const daegu = generateSeats(daeguImBankPark)

  it('returns an existing seat as is', () => {
    expect(nearestSeat(generateSeats(oval), 'A', 8, 6)?.id).toBe('oval-A-8-6')
  })

  it('snaps a row the section lacks to the nearest row', () => {
    // Move from row 11 on level 2 to level 1, which has only seven rows.
    expect(nearestSeat(daegu, '1E1', 11, 1)).toMatchObject({ section: '1E1', row: 7, seat: 1 })
  })

  it('snaps a number the row lacks to the nearest number', () => {
    const row = daegu.filter((seat) => seat.section === '1E1' && seat.row === 1)
    expect(nearestSeat(daegu, '1E1', 1, 999)).toBe(row.at(-1))
    expect(nearestSeat(daegu, '1E1', 1, 0)).toBe(row[0])
  })

  it('is undefined for an unknown section', () => {
    expect(nearestSeat(daegu, 'missing', 1, 1)).toBeUndefined()
  })
})
