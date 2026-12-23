import { Box3, Mesh, type PlaneGeometry, Raycaster, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { oval } from '../src/data/oval'
import { fieldHeight, fieldOutline, insideField } from '../src/domain/field'
import { placePlayers } from '../src/domain/players'
import { generateSeats } from '../src/domain/generateSeats'
import { getTargets } from '../src/domain/targets'
import type { StadiumSpec } from '../src/domain/types'
import { createField } from '../src/scene/field'

const rugby: StadiumSpec = { ...oval, sport: 'rugby', field: { length: 112, width: 70 } }
const hockey: StadiumSpec = { ...oval, sport: 'iceHockey', field: { length: 60.96, width: 25.908 } }
const sumo: StadiumSpec = { ...oval, sport: 'sumo', field: { length: 4.55, width: 4.55 } }

describe('targets', () => {
  it('rugby aims at the middle of the crossbars, which stand on the try lines 100 m apart', () => {
    expect(getTargets(rugby).map(({ position }) => position)).toEqual([[0, 0, 0], [50, 2.925, 0], [-50, 2.925, 0]])
  })

  it('ice hockey aims at the middle of each goal, 11 ft inside the boards', () => {
    const [, plus, minus] = getTargets(hockey).map(({ position }) => position)
    expect(plus[0]).toBeCloseTo(27.127, 2)
    expect(plus[1]).toBeCloseTo(0.61)
    expect(minus[0]).toBe(-plus[0])
  })

  it('sumo aims at the raised ring, at its center and both edges', () => {
    expect(getTargets(sumo).map(({ position }) => position)).toEqual([[0, 0.55, 0], [2.275, 0.55, 0], [-2.275, 0.55, 0]])
  })
})

describe('field shape', () => {
  it('a rink has rounded corners and a ring is a circle', () => {
    expect(insideField(hockey, 30, 0)).toBe(true)
    expect(insideField(hockey, 30, 12.5)).toBe(false)
    expect(insideField(hockey, 24, 10.5)).toBe(true)
    expect(insideField(sumo, 2, 0)).toBe(true)
    expect(insideField(sumo, 2, 2)).toBe(false)
  })

  it('the outline lies on the edge of the same area', () => {
    for (const spec of [rugby, hockey, sumo]) {
      for (const [x, z] of fieldOutline(spec)) {
        expect(insideField(spec, x * 0.999, z * 0.999), `${spec.sport} ${x}, ${z}`).toBe(true)
        expect(insideField(spec, x * 1.001, z * 1.001), `${spec.sport} ${x}, ${z}`).toBe(false)
      }
    }
  })
})

describe('players', () => {
  const layouts = (spec: StadiumSpec) => Array.from({ length: 40 }, (_, seed) => placePlayers(spec, seed)).flat()

  it('sumo wrestlers stand on the ring, one on each side', () => {
    for (const { team, position: [x, y] } of layouts(sumo)) {
      expect(y).toBe(fieldHeight(sumo))
      expect(Math.sign(x)).toBe(team === 0 ? 1 : -1)
    }
  })

  it('nobody stands inside a goal or against a post', () => {
    for (const { position: [x, , z] } of layouts(hockey)) {
      expect(Math.abs(Math.abs(x) - 27.6) < 0.9 && Math.abs(z) < 1.2, `${x}, ${z}`).toBe(false)
    }
    for (const { position: [x, , z] } of layouts(rugby)) {
      expect(Math.abs(Math.abs(x) - 50) < 0.5 && Math.abs(z) < 3.2, `${x}, ${z}`).toBe(false)
    }
  })
})

it('the drawn surface is at the height the players and targets use', () => {
  for (const spec of [rugby, hockey, sumo]) {
    const { surface } = createField(spec)
    surface.updateMatrixWorld(true)
    const meshes: Mesh[] = []
    surface.traverse((object) => object instanceof Mesh && meshes.push(object))
    const ray = new Raycaster(new Vector3(0.5, 5, 0.6), new Vector3(0, -1, 0))
    const [hit] = ray.intersectObjects(meshes, false)
    expect(hit.point.y, spec.sport).toBeCloseTo(fieldHeight(spec), 2)
  }
})

it('the rugby and hockey targets lie inside the goals that are drawn', () => {
  for (const spec of [rugby, hockey]) {
    const [plus] = createField(spec).goals
    plus.updateMatrixWorld(true)
    const target = new Vector3(...getTargets(spec)[1].position)
    expect(new Box3().setFromObject(plus).containsPoint(target), spec.sport).toBe(true)
  }
  const [plus] = createField(rugby).goals
  const bar = plus.children.find((part) => Math.abs(part.position.z) < 0.01)!
  expect(bar.position.y).toBeCloseTo(getTargets(rugby)[1].position[1])
})

it('the hockey goal lines end at the boards', () => {
  const lines = createField(hockey).surface.children.filter(
    (part): part is Mesh<PlaneGeometry> => part instanceof Mesh && Math.abs(Math.abs(part.position.x) - 27.127) < 0.01,
  )
  expect(lines).toHaveLength(2)
  const end = lines[0].geometry.parameters.height / 2
  expect(insideField(hockey, 27.127, end - 0.002)).toBe(true)
  expect(insideField(hockey, 27.127, end + 0.002)).toBe(false)
})

it('a seat looks at the center target, also when the ring is raised', () => {
  for (const spec of [rugby, sumo]) {
    expect(generateSeats(spec)[0].lookAt).toEqual(getTargets(spec)[0].position)
  }
})
