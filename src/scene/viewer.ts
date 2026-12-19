import {
  Color,
  DirectionalLight,
  HemisphereLight,
  Mesh,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { getTargets, type TargetId } from '../domain/targets'
import type { Seat, StadiumSpec } from '../domain/types'
import { createCameraRig, fitOverview, OVERVIEW_FOV } from './camera'
import { createStadium } from './createStadium'
import { obstacleName } from './obstacles'
import { pickSeat } from './pickSeat'
import { checkVisibility } from './visibility'

// 이보다 많이 움직인 포인터는 클릭이 아니라 드래그로 본다.
const DRAG_THRESHOLD_PX = 5

export type Viewer = ReturnType<typeof createViewer>

export function createViewer(
  container: HTMLElement,
  { spec, seats }: { spec: StadiumSpec; seats: Seat[] },
  onPickSeat: (id: string) => void,
) {
  const renderer = new WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const canvas = renderer.domElement
  container.append(canvas)

  const scene = new Scene()
  scene.background = new Color(0xbfd4e6)
  const sun = new DirectionalLight(0xffffff, 2)
  sun.position.set(60, 120, 80)
  scene.add(new HemisphereLight(0xffffff, 0x7c8a78, 2), sun)

  const stadium = createStadium(spec, seats)
  scene.add(stadium.group)
  const targets = getTargets(spec)

  const camera = new PerspectiveCamera(OVERVIEW_FOV, 1, 0.1, 2000)
  const resize = () => {
    const { clientWidth, clientHeight } = container
    if (!clientWidth || !clientHeight) return
    camera.aspect = clientWidth / clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(clientWidth, clientHeight)
    renderer.render(scene, camera)
  }
  resize()
  fitOverview(camera, spec)

  const controls = new OrbitControls(camera, canvas)
  controls.maxPolarAngle = Math.PI / 2 - 0.05
  controls.minDistance = 5
  controls.maxDistance = camera.position.length() * 1.5
  const rig = createCameraRig(camera, controls)

  const observer = new ResizeObserver(resize)
  observer.observe(container)

  let press: { id: number; x: number; y: number; dragged: boolean } | null = null
  const onPointerDown = (event: PointerEvent) => {
    // 두 번째 손가락이 닿으면 확대 동작이므로 클릭 후보에서 뺀다.
    press =
      event.isPrimary && event.button === 0
        ? { id: event.pointerId, x: event.clientX, y: event.clientY, dragged: false }
        : null
  }
  const onPointerMove = (event: PointerEvent) => {
    if (press?.id !== event.pointerId) return
    const moved = Math.hypot(event.clientX - press.x, event.clientY - press.y)
    if (moved > DRAG_THRESHOLD_PX) press.dragged = true
  }
  const onPointerUp = (event: PointerEvent) => {
    const isClick = press?.id === event.pointerId && !press.dragged
    press = null
    // 좌석 시점에서는 컨트롤이 꺼져 있고, 캔버스로 좌석을 고르지 않는다.
    if (!isClick || !controls.enabled) return
    const rect = canvas.getBoundingClientRect()
    const { seatMesh, seatIds, standMesh } = stadium
    const id = pickSeat(event, rect, camera, seatMesh, seatIds, [standMesh])
    if (id) onPickSeat(id)
  }
  const onPointerCancel = () => {
    press = null
  }
  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointercancel', onPointerCancel)

  renderer.setAnimationLoop(() => renderer.render(scene, camera))

  return {
    enterSeat: rig.enterSeat,
    exitSeat: rig.exitSeat,
    setFov: rig.setFov,
    lookAt(targetId: TargetId) {
      const target = targets.find(({ id }) => id === targetId)
      if (target) rig.lookAt(target.position)
    },
    /** 현재 시선과 시야각에 상관없이 눈 위치에서 세 타겟을 검사한다. */
    checkSightLines(seat: Seat) {
      const results = checkVisibility(seat.position, targets, stadium.obstacleMeshes)
      return results.map(({ targetId, obstacleId }, index) => {
        const obstacle = spec.obstacles.find(({ id }) => id === obstacleId)
        return {
          targetId,
          targetLabel: targets[index].label,
          obstacleName: obstacle ? obstacleName(obstacle) : null,
        }
      })
    },
    dispose() {
      renderer.setAnimationLoop(null)
      observer.disconnect()
      controls.dispose()
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerCancel)
      stadium.seatMesh.dispose()
      stadium.group.traverse((object) => {
        if (!(object instanceof Mesh)) return
        object.geometry.dispose()
        for (const material of [object.material].flat()) material.dispose()
      })
      renderer.dispose()
      // 재마운트가 반복돼도 WebGL 컨텍스트가 쌓이지 않게 바로 반납한다.
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
