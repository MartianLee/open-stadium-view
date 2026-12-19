import { describe, expect, it } from 'vitest'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'

describe('generateSeats', () => {
  const seats = generateSeats(oval)

  it('총 1408석을 만들고 ID가 모두 다르다', () => {
    expect(seats).toHaveLength(1408)
    expect(new Set(seats.map((seat) => seat.id)).size).toBe(1408)
  })

  it('A-1-1에서 P-8-11까지 순서대로 모든 필드를 채운다', () => {
    expect(seats[0]).toMatchObject({
      id: 'oval-A-1-1',
      stadiumId: 'oval',
      section: 'A',
      row: 1,
      seat: 1,
      lookAt: [0, 0, 0],
      fov: 60,
    })
    expect(seats.at(-1)?.id).toBe('oval-P-8-11')
  })
})

describe('좌석 좌표', () => {
  const seats = generateSeats(oval)
  const find = (id: string) => {
    const seat = seats.find((candidate) => candidate.id === id)
    if (!seat) throw new Error(`${id} 좌석이 없습니다.`)
    return seat
  }

  it('oval-A-1-6의 눈 위치는 [0, 2.2, 54]다', () => {
    const [x, y, z] = find('oval-A-1-6').position
    expect(x).toBeCloseTo(0)
    expect(y).toBeCloseTo(2.2)
    expect(z).toBeCloseTo(54)
  })

  it('다음 열은 0.4 높고 0.85 뒤에 있다', () => {
    const front = find('oval-A-1-6').position
    const back = find('oval-A-2-6').position
    expect(back[1] - front[1]).toBeCloseTo(0.4)
    expect(back[2] - front[2]).toBeCloseTo(0.85)
  })

  it('2열로 줄이면 352석이고 첫 열 ID는 그대로다', () => {
    const small = generateSeats({ ...oval, tiers: [{ ...oval.tiers[0], rows: 2 }] })
    const firstRowIds = (list: typeof seats) =>
      list.filter((seat) => seat.row === 1).map((seat) => seat.id)
    expect(small).toHaveLength(352)
    expect(firstRowIds(small)).toEqual(firstRowIds(seats))
  })

  // 설계 공식을 코드와 별도로 계산한 값이다.
  it.each([
    ['oval-A-1-1', [-12.7968, 2.2, 53.3047]],
    ['oval-A-1-11', [12.7968, 2.2, 53.3047]],
    ['oval-C-4-3', [52.483, 3.4, 43.6496]],
    ['oval-E-1-6', [80.0, 2.2, 0.0]],
    ['oval-I-1-6', [0.0, 2.2, -54.0]],
    ['oval-M-1-6', [-80.0, 2.2, 0.0]],
  ])('%s의 눈 위치가 설계 공식과 같다', (id, expected) => {
    find(id).position.forEach((value, axis) => expect(value).toBeCloseTo(expected[axis], 3))
  })
})

describe('좌석 간격을 지정한 층', () => {
  const pitch = 0.5
  const seats = generateSeats({
    ...oval,
    tiers: [
      {
        ...oval.tiers[0],
        plan: { kind: 'chamferedRect', halfX: 70, halfZ: 45, chamfer: 20 },
        seating: { kind: 'pitch', pitch },
      },
    ],
  })
  const inRow = (section: string, row: number) =>
    seats.filter((seat) => seat.section === section && seat.row === row)

  it('뒷열로 갈수록 좌석이 늘고 간격은 지정값 이상이다', () => {
    expect(inRow('C', 8).length).toBeGreaterThan(inRow('C', 1).length)
    for (const row of [1, 8]) {
      const list = inRow('A', row)
      const gaps = list.slice(1).map((seat, index) => {
        const [x, , z] = seat.position
        const [px, , pz] = list[index].position
        return Math.hypot(x - px, z - pz)
      })
      expect(Math.min(...gaps)).toBeGreaterThanOrEqual(pitch - 1e-6)
      expect(Math.max(...gaps)).toBeLessThan(pitch * 1.05)
    }
  })

  it('좌석 번호는 열마다 1부터 빠짐없이 이어진다', () => {
    const list = inRow('C', 5)
    expect(list.map((seat) => seat.seat)).toEqual(list.map((_, index) => index + 1))
  })
})
