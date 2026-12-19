import { MathUtils, type PerspectiveCamera, Vector3 } from 'three'
import type { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { stadiumExtent } from '../domain/plan'
import type { Seat, StadiumSpec, Vec3 } from '../domain/types'

export const OVERVIEW_FOV = 45
export const SEAT_FOV_RANGE = { min: 35, max: 90 }
const OVERVIEW_DIRECTION = new Vector3(0, 0.8, 1).normalize()
const OVERVIEW_MARGIN = 1.05

const MAX_ZOOM_OUT = 1.5
// 먼 조감에서는 깊이 정밀도가, 좌석에서는 바로 앞의 난간이 중요하다.
const NEAR = { overview: 1, seat: 0.1 }

/** 관중석 전체를 감싸는 구가 화면에 들어오는 조감 거리다. */
function overviewDistance(spec: StadiumSpec, aspect: number) {
  const extent = stadiumExtent(spec)
  const radius = Math.hypot(extent.radius, extent.height)
  const halfV = MathUtils.degToRad(OVERVIEW_FOV) / 2
  const halfH = Math.atan(Math.tan(halfV) * aspect)
  return (radius * OVERVIEW_MARGIN) / Math.sin(Math.min(halfV, halfH))
}

/** 관중석 전체가 화면에 들어오도록 원점을 보는 조감 위치를 잡는다. */
export function fitOverview(camera: PerspectiveCamera, spec: StadiumSpec) {
  const distance = overviewDistance(spec, camera.aspect)
  camera.position.copy(OVERVIEW_DIRECTION).multiplyScalar(distance)
  camera.lookAt(0, 0, 0)
}

/** 조감과 좌석 시점 사이에서 카메라와 컨트롤을 전환한다. */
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
    /** 화면비가 바뀌면 조감 거리만 비례해 조정하고 방향과 상대 확대율은 유지한다. */
    setAspect(aspect: number) {
      camera.aspect = aspect
      camera.updateProjectionMatrix()

      const nextFit = overviewDistance(spec, aspect)
      const scale = nextFit / fitDistance
      fitDistance = nextFit
      controls.maxDistance = nextFit * MAX_ZOOM_OUT

      // 좌석 시점에서는 눈 위치를 두고 복귀할 조감만 조정한다.
      const { position, target } = overview ?? { position: camera.position, target: controls.target }
      position.sub(target).multiplyScalar(scale).add(target)
      if (!overview) controls.update()
    },

    enterSeat(seat: Seat) {
      // 좌석끼리 옮길 때는 처음 저장한 조감을 유지한다.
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
