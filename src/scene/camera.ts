import { MathUtils, type PerspectiveCamera, Vector3 } from 'three'
import type { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import type { Seat, StadiumSpec, Vec3 } from '../domain/types'

export const OVERVIEW_FOV = 45
export const SEAT_FOV_RANGE = { min: 35, max: 90 }
const OVERVIEW_DIRECTION = new Vector3(0, 0.8, 1).normalize()
const OVERVIEW_MARGIN = 1.05

/** 관중석 전체를 감싸는 구가 화면에 들어오도록 원점을 보는 조감 위치를 잡는다. */
export function fitOverview(camera: PerspectiveCamera, { stands }: StadiumSpec) {
  const depth = stands.rows * stands.rowDepth
  const radius = Math.max(stands.radiusX, stands.radiusZ) + depth
  const halfV = MathUtils.degToRad(camera.fov) / 2
  const halfH = Math.atan(Math.tan(halfV) * camera.aspect)
  const distance = (radius * OVERVIEW_MARGIN) / Math.sin(Math.min(halfV, halfH))
  camera.position.copy(OVERVIEW_DIRECTION).multiplyScalar(distance)
  camera.lookAt(0, 0, 0)
}

/** 조감과 좌석 시점 사이에서 카메라와 컨트롤을 전환한다. */
export function createCameraRig(camera: PerspectiveCamera, controls: OrbitControls) {
  let overview: { position: Vector3; target: Vector3; fov: number } | null = null

  const applyFov = (fov: number) => {
    camera.fov = fov
    camera.updateProjectionMatrix()
  }

  return {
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
      applyFov(overview.fov)
      controls.enabled = true
      controls.update()
      overview = null
    },
  }
}
