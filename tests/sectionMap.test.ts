import { describe, expect, it } from 'vitest'
import { localStadium } from '../src/data/localStadium'
import { insideField } from '../src/domain/field'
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

  it('names sit on the part of a section that upper levels leave visible', async () => {
    const { spec } = await localStadium.load(id)
    const { sections } = sectionMap(spec)
    const covered = sections.filter(({ label }, index) =>
      sections.slice(index + 1).some(({ outline }) => contains(outline, label)),
    )
    expect(covered.map(({ section }) => section)).toEqual([])
    for (const { section, size } of sections) expect(size.depth, section).toBeGreaterThanOrEqual(1) // Chase Center's boxes have one row.
  })

  it('outlines stay within the map and do not overlap the field', async () => {
    const { spec } = await localStadium.load(id)
    const { sections, halfWidth, halfHeight, field } = sectionMap(spec)
    expect({ length: field.length, width: field.width }).toEqual(spec.field)
    // The drawn field must be the same area that players, rain and the shared checks use.
    const { length, width } = spec.field
    for (let x = -length / 2 - 2; x <= length / 2 + 2; x += 1.7) {
      for (let y = -width / 2 - 2; y <= width / 2 + 2; y += 1.7) {
        // Skip a thin band, because curves are drawn with short straight lines.
        if (insideField(spec, x, y, 0.1) !== insideField(spec, x, y, -0.1)) continue
        expect(contains(field.outline, [x, y]), `${x}, ${y}`).toBe(insideField(spec, x, y))
      }
    }
    for (const { section, outline } of sections) {
      for (const [x, y] of outline) {
        expect(Math.abs(x), section).toBeLessThanOrEqual(halfWidth)
        expect(Math.abs(y), section).toBeLessThanOrEqual(halfHeight)
        expect(insideField(spec, x, y), section).toBe(false)
      }
    }
  })
})
