import {
  BoxGeometry,
  BufferGeometry,
  Color,
  DirectionalLight,
  Float32BufferAttribute,
  FogExp2,
  Group,
  HemisphereLight,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  type Scene,
  SphereGeometry,
  SpotLight,
  Vector3,
} from 'three'
import {
  type Conditions,
  DEFAULT_CONDITIONS,
  lightLevels,
  matchLightIntensities,
  sunDirection,
  type TimeId,
} from '../domain/environment'
import type { IndoorLighting, StadiumSpec } from '../domain/types'

// 색과 밀도는 시각 비교용 가정값이다.
const SKY: Record<TimeId, number> = { day: 0xbfd4e6, evening: 0xd68b70, night: 0x10182c }
const CLOUD: Record<TimeId, number> = { day: 0x87929c, evening: 0x87929c, night: 0x3a424c }
const INDOOR = 0x3b424d
const CLOUDINESS = { clear: 0, cloudy: 0.35, rain: 0.5, fog: 0.65 }
const FOG_DENSITY = { clear: 0, cloudy: 0, rain: 0.004, fog: 0.01 }
const PENUMBRA = 0.15

const CEILING_ROWS = [-24, -12, 12, 24] // 전광판을 피한 줄의 Z. 표시용 가정
const CEILING_SPACING = 4
const RAIN_COUNT = 2500
const RAIN_HEIGHT = 40
const RAIN_SPEED = 9
const RAIN_STREAK = 0.45 // 1/20초 동안 떨어지는 길이

/** 해, 하늘, 경기 조명, 안개, 비를 만들고 조건이 바뀌면 값만 고친다. */
export function createEnvironment(scene: Scene, spec: StadiumSpec) {
  const { indoor, lights } = spec.lighting
  const sky = new HemisphereLight(0xffffff, 0x7c8a78)
  const sun = new DirectionalLight(0xffffff)
  const spots = lights.map((light) => createSpot(spec, new Vector3(...light.position)))
  const lamps = indoor ? createCeilingLamps(indoor) : createLamps(spots)
  const { rain, starts } = createRain(spec)
  const group = new Group()
  group.add(sky, sun, lamps, rain, ...spots.flatMap((spot) => [spot, spot.target]))
  scene.add(group)

  const background = new Color()
  scene.background = background
  const fog = new FogExp2(0)
  let conditions = DEFAULT_CONDITIONS
  let seatView = false

  const apply = () => {
    const { time, weather } = conditions
    const levels = lightLevels(spec, conditions)
    sky.intensity = levels.sky
    sun.intensity = levels.sun
    sun.position.set(...sunDirection(spec, time))
    const intensities = matchLightIntensities(spec, levels.match)
    spots.forEach((spot, index) => (spot.intensity = intensities[index]))
    // 실내 조감은 천장 위에서 내려다보므로 조명이 코트를 가리지 않게 숨긴다.
    lamps.visible = levels.match > 0 && (!indoor || seatView)
    rain.visible = !indoor && weather === 'rain'

    if (indoor) background.set(INDOOR)
    else background.set(SKY[time]).lerp(new Color(CLOUD[time]), CLOUDINESS[weather])
    fog.color.copy(background)
    fog.density = indoor ? 0 : FOG_DENSITY[weather]
    // 조감은 멀리서 보므로 안개를 켜면 좌석을 고를 수 없다.
    scene.fog = seatView && fog.density > 0 ? fog : null
  }
  apply()

  return {
    set(next: Conditions) {
      conditions = next
      apply()
    },
    setSeatView(next: boolean) {
      seatView = next
      apply()
    },
    /** 빗줄기마다 바닥에 닿으면 꼭대기에서 다시 떨어지게 한다. */
    fall(seconds: number) {
      if (!rain.visible) return
      const position = rain.geometry.getAttribute('position')
      for (let i = 0; i < RAIN_COUNT; i++) {
        const y = MathUtils.euclideanModulo(starts[i] - seconds * RAIN_SPEED, RAIN_HEIGHT)
        position.setY(i * 2, y)
        position.setY(i * 2 + 1, y + RAIN_STREAK)
      }
      position.needsUpdate = true
    },
    dispose() {
      scene.remove(group)
      scene.fog = null
      scene.background = null
      group.traverse((object) => {
        if (!(object instanceof Mesh || object instanceof LineSegments)) return
        if (object instanceof InstancedMesh) object.dispose()
        object.geometry.dispose()
        object.material.dispose()
      })
      for (const light of [sky, sun, ...spots]) light.dispose()
    },
  }
}

function createSpot({ field }: StadiumSpec, position: Vector3) {
  const corners = [-0.5, 0.5].flatMap((x) =>
    [-0.5, 0.5].map((z) =>
      new Vector3(x * field.length, 0, z * field.width).sub(position).normalize(),
    ),
  )
  const axis = corners.reduce((sum, corner) => sum.add(corner), new Vector3()).normalize()
  // 네 모서리까지 온전한 밝기로 비추고 그 바깥에서 어두워진다.
  const reach = Math.max(...corners.map((corner) => corner.angleTo(axis)))
  const angle = Math.min(reach / (1 - PENUMBRA), Math.PI / 2)
  const spot = new SpotLight(0xffffff, 0, 0, angle, 1 - reach / angle)
  spot.position.copy(position)
  spot.target.position.copy(position).add(axis)
  return spot
}

function createLamps(spots: SpotLight[]) {
  const lamps = new Group()
  lamps.name = 'match-lamps'
  for (const { position } of spots) {
    const lamp = new Mesh(
      new SphereGeometry(0.8, 16, 8),
      new MeshBasicMaterial({ color: 0xffffff, fog: false }),
    )
    lamp.position.copy(position)
    lamps.add(lamp)
  }
  return lamps
}

/** 실내 조명은 천장 그리드에 줄지어 단 납작한 등으로 보인다. 빛은 spots와 sky가 낸다. */
function createCeilingLamps({ grid }: IndoorLighting) {
  const perRow = Math.floor((grid.length - 2) / CEILING_SPACING) + 1
  const mesh = new InstancedMesh(
    new BoxGeometry(1.4, 0.15, 0.6),
    new MeshBasicMaterial({ color: 0xffffff }),
    perRow * CEILING_ROWS.length,
  )
  CEILING_ROWS.forEach((z, row) => {
    for (let i = 0; i < perRow; i++) {
      const x = (i - (perRow - 1) / 2) * CEILING_SPACING
      mesh.setMatrixAt(row * perRow + i, new Matrix4().makeTranslation(x, grid.height, z))
    }
  })
  const lamps = new Group().add(mesh)
  lamps.name = 'match-lamps'
  return lamps
}

function createRain({ field }: StadiumSpec) {
  const starts = Array.from({ length: RAIN_COUNT }, () => Math.random() * RAIN_HEIGHT)
  const points = starts.flatMap((y) => {
    const x = (Math.random() - 0.5) * field.length
    const z = (Math.random() - 0.5) * field.width
    return [x, y, z, x, y + RAIN_STREAK, z]
  })
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(points, 3))
  const material = new LineBasicMaterial({ color: 0xdfe7ee, transparent: true, opacity: 0.45 })
  const rain = new LineSegments(geometry, material)
  rain.name = 'rain'
  return { rain, starts }
}
