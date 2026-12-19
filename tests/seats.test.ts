import { describe, expect, it } from 'vitest'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'

describe('generateSeats', () => {
  const seats = generateSeats(oval)

  it('creates 1408 seats with unique IDs', () => {
    expect(seats).toHaveLength(1408)
    expect(new Set(seats.map((seat) => seat.id)).size).toBe(1408)
  })

  it('fills every field in order from A-1-1 to P-8-11', () => {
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

describe('seat coordinates', () => {
  const seats = generateSeats(oval)
  const find = (id: string) => {
    const seat = seats.find((candidate) => candidate.id === id)
    if (!seat) throw new Error(`There is no seat ${id}.`)
    return seat
  }

  it('the eye position of oval-A-1-6 is [0, 2.2, 54]', () => {
    const [x, y, z] = find('oval-A-1-6').position
    expect(x).toBeCloseTo(0)
    expect(y).toBeCloseTo(2.2)
    expect(z).toBeCloseTo(54)
  })

  it('the next row is 0.4 higher and 0.85 farther back', () => {
    const front = find('oval-A-1-6').position
    const back = find('oval-A-2-6').position
    expect(back[1] - front[1]).toBeCloseTo(0.4)
    expect(back[2] - front[2]).toBeCloseTo(0.85)
  })

  it('two rows give 352 seats and keep the first-row IDs', () => {
    const small = generateSeats({ ...oval, tiers: [{ ...oval.tiers[0], rows: 2 }] })
    const firstRowIds = (list: typeof seats) =>
      list.filter((seat) => seat.row === 1).map((seat) => seat.id)
    expect(small).toHaveLength(352)
    expect(firstRowIds(small)).toEqual(firstRowIds(seats))
  })

  // Values computed from the design formulas, separately from the code.
  it.each([
    ['oval-A-1-1', [-12.7968, 2.2, 53.3047]],
    ['oval-A-1-11', [12.7968, 2.2, 53.3047]],
    ['oval-C-4-3', [52.483, 3.4, 43.6496]],
    ['oval-E-1-6', [80.0, 2.2, 0.0]],
    ['oval-I-1-6', [0.0, 2.2, -54.0]],
    ['oval-M-1-6', [-80.0, 2.2, 0.0]],
  ])('the eye position of %s matches the design formula', (id, expected) => {
    find(id).position.forEach((value, axis) => expect(value).toBeCloseTo(expected[axis], 3))
  })
})

describe('levels with a seat pitch', () => {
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

  it('back rows gain seats and keep at least the given pitch', () => {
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

  it('seat numbers run from 1 without gaps in every row', () => {
    const list = inRow('C', 5)
    expect(list.map((seat) => seat.seat)).toEqual(list.map((_, index) => index + 1))
  })
})
