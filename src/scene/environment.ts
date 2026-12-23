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
import { insideField } from '../domain/field'
import type { IndoorLighting, StadiumSpec } from '../domain/types'

// Colors and densities are assumptions for visual comparison.
const SKY: Record<TimeId, number> = { day: 0xbfd4e6, evening: 0xd68b70, night: 0x10182c }
const CLOUD: Record<TimeId, number> = { day: 0x87929c, evening: 0x87929c, night: 0x3a424c }
const INDOOR = 0x3b424d
const CLOUDINESS = { clear: 0, cloudy: 0.35, rain: 0.5, fog: 0.65 }
const FOG_DENSITY = { clear: 0, cloudy: 0, rain: 0.004, fog: 0.01 }
const PENUMBRA = 0.15

const CEILING_ROWS = { shares: [-1, -0.5, 0.5, 1], reach: 24 } // Z of the lamp rows, clear of the scoreboard. A display assumption
const CEILING_SPACING = 4
const RAIN_COUNT = 2500
const RAIN_HEIGHT = 40
const RAIN_SPEED = 9
const RAIN_STREAK = 0.45 // Length fallen in 1/20 second

/** Creates the sun, sky, match lights, fog and rain, then only changes their values when conditions change. */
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
    // The indoor overview looks down from above the ceiling, so hide the lamps to keep the court visible.
    lamps.visible = levels.match > 0 && (!indoor || seatView)
    rain.visible = !indoor && weather === 'rain'

    if (indoor) background.set(INDOOR)
    else background.set(SKY[time]).lerp(new Color(CLOUD[time]), CLOUDINESS[weather])
    fog.color.copy(background)
    fog.density = indoor ? 0 : FOG_DENSITY[weather]
    // The overview is far away, so fog would make seats impossible to pick.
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
    /** Each drop restarts at the top when it reaches the ground. Returns whether anything moved. */
    fall(seconds: number) {
      if (!rain.visible) return false
      const position = rain.geometry.getAttribute('position')
      for (let i = 0; i < RAIN_COUNT; i++) {
        const y = MathUtils.euclideanModulo(starts[i] - seconds * RAIN_SPEED, RAIN_HEIGHT)
        position.setY(i * 2, y)
        position.setY(i * 2 + 1, y + RAIN_STREAK)
      }
      position.needsUpdate = true
      return true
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
  // Light all four corners at full brightness and fade only beyond them.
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

/** Indoor lights appear as flat lamps in rows on the ceiling grid. The light itself comes from spots and sky. */
function createCeilingLamps({ grid }: IndoorLighting) {
  const reach = Math.min(CEILING_ROWS.reach, grid.width / 2 - 1)
  const perRow = Math.floor((grid.length - 2) / CEILING_SPACING) + 1
  const mesh = new InstancedMesh(
    new BoxGeometry(1.4, 0.15, 0.6),
    new MeshBasicMaterial({ color: 0xffffff }),
    perRow * CEILING_ROWS.shares.length,
  )
  CEILING_ROWS.shares.forEach((share, row) => {
    for (let i = 0; i < perRow; i++) {
      const x = (i - (perRow - 1) / 2) * CEILING_SPACING
      mesh.setMatrixAt(row * perRow + i, new Matrix4().makeTranslation(x, grid.height, share * reach))
    }
  })
  const lamps = new Group().add(mesh)
  lamps.name = 'match-lamps'
  return lamps
}

function createRain(spec: StadiumSpec) {
  const { field } = spec
  const starts = Array.from({ length: RAIN_COUNT }, () => Math.random() * RAIN_HEIGHT)
  const points = starts.flatMap((y) => {
    let x: number
    let z: number
    // Redraw points outside fields that are not rectangles.
    do {
      x = (Math.random() - 0.5) * field.length
      z = (Math.random() - 0.5) * field.width
    } while (!insideField(spec, x, z))
    return [x, y, z, x, y + RAIN_STREAK, z]
  })
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(points, 3))
  const material = new LineBasicMaterial({ color: 0xdfe7ee, transparent: true, opacity: 0.45 })
  const rain = new LineSegments(geometry, material)
  rain.name = 'rain'
  return { rain, starts }
}
