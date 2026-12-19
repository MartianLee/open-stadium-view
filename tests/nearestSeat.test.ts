import { describe, expect, it } from 'vitest'
import { daeguImBankPark } from '../src/data/daeguImBankPark'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'
import { nearestSeat } from '../src/domain/nearestSeat'

describe('nearestSeat', () => {
  const daegu = generateSeats(daeguImBankPark)

  it('있는 좌석은 그대로 돌려준다', () => {
    expect(nearestSeat(generateSeats(oval), 'A', 8, 6)?.id).toBe('oval-A-8-6')
  })

  it('구역에 없는 열은 가장 가까운 열로 맞춘다', () => {
    // 2층 11열에서 7열까지만 있는 1층으로 옮긴다.
    expect(nearestSeat(daegu, '1E1', 11, 1)).toMatchObject({ section: '1E1', row: 7, seat: 1 })
  })

  it('열에 없는 번호는 가장 가까운 번호로 맞춘다', () => {
    const row = daegu.filter((seat) => seat.section === '1E1' && seat.row === 1)
    expect(nearestSeat(daegu, '1E1', 1, 999)).toBe(row.at(-1))
    expect(nearestSeat(daegu, '1E1', 1, 0)).toBe(row[0])
  })

  it('없는 구역은 undefined다', () => {
    expect(nearestSeat(daegu, '없음', 1, 1)).toBeUndefined()
  })
})
