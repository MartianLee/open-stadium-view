import {
  InstancedMesh,
  type Material,
  Mesh,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { getTargets, type TargetId } from '../domain/targets'
import { viewScreen } from '../domain/scoreboard'
import type { Seat, StadiumSpec } from '../domain/types'
import { createCameraRig, fitOverview, OVERVIEW_FOV } from './camera'
import { createClickTracker } from './clickTracker'
import { createStadium } from './createStadium'
import { createEnvironment } from './environment'
import { obstacleName } from './obstacles'
import { pickSeat } from './pickSeat'
import { createScoreboard } from './scoreboard'
import { checkVisibility } from './visibility'

const OVERVIEW_HANGING_OPACITY = 0.3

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
  const environment = createEnvironment(scene, spec)

  const stadium = createStadium(spec, seats)
  scene.add(stadium.group)
  const targets = getTargets(spec)
  const scoreboard = createScoreboard(renderer, spec)
  scene.add(scoreboard.group)

  // 매달린 전광판은 조감에서 경기 공간을 덮으므로 조감에서만 비쳐 보이게 한다.
  const hanging = spec.obstacles.flatMap(({ kind }, index) =>
    kind === 'scoreboard' ? [stadium.obstacleMeshes[index].material as Material] : [],
  )
  const setHangingOpacity = (opacity: number) => {
    // 화면은 불투명하므로 전광판이 비치는 조감에서는 숨긴다.
    scoreboard.group.visible = opacity === 1
    for (const material of hanging) {
      material.transparent = opacity < 1
      material.opacity = opacity
      material.needsUpdate = true
    }
  }
  setHangingOpacity(OVERVIEW_HANGING_OPACITY)

  // 아직 크기가 없는 컨테이너는 1:1로 두고 ResizeObserver에서 맞춘다.
  const aspect = container.clientWidth / container.clientHeight || 1
  const camera = new PerspectiveCamera(OVERVIEW_FOV, aspect, 0.1, 2000)
  fitOverview(camera, spec)

  const controls = new OrbitControls(camera, canvas)
  controls.maxPolarAngle = Math.PI / 2 - 0.05
  controls.minDistance = 5
  const rig = createCameraRig(camera, controls, spec)

  const resize = () => {
    const { clientWidth, clientHeight } = container
    if (!clientWidth || !clientHeight) return
    rig.setAspect(clientWidth / clientHeight)
    renderer.setSize(clientWidth, clientHeight)
    renderer.render(scene, camera)
  }
  resize()
  const observer = new ResizeObserver(resize)
  observer.observe(container)

  const clicks = createClickTracker()
  const onPointerUp = (event: PointerEvent) => {
    // 좌석 시점에서는 컨트롤이 꺼져 있고, 캔버스로 좌석을 고르지 않는다.
    if (!clicks.up(event) || !controls.enabled) return
    const rect = canvas.getBoundingClientRect()
    const { seatMesh, seatIds, pickOccluders } = stadium
    const id = pickSeat(event, rect, camera, seatMesh, seatIds, pickOccluders)
    if (id) onPickSeat(id)
  }
  canvas.addEventListener('pointerdown', clicks.down)
  canvas.addEventListener('pointermove', clicks.move)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointercancel', clicks.cancel)

  // 렌더러가 먼저 등록한 복구 처리 뒤에 실행된다.
  canvas.addEventListener('webglcontextrestored', scoreboard.capture)

  // 움직임을 줄이도록 설정한 사용자에게는 멈춘 빗줄기를 보여 준다.
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  renderer.setAnimationLoop((time) => {
    if (!still.matches) environment.fall(time / 1000)
    renderer.render(scene, camera)
  })

  return {
    enterSeat(seat: Seat) {
      setHangingOpacity(1)
      environment.setSeatView(true)
      rig.enterSeat(seat)
    },
    exitSeat() {
      setHangingOpacity(OVERVIEW_HANGING_OPACITY)
      environment.setSeatView(false)
      rig.exitSeat()
    },
    setFov: rig.setFov,
    setEnvironment: environment.set,
    lookAt(targetId: TargetId) {
      const target = targets.find(({ id }) => id === targetId)
      if (target) rig.lookAt(target.position)
    },
    showFraming: scoreboard.show,
    viewScreen: (seat: Seat) => viewScreen(spec, seat.position),
    lookAtScreen(seat: Seat) {
      const screen = viewScreen(spec, seat.position)
      if (screen) rig.lookAt(screen.center)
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
      canvas.removeEventListener('pointerdown', clicks.down)
      canvas.removeEventListener('pointermove', clicks.move)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', clicks.cancel)
      canvas.removeEventListener('webglcontextrestored', scoreboard.capture)
      environment.dispose()
      stadium.group.traverse((object) => {
        if (!(object instanceof Mesh)) return
        if (object instanceof InstancedMesh) object.dispose()
        object.geometry.dispose()
        for (const material of [object.material].flat()) material.dispose()
      })
      scoreboard.dispose()
      renderer.dispose()
      // 재마운트가 반복돼도 WebGL 컨텍스트가 쌓이지 않게 바로 반납한다.
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
