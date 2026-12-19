import { MathUtils, type PerspectiveCamera, Vector3 } from 'three'
import type { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { stadiumExtent } from '../domain/plan'
import type { Seat, StadiumSpec, Vec3 } from '../domain/types'

export const OVERVIEW_FOV = 45
export const SEAT_FOV_RANGE = { min: 35, max: 90 }
const OVERVIEW_DIRECTION = new Vector3(0, 0.8, 1).normalize()
const OVERVIEW_MARGIN = 1.05

const MAX_ZOOM_OUT = 1.5
// The distant overview needs depth precision; a seat needs the rail right in front of it.
const NEAR = { overview: 1, seat: 0.1 }

/** Overview distance at which a sphere around all the stands fits the view. */
function overviewDistance(spec: StadiumSpec, aspect: number) {
  const extent = stadiumExtent(spec)
  const radius = Math.hypot(extent.radius, extent.height)
  const halfV = MathUtils.degToRad(OVERVIEW_FOV) / 2
  const halfH = Math.atan(Math.tan(halfV) * aspect)
  return (radius * OVERVIEW_MARGIN) / Math.sin(Math.min(halfV, halfH))
}

/** Places the overview camera, looking at the origin, so all the stands fit the view. */
export function fitOverview(camera: PerspectiveCamera, spec: StadiumSpec) {
  const distance = overviewDistance(spec, camera.aspect)
  camera.position.copy(OVERVIEW_DIRECTION).multiplyScalar(distance)
  camera.lookAt(0, 0, 0)
}

/** Switches the camera and controls between the overview and the view from a seat. */
export function createCameraRig(
  camera: PerspectiveCamera,
  controls: OrbitControls,
  spec: StadiumSpec,
) {
  let overview: { position: Vector3; target: Vector3; fov: number } | null = null
  let fitDistance = overviewDistance(spec, camera.aspect)
  controls.maxDistance = fitDistance * MAX_ZOOM_OUT
  camera.near = NEAR.overview
  camera.updateProjectionMatrix()

  const applyFov = (fov: number) => {
    camera.fov = fov
    camera.updateProjectionMatrix()
  }

  return {
    /** When the aspect ratio changes, scale only the overview distance and keep the direction and relative zoom. */
    setAspect(aspect: number) {
      camera.aspect = aspect
      camera.updateProjectionMatrix()

      const nextFit = overviewDistance(spec, aspect)
      const scale = nextFit / fitDistance
      fitDistance = nextFit
      controls.maxDistance = nextFit * MAX_ZOOM_OUT

      // In a seat, keep the eye where it is and adjust only the overview to return to.
      const { position, target } = overview ?? { position: camera.position, target: controls.target }
      position.sub(target).multiplyScalar(scale).add(target)
      if (!overview) controls.update()
    },

    enterSeat(seat: Seat) {
      // When moving between seats, keep the overview saved first.
      overview ??= {
        position: camera.position.clone(),
        target: controls.target.clone(),
        fov: camera.fov,
      }
      controls.enabled = false
      camera.position.set(...seat.position)
      camera.lookAt(...seat.lookAt)
      camera.near = NEAR.seat
      applyFov(seat.fov)
    },

    lookAt(target: Vec3) {
      if (overview) camera.lookAt(...target)
    },

    setFov(fov: number) {
      if (overview) applyFov(MathUtils.clamp(fov, SEAT_FOV_RANGE.min, SEAT_FOV_RANGE.max))
    },

    exitSeat() {
      if (!overview) return
      camera.position.copy(overview.position)
      controls.target.copy(overview.target)
      camera.near = NEAR.overview
      applyFov(overview.fov)
      controls.enabled = true
      controls.update()
      overview = null
    },
  }
}
