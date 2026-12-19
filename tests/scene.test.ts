import {
  Box3,
  Color,
  type FogExp2,
  type InstancedMesh,
  Light,
  type LineSegments,
  PerspectiveCamera,
  Scene,
  SpotLight,
  Vector3,
} from 'three'
import { describe, expect, it } from 'vitest'
import { allianzArena } from '../src/data/allianzArena'
import { chaseCenter } from '../src/data/chaseCenter'
import { daeguImBankPark } from '../src/data/daeguImBankPark'
import { oval } from '../src/data/oval'
import { seoulWorldCup } from '../src/data/seoulWorldCup'
import { TIMES, WEATHERS } from '../src/domain/environment'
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
  if (!object) throw new Error(`${name} 객체가 없습니다.`)
  return object.getWorldPosition(new Vector3())
}

describe('createStadium', () => {
  it('골대 중심 X는 ±52.5이고 중앙 원은 원점에 있다', () => {
    expect(worldPosition('goal-east').x).toBeCloseTo(52.5)
    expect(worldPosition('goal-west').x).toBeCloseTo(-52.5)
    expect(worldPosition('center-circle').x).toBeCloseTo(0)
    expect(worldPosition('center-circle').z).toBeCloseTo(0)
  })

  it('좌석 메시는 1408개이고 ID 배열과 순서가 같다', () => {
    expect(stadium.seatMesh.count).toBe(1408)
    expect(stadium.seatIds).toHaveLength(1408)
    expect(stadium.seatIds[0]).toBe('oval-A-1-1')
  })
})

describe('pickSeat', () => {
  // 화면 왼쪽 위가 (100, 50)인 캔버스로 오프셋 처리까지 확인한다.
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

  it.each(['oval-A-1-6', 'oval-A-1-7', 'oval-A-8-3'])('%s 위를 누르면 그 ID를 돌려준다', (id) => {
    expect(pickSeat(pointerAt(id), rect, camera, stadium.seatMesh, stadium.seatIds)).toBe(id)
  })

  it('빈 공간은 null이다', () => {
    const pointer = { clientX: 101, clientY: 51 }
    expect(pickSeat(pointer, rect, camera, stadium.seatMesh, stadium.seatIds)).toBeNull()
  })

  it('관중석 뒷벽에 가린 좌석은 고르지 않는다', () => {
    const outside = new PerspectiveCamera(45, rect.width / rect.height, 0.1, 1000)
    outside.position.set(0, 2, 120)
    outside.lookAt(0, 1.8, 54)
    outside.updateMatrixWorld(true)
    const center = { clientX: 500, clientY: 350 }
    const { seatMesh, seatIds, pickOccluders } = stadium
    expect(pickSeat(center, rect, outside, seatMesh, seatIds)).not.toBeNull()
    expect(pickSeat(center, rect, outside, seatMesh, seatIds, pickOccluders)).toBeNull()
  })

  it.each([
    ['기둥', [0, 12, -120], 'oval-A-1-6'],
    // 동쪽 골대 기둥(z=3.72)이 시선 한가운데 걸리는 위치
    ['골대', [25, 1.4, 7.44], 'oval-E-1-6'],
  ] as const)('%s 뒤에 가린 좌석은 고르지 않는다', (_, eye, id) => {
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

describe('선수 모형', () => {
  const part = (group: { getObjectByName(name: string): unknown }, name: string) =>
    group.getObjectByName(name) as InstancedMesh

  it('키 1.8m, 폭 0.5m, 깊이 0.3m이고 발이 지면에 닿는다', () => {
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

  it('몸 방향에 따라 다리까지 함께 돈다', () => {
    const figure = createPlayerFigures([{ team: 0, position: [3, 0, -4], yaw: Math.PI / 2 }])
    const size = new Box3().setFromObject(figure).getSize(new Vector3())
    expect(size.x).toBeCloseTo(0.3)
    expect(size.z).toBeCloseTo(0.5)
  })

  it.each([
    ['축구', oval, 22],
    ['농구', chaseCenter, 10],
  ] as const)('%s 경기장에 두 팀을 색으로 나눠 세운다', (_, spec, count) => {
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

  it('선수 뒤에 있는 좌석도 고를 수 있다', () => {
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

describe('시간과 날씨', () => {
  const combinations = TIMES.flatMap(({ id: time }) =>
    WEATHERS.map(({ id: weather }) => ({ time, weather })),
  )
  const lightsIn = (scene: Scene) => {
    const found: Light[] = []
    scene.traverse((object) => object instanceof Light && found.push(object))
    return found
  }

  it('조건을 바꿔도 같은 광원을 다시 쓰고, 해제하면 장면이 비워진다', () => {
    const scene = new Scene()
    const environment = createEnvironment(scene, oval)
    const lights = lightsIn(scene)
    expect(lights).toHaveLength(6) // 하늘, 해, 경기 조명 네 개
    for (const conditions of [...combinations, ...combinations]) {
      environment.set(conditions)
      expect(lightsIn(scene)).toEqual(lights)
    }
    environment.dispose()
    expect(scene.children).toEqual([])
    expect(scene.fog).toBeNull()
  })

  it.each([oval, seoulWorldCup, daeguImBankPark, allianzArena, chaseCenter])(
    '$name의 경기 조명은 경기면 네 모서리를 온전히 비춘다',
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
            // 반그림자가 시작되기 전까지는 조도 계산과 실제 밝기가 같다.
            const full = spot.angle * (1 - spot.penumbra)
            expect(corner.sub(spot.position).angleTo(axis)).toBeLessThanOrEqual(full + 1e-6)
          }
        }
      }
    },
  )

  it('안개는 좌석 시점의 비와 안개에서만 켜고 배경과 색이 같다', () => {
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

  it('비는 올 때만 경기면 위에 내린다', () => {
    const scene = new Scene()
    const environment = createEnvironment(scene, oval)
    const rain = scene.getObjectByName('rain') as LineSegments
    for (const conditions of combinations) {
      environment.set(conditions)
      expect(rain.visible).toBe(conditions.weather === 'rain')
    }
    const { min, max } = new Box3().setFromObject(rain)
    expect(Math.max(-min.x, max.x)).toBeLessThanOrEqual(oval.field.length / 2)
    expect(Math.max(-min.z, max.z)).toBeLessThanOrEqual(oval.field.width / 2)
  })

  it('빗줄기는 떨어지는 동안 늘 같은 높이 범위 안에서 돈다', () => {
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
      // 어느 순간에도 위쪽과 아래쪽이 비지 않는다.
      expect(ys.filter((y) => y < 10).length).toBeGreaterThan(ys.length / 8)
      expect(ys.filter((y) => y > 30).length).toBeGreaterThan(ys.length / 8)
    }
  })

  it('켜진 조명만 표시하고 낮에는 끈다', () => {
    const scene = new Scene()
    const environment = createEnvironment(scene, oval)
    const lamps = scene.getObjectByName('match-lamps')!
    environment.set({ time: 'day', weather: 'clear' })
    expect(lamps.visible).toBe(false)
    environment.set({ time: 'night', weather: 'clear' })
    expect(lamps.visible).toBe(true)
  })

  it('실내 천장 조명은 그리드 안에 여러 줄로 달리고 좌석 시점에서만 보인다', () => {
    const scene = new Scene()
    const environment = createEnvironment(scene, chaseCenter)
    const lamps = scene.getObjectByName('match-lamps')!
    expect(lamps.visible).toBe(false) // 조감에서는 코트를 가린다.
    environment.setSeatView(true)
    expect(lamps.visible).toBe(true)

    const { grid } = chaseCenter.lighting.indoor!
    const { min, max } = new Box3().setFromObject(lamps)
    expect(Math.max(-min.x, max.x)).toBeLessThanOrEqual(grid.length / 2)
    expect(Math.max(-min.z, max.z)).toBeLessThanOrEqual(grid.width / 2)
    expect(min.y).toBeGreaterThan(grid.height - 0.5)
    expect((lamps.children[0] as InstancedMesh).count).toBeGreaterThan(40)
  })

  it('실내는 조건을 바꿔도 장면이 같다', () => {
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
