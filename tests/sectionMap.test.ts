import { describe, expect, it } from 'vitest'
import { localStadium } from '../src/data/localStadium'
import { sectionMap } from '../src/domain/sectionMap'

type Point = [number, number]

/** 점에서 오른쪽으로 그은 반직선이 변과 만나는 횟수로 안팎을 가린다. */
function contains(outline: Point[], [x, y]: Point) {
  let inside = false
  outline.forEach(([ax, ay], index) => {
    const [bx, by] = outline[(index + 1) % outline.length]
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside
  })
  return inside
}

describe.each(localStadium.list())('$name 구역 지도', ({ id }) => {
  it('모든 구역이 좌석 생성 순서대로 한 번씩 나온다', async () => {
    const { spec, seats } = await localStadium.load(id)
    const names = sectionMap(spec).sections.map(({ section }) => section)
    expect(names).toEqual([...new Set(seats.map(({ section }) => section))])
  })

  it('좌석과 이름표는 자기 구역 도형 안에 있다', async () => {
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

  it('도형은 지도 범위 안에 있고 경기 공간과 겹치지 않는다', async () => {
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
