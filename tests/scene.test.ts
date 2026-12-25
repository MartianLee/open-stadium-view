import {
  Box3,
  Color,
  type FogExp2,
  type InstancedMesh,
  Light,
  type LineSegments,
  Mesh,
  type MeshLambertMaterial,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SpotLight,
  Vector3,
} from 'three'
import { describe, expect, it } from 'vitest'
import { allianzArena } from '../src/data/allianzArena'
import { arthurAshe } from '../src/data/arthurAshe'
import { bellCentre } from '../src/data/bellCentre'
import { centreCourt } from '../src/data/centreCourt'
import { chaseCenter } from '../src/data/chaseCenter'
import { daeguImBankPark } from '../src/data/daeguImBankPark'
import { fenwayPark } from '../src/data/fenwayPark'
import { wrigleyField } from '../src/data/wrigleyField'
import { gocheok } from '../src/data/gocheok'
import { jamsilBaseball } from '../src/data/jamsilBaseball'
import { kokugikan } from '../src/data/kokugikan'
import { kspoDome } from '../src/data/kspoDome'
import { mcg } from '../src/data/mcg'
import { oval } from '../src/data/oval'
import { philippeChatrier } from '../src/data/philippeChatrier'
import { seoulWorldCup } from '../src/data/seoulWorldCup'
import { TIMES, WEATHERS } from '../src/domain/environment'
import { insideField } from '../src/domain/field'
import { generateSeats } from '../src/domain/generateSeats'
import { createStadium } from '../src/scene/createStadium'
import { createEnvironment } from '../src/scene/environment'
import { pickSeat } from '../src/scene/pickSeat'
import { createPlayerFigures } from '../src/scene/players'

const seats = generateSeats(oval)
const stadium = createStadium(oval, seats)
stadium.group.updateMatrixWorld(true)

const worldPosition = (name: string) => {
  const object = stadium.group.getObjectByName(name)
  if (!object) throw new Error(`There is no ${name} object.`)
  return object.getWorldPosition(new Vector3())
}

describe('createStadium', () => {
  it('goal centers are at X ±52.5 and the center circle is at the origin', () => {
    expect(worldPosition('goal-east').x).toBeCloseTo(52.5)
    expect(worldPosition('goal-west').x).toBeCloseTo(-52.5)
    expect(worldPosition('center-circle').x).toBeCloseTo(0)
    expect(worldPosition('center-circle').z).toBeCloseTo(0)
  })

  it('there are 1408 seat instances in the same order as the ID array', () => {
    expect(stadium.seatMesh.count).toBe(1408)
    expect(stadium.seatIds).toHaveLength(1408)
    expect(stadium.seatIds[0]).toBe('oval-A-1-1')
  })
})

describe('pickSeat', () => {
  // The canvas's top left is at (100, 50), which also checks offset handling.
  const rect = { left: 100, top: 50, width: 800, height: 600 }
  const camera = new PerspectiveCamera(45, rect.width / rect.height, 0.1, 1000)
  camera.position.set(0, 60, 0)
  camera.lookAt(0, 2, 54)
  camera.updateMatrixWorld(true)

  const pointerAt = (id: string) => {
    const seat = seats.find((candidate) => candidate.id === id)!
    const [x, y, z] = seat.position
    const ndc = new Vector3(x, y - 0.8, z).project(camera)
    return {
      clientX: rect.left + ((ndc.x + 1) / 2) * rect.width,
      clientY: rect.top + ((1 - ndc.y) / 2) * rect.height,
    }
  }

  it.each(['oval-A-1-6', 'oval-A-1-7', 'oval-A-8-3'])('pressing on %s returns its ID', (id) => {
    expect(pickSeat(pointerAt(id), rect, camera, stadium.seatMesh, stadium.seatIds)).toBe(id)
  })

  it('empty space is null', () => {
    const pointer = { clientX: 101, clientY: 51 }
    expect(pickSeat(pointer, rect, camera, stadium.seatMesh, stadium.seatIds)).toBeNull()
  })

  it('seats hidden by the back wall of a stand are not picked', () => {
    const outside = new PerspectiveCamera(45, rect.width / rect.height, 0.1, 1000)
    outside.position.set(0, 2, 120)
    outside.lookAt(0, 1.8, 54)
    outside.updateMatrixWorld(true)
    const center = { clientX: 500, clientY: 350 }
    const { seatMesh, seatIds, pickOccluders } = stadium
    expect(pickSeat(center, rect, outside, seatMesh, seatIds)).not.toBeNull()
    expect(pickSeat(center, rect, outside, seatMesh, seatIds, pickOccluders)).toBeNull()
  })

  it('what the near plane cuts off is not picked, in the middle and toward the edges of the view', () => {
    const { seatMesh, seatIds } = stadium
    const depthOf = (id: string, view: PerspectiveCamera) => {
      const [x, y, z] = seats.find((seat) => seat.id === id)!.position
      return -new Vector3(x, y - 0.8, z).applyMatrix4(view.matrixWorldInverse).z
    }
    let checked = 0
    for (let clientX = 150; clientX <= 850; clientX += 50) {
      for (let clientY = 100; clientY <= 600; clientY += 50) {
        const close = camera.clone()
        close.position.set(0, 3.4, 52)
        close.lookAt(0, 2.4, 54)
        close.updateMatrixWorld(true)
        const pick = () => pickSeat({ clientX, clientY }, rect, close, seatMesh, seatIds)
        const first = pick()
        if (!first) continue
        checked++
        // A seat reaches less than 0.7 m from its middle, so this cuts it off whole and keeps what lies 0.7 m farther.
        close.near = depthOf(first, close) + 0.7
        close.updateProjectionMatrix()
        const next = pick()
        expect(next).not.toBe(first)
        if (next) expect(depthOf(next, close)).toBeGreaterThan(close.near - 0.7)
      }
    }
    expect(checked).toBeGreaterThan(20)
  })

  it.each([
    ['pillar', [0, 12, -120], 'oval-A-1-6'],
    // A position where the east goalpost (z=3.72) is right in the line of sight
    ['goal', [25, 1.4, 7.44], 'oval-E-1-6'],
  ] as const)('a seat hidden behind the %s is not picked', (_, eye, id) => {
    const [x, y, z] = seats.find((seat) => seat.id === id)!.position
    const low = new PerspectiveCamera(45, rect.width / rect.height, 0.1, 1000)
    low.position.set(eye[0], eye[1], eye[2])
    low.lookAt(x, y - 0.8, z)
    low.updateMatrixWorld(true)
    const center = { clientX: 500, clientY: 350 }
    const { seatMesh, seatIds, pickOccluders } = stadium
    expect(pickSeat(center, rect, low, seatMesh, seatIds)).toBe(id)
    expect(pickSeat(center, rect, low, seatMesh, seatIds, pickOccluders)).toBeNull()
  })
})

describe('player figures', () => {
  const part = (group: { getObjectByName(name: string): unknown }, name: string) =>
    group.getObjectByName(name) as InstancedMesh

  it('are 1.8 m tall, 0.5 m wide and 0.3 m deep, with feet on the ground', () => {
    const figure = createPlayerFigures([{ team: 0, position: [3, 0, -4], yaw: 0 }])
    const box = new Box3().setFromObject(figure)
    const size = box.getSize(new Vector3())
    const center = box.getCenter(new Vector3())
    expect(size.x).toBeCloseTo(0.5)
    expect(size.y).toBeCloseTo(1.8)
    expect(size.z).toBeCloseTo(0.3)
    expect(box.min.y).toBeCloseTo(0)
    expect(center.x).toBeCloseTo(3)
    expect(center.z).toBeCloseTo(-4)
  })

  it('turn with the body direction, legs included', () => {
    const figure = createPlayerFigures([{ team: 0, position: [3, 0, -4], yaw: Math.PI / 2 }])
    const size = new Box3().setFromObject(figure).getSize(new Vector3())
    expect(size.x).toBeCloseTo(0.3)
    expect(size.z).toBeCloseTo(0.5)
  })

  it.each([
    ['football', oval, 22],
    ['basketball', chaseCenter, 10],
    ['tennis', arthurAshe, 2],
    ['handball', kspoDome, 14],
  ] as const)('a %s venue has two teams in different colors', (_, spec, count) => {
    const { group } = createStadium(spec, generateSeats(spec), 1)
    expect(part(group, 'player-heads').count).toBe(count)
    expect(part(group, 'player-legs').count).toBe(count * 2)
    const bodies = part(group, 'player-bodies')
    expect(bodies.count).toBe(count)
    const colors = Array.from({ length: count }, (_, index) => {
      const color = new Color()
      bodies.getColorAt(index, color)
      return color.getHex()
    })
    expect(new Set(colors).size).toBe(2)
    expect(colors.filter((color) => color === colors[0])).toHaveLength(count / 2)
  })

  it('a grass tennis court is green, a hard court blue and a clay court red', () => {
    const courtColor = (spec: typeof centreCourt) => {
      const pitch = createStadium(spec, []).group.getObjectByName('pitch')!
      const { r, g, b } = ((pitch.children[0] as Mesh).material as MeshLambertMaterial).color
      return Math.max(r, g, b) === g ? 'green' : Math.max(r, g, b) === b ? 'blue' : 'red'
    }
    expect(courtColor(centreCourt)).toBe('green')
    expect(courtColor(arthurAshe)).toBe('blue')
    expect(courtColor(philippeChatrier)).toBe('red')
  })

  it('the left-field wall is higher than the rest of the fence, from the left pole on', () => {
    const { group } = createStadium(fenwayPark, [])
    group.updateMatrixWorld(true)
    const { leftWall, fenceHeight } = fenwayPark.diamond!
    const walls: Mesh[] = []
    group.traverse((child) => {
      if (child instanceof Mesh && child.name === 'fence') walls.push(child)
    })
    const topAt = (x: number, z: number) =>
      Math.max(...walls.flatMap((wall) =>
        [fenceHeight - 0.1, leftWall!.height - 0.1].filter((height) =>
          new Raycaster(new Vector3(0, height, 0), new Vector3(x, 0, z).normalize()).intersectObject(wall).length,
        ),
      ))
    // Seen from home plate, left field is on the -Z side.
    expect(topAt(0.6, -1)).toBeCloseTo(leftWall!.height - 0.1)
    expect(topAt(0.6, 1)).toBeCloseTo(fenceHeight - 0.1)
    expect(topAt(1, 0)).toBeCloseTo(fenceHeight - 0.1)
  })

  it('the fence of an oval outfield follows the edge of the field, with the poles on the foul lines', () => {
    const { group } = createStadium(wrigleyField, [])
    group.updateMatrixWorld(true)
    const { homeX, fenceHeight } = wrigleyField.diamond!
    const [a, b] = [wrigleyField.field.length / 2, wrigleyField.field.width / 2]
    expect(a).not.toBeCloseTo(b, 0)
    const parts: Mesh[] = []
    group.getObjectByName('fence')!.traverse((child) => {
      if (child instanceof Mesh) parts.push(child)
    })
    const poles = parts.filter(({ name }) => name !== 'fence')
    expect(poles).toHaveLength(2)
    for (const { position: { x, z } } of poles) {
      expect(Math.hypot(x / a, z / b)).toBeCloseTo(1)
      expect(Math.abs(z)).toBeCloseTo(x - homeX)
    }
    const walls = parts.filter(({ name }) => name === 'fence')
    for (const angle of [-0.9, -0.4, 0, 0.4, 0.9]) {
      const ray = new Raycaster(new Vector3(0, fenceHeight / 2, 0), new Vector3(Math.cos(angle), 0, Math.sin(angle)))
      const [hit] = ray.intersectObjects(walls)
      expect(Math.hypot(hit.point.x / a, hit.point.z / b)).toBeCloseTo(1, 2)
    }
  })

  it('seats behind a player can still be picked', () => {
    const { group, seatMesh, seatIds, pickOccluders } = createStadium(oval, seats, 1)
    const seat = seats.find(({ id }) => id === 'oval-E-1-6')!
    const [x, y, z] = seat.position
    const camera = new PerspectiveCamera(45, 4 / 3, 0.1, 1000)
    camera.position.set(x - 30, 1.2, z)
    camera.lookAt(x, y - 0.8, z)
    camera.updateMatrixWorld(true)
    const blocking = createPlayerFigures([{ team: 0, position: [x - 28, 0, z], yaw: 0 }])
    group.getObjectByName('players')!.add(blocking)
    group.updateMatrixWorld(true)

    const rect = { left: 0, top: 0, width: 800, height: 600 }
    const center = { clientX: 400, clientY: 300 }
    expect(pickSeat(center, rect, camera, seatMesh, seatIds, [blocking])).toBeNull()
    expect(pickSeat(center, rect, camera, seatMesh, seatIds, pickOccluders)).toBe(seat.id)
  })
})

describe('time and weather', () => {
  const combinations = TIMES.flatMap(({ id: time }) =>
    WEATHERS.map(({ id: weather }) => ({ time, weather })),
  )
  const lightsIn = (scene: Scene) => {
    const found: Light[] = []
    scene.traverse((object) => object instanceof Light && found.push(object))
    return found
  }

  it('changing conditions reuses the same lights, and dispose empties the scene', () => {
    const scene = new Scene()
    const environment = createEnvironment(scene, oval)
    const lights = lightsIn(scene)
    expect(lights).toHaveLength(6) // Sky, sun and four match lights
    for (const conditions of [...combinations, ...combinations]) {
      environment.set(conditions)
      expect(lightsIn(scene)).toEqual(lights)
    }
    environment.dispose()
    expect(scene.children).toEqual([])
    expect(scene.fog).toBeNull()
  })

  it.each([oval, seoulWorldCup, daeguImBankPark, allianzArena, chaseCenter])(
    'match lights at $name fully light the four corners of the field',
    (spec) => {
      const scene = new Scene()
      createEnvironment(scene, spec).set({ time: 'night', weather: 'clear' })
      scene.updateMatrixWorld(true)
      const spots = lightsIn(scene).filter((light) => light instanceof SpotLight)
      expect(spots).toHaveLength(spec.lighting.lights.length)
      for (const spot of spots) {
        expect(spot.intensity).toBeGreaterThan(0)
        expect(spot.angle).toBeLessThanOrEqual(Math.PI / 2)
        const axis = spot.target.getWorldPosition(new Vector3()).sub(spot.position)
        for (const x of [-0.5, 0.5]) {
          for (const z of [-0.5, 0.5]) {
            const corner = new Vector3(x * spec.field.length, 0, z * spec.field.width)
            // Before the penumbra starts, real brightness equals the illuminance calculation.
            const full = spot.angle * (1 - spot.penumbra)
            expect(corner.sub(spot.position).angleTo(axis)).toBeLessThanOrEqual(full + 1e-6)
          }
        }
      }
    },
  )

  it('fog is on only in a seat during rain or fog and matches the background color', () => {
    const scene = new Scene()
    const environment = createEnvironment(scene, oval)
    environment.set({ time: 'day', weather: 'fog' })
    expect(scene.fog).toBeNull()
    environment.setSeatView(true)
    expect((scene.fog as FogExp2).density).toBe(0.01)
    expect(scene.fog!.color.getHex()).toBe((scene.background as Color).getHex())
    environment.set({ time: 'day', weather: 'rain' })
    expect((scene.fog as FogExp2).density).toBe(0.004)
    environment.set({ time: 'day', weather: 'cloudy' })
    expect(scene.fog).toBeNull()
    environment.set({ time: 'day', weather: 'fog' })
    environment.setSeatView(false)
    expect(scene.fog).toBeNull()
  })

  it.each([oval, mcg, jamsilBaseball])('rain falls at $name only when it is raining, and only over the field', (spec) => {
    const scene = new Scene()
    const environment = createEnvironment(scene, spec)
    const rain = scene.getObjectByName('rain') as LineSegments
    for (const conditions of combinations) {
      environment.set(conditions)
      expect(rain.visible).toBe(conditions.weather === 'rain')
      // The viewer skips drawing when nothing moves.
      expect(environment.fall(1)).toBe(conditions.weather === 'rain')
    }
    const position = rain.geometry.getAttribute('position')
    const outside = Array.from({ length: position.count }, (_, i) => i).filter(
      (i) => !insideField(spec, position.getX(i), position.getZ(i), -0.001),
    )
    expect(outside).toEqual([])
  })

  it('drops always cycle within the same height range', () => {
    const scene = new Scene()
    const environment = createEnvironment(scene, oval)
    environment.set({ time: 'day', weather: 'rain' })
    const rain = scene.getObjectByName('rain') as LineSegments
    const heights = (seconds: number) => {
      environment.fall(seconds)
      rain.updateMatrixWorld(true)
      const position = rain.geometry.getAttribute('position')
      return Array.from({ length: position.count / 2 }, (_, i) => position.getY(i * 2) + rain.position.y)
    }
    for (const seconds of [0, 1.7, 4.44, 4.45, 100]) {
      const ys = heights(seconds)
      expect(Math.min(...ys)).toBeGreaterThanOrEqual(0)
      expect(Math.max(...ys)).toBeLessThanOrEqual(40)
      // Neither the top nor the bottom is ever empty.
      expect(ys.filter((y) => y < 10).length).toBeGreaterThan(ys.length / 8)
      expect(ys.filter((y) => y > 30).length).toBeGreaterThan(ys.length / 8)
    }
  })

  it('shows only lights that are on and turns them off by day', () => {
    const scene = new Scene()
    const environment = createEnvironment(scene, oval)
    const lamps = scene.getObjectByName('match-lamps')!
    environment.set({ time: 'day', weather: 'clear' })
    expect(lamps.visible).toBe(false)
    environment.set({ time: 'night', weather: 'clear' })
    expect(lamps.visible).toBe(true)
  })

  it.each([chaseCenter, bellCentre, gocheok, kokugikan, kspoDome])('ceiling lamps of $name hang in rows inside the grid and show only from a seat', (spec) => {
    const scene = new Scene()
    const environment = createEnvironment(scene, spec)
    const lamps = scene.getObjectByName('match-lamps')!
    expect(lamps.visible).toBe(false) // They would cover the court in the overview.
    environment.setSeatView(true)
    expect(lamps.visible).toBe(true)

    const { grid } = spec.lighting.indoor!
    const { min, max } = new Box3().setFromObject(lamps)
    expect(Math.max(-min.x, max.x)).toBeLessThanOrEqual(grid.length / 2)
    expect(Math.max(-min.z, max.z)).toBeLessThanOrEqual(grid.width / 2)
    expect(min.y).toBeGreaterThan(grid.height - 0.5)
    expect((lamps.children[0] as InstancedMesh).count).toBeGreaterThan(30)
  })

  it('the indoor scene is the same in every condition', () => {
    const scene = new Scene()
    const environment = createEnvironment(scene, chaseCenter)
    environment.setSeatView(true)
    const snapshots = combinations.map((conditions) => {
      environment.set(conditions)
      const levels = lightsIn(scene).map(({ intensity }) => intensity)
      const rain = scene.getObjectByName('rain')?.visible ?? false
      return JSON.stringify([levels, (scene.background as Color).getHex(), scene.fog, rain])
    })
    expect(new Set(snapshots).size).toBe(1)
    expect(scene.fog).toBeNull()
  })
})
