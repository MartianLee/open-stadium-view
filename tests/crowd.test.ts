import { describe, expect, it } from 'vitest'
import { oval } from '../src/data/oval'
import { tottenhamHotspur } from '../src/data/tottenhamHotspur'
import { arrivals, OCCUPANCIES } from '../src/domain/crowd'
import { insideField, sampleField } from '../src/domain/field'
import { generateSeats } from '../src/domain/generateSeats'

const venues = [oval, tottenhamHotspur].map((spec) => ({ name: spec.name, seats: generateSeats(spec) }))

describe.each(venues)('$name crowd', ({ seats }) => {
  const arrival = arrivals(seats)
  const taken = (level: number) => seats.filter((_, index) => arrival[index] <= level)

  it.each(OCCUPANCIES.map(({ label, share }, level) => ({ label, share, level })))(
    '$label takes that share of the seats',
    ({ share, level }) => {
      expect(Math.abs(taken(level).length / seats.length - share)).toBeLessThan(0.01)
    },
  )

  it('keeps the share in every small part of a row, not only on average', () => {
    const rows = new Map<string, number[]>()
    seats.forEach(({ section, row }, index) => {
      const key = `${section}-${row}`
      rows.set(key, [...(rows.get(key) ?? []), arrival[index]])
    })
    const counts = new Set<string>()
    for (const row of rows.values()) {
      for (let start = 0; start + 10 <= row.length; start += 10) {
        const part = row.slice(start, start + 10)
        counts.add(OCCUPANCIES.map((_, level) => part.filter((own) => own <= level).length).join())
      }
    }
    expect([...counts]).toEqual(['0,3,5,8,10'])
  })

  it('is the same every time and does not depend on the other sections', () => {
    expect(arrivals(seats)).toEqual(arrival)
    const { section } = seats[seats.length - 1]
    const own = seats.filter((seat) => seat.section === section)
    expect([...arrivals(own)]).toEqual([...arrival.slice(-own.length)])
  })

  it('does not repeat one pattern from row to row', () => {
    const pattern = (row: number) =>
      seats.flatMap((seat, index) =>
        seat.section === seats[0].section && seat.row === row && seat.seat <= 10 ? [arrival[index]] : [],
      )
    expect(new Set([1, 2, 3, 4, 5, 6].map((row) => pattern(row).join())).size).toBeGreaterThan(4)
  })
})

describe('sampleField', () => {
  it('spreads the asked number of points evenly over the field', () => {
    const points = sampleField(oval, 400)
    expect(points).toHaveLength(400)
    expect(points.every(([x, z]) => insideField(oval, x, z))).toBe(true)
    for (const sign of [1, -1]) {
      expect(points.filter(([x]) => x * sign > 0).length / 400).toBeCloseTo(0.5, 1)
      expect(points.filter(([, z]) => z * sign > 0).length / 400).toBeCloseTo(0.5, 1)
    }
  })
})
