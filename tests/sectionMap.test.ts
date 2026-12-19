import { describe, expect, it } from 'vitest'
import { localStadium } from '../src/data/localStadium'
import { sectionMap } from '../src/domain/sectionMap'

type Point = [number, number]

/** Tells inside from outside by counting how often a ray to the right crosses the edges. */
function contains(outline: Point[], [x, y]: Point) {
  let inside = false
  outline.forEach(([ax, ay], index) => {
    const [bx, by] = outline[(index + 1) % outline.length]
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside
  })
  return inside
}

describe.each(localStadium.list())('$name section map', ({ id }) => {
  it('lists every section once, in seat generation order', async () => {
    const { spec, seats } = await localStadium.load(id)
    const names = sectionMap(spec).sections.map(({ section }) => section)
    expect(names).toEqual([...new Set(seats.map(({ section }) => section))])
  })

  it("seats and labels lie inside their own section's outline", async () => {
    const { spec, seats } = await localStadium.load(id)
    const shapes = new Map(sectionMap(spec).sections.map((shape) => [shape.section, shape]))
    const outside = seats
      .filter((_, index) => index % 7 === 0)
      .filter(({ section, position: [x, , z] }) => !contains(shapes.get(section)!.outline, [x, z]))
    expect(outside.map((seat) => seat.id)).toEqual([])
    for (const { section, outline, label } of shapes.values()) {
      expect(contains(outline, label), section).toBe(true)
    }
  })

  it('outlines stay within the map and do not overlap the field', async () => {
    const { spec } = await localStadium.load(id)
    const { sections, halfWidth, halfHeight, field } = sectionMap(spec)
    expect(field).toEqual(spec.field)
    for (const { section, outline } of sections) {
      for (const [x, y] of outline) {
        expect(Math.abs(x), section).toBeLessThanOrEqual(halfWidth)
        expect(Math.abs(y), section).toBeLessThanOrEqual(halfHeight)
        const onField = Math.abs(x) < field.length / 2 && Math.abs(y) < field.width / 2
        expect(onField, section).toBe(false)
      }
    }
  })
})
