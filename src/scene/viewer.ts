import {
  InstancedMesh,
  type Material,
  Mesh,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import type { OccupancyId } from '../domain/crowd'
import type { Conditions } from '../domain/environment'
import { getTargets, type TargetId } from '../domain/targets'
import { type Framing, viewScreen } from '../domain/scoreboard'
import type { Seat, StadiumSpec } from '../domain/types'
import { createCameraRig, fitOverview, OVERVIEW_FOV } from './camera'
import { createClickTracker } from './clickTracker'
import { createCrowd } from './crowd'
import { createStadium } from './createStadium'
import { createEnvironment } from './environment'
import { inspectSeat } from './inspectSeat'
import { pickSeat } from './pickSeat'
import { createScoreboard } from './scoreboard'

const OVERVIEW_HANGING_OPACITY = 0.3

export type Viewer = ReturnType<typeof createViewer>

export function createViewer(
  container: HTMLElement,
  { spec, seats }: { spec: StadiumSpec; seats: Seat[] },
  onPickSeat: (id: string | null) => void, // null when a click hit no seat
) {
  const renderer = new WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  container.append(renderer.domElement)
  try {
    return buildViewer(renderer, container, { spec, seats }, onPickSeat)
  } catch (error) {
    // Nobody gets a viewer to dispose, so do not leave a dead canvas behind.
    release(renderer)
    throw error
  }
}

/** Releases the WebGL context right away, so repeated remounts do not pile them up. */
function release(renderer: WebGLRenderer) {
  renderer.setAnimationLoop(null)
  renderer.dispose()
  renderer.forceContextLoss()
  renderer.domElement.remove()
}

function buildViewer(
  renderer: WebGLRenderer,
  container: HTMLElement,
  { spec, seats }: { spec: StadiumSpec; seats: Seat[] },
  onPickSeat: (id: string | null) => void,
) {
  const canvas = renderer.domElement

  const scene = new Scene()
  const environment = createEnvironment(scene, spec)

  const stadium = createStadium(spec, seats)
  scene.add(stadium.group)
  // Not part of the stadium group, so people never hide or replace a seat when picking.
  const crowd = createCrowd(spec, seats, stadium.standMeshes, [...stadium.obstacleMeshes, ...stadium.barrierMeshes])
  scene.add(crowd.group)
  const targets = getTargets(spec)
  const scoreboard = createScoreboard(renderer, spec)
  scene.add(scoreboard.group)

  // The hanging scoreboard covers the field in the overview, so make it see-through only there.
  const hanging = spec.obstacles.flatMap(({ kind }, index) =>
    kind === 'scoreboard' ? [stadium.obstacleMeshes[index].material as Material] : [],
  )
  const setHangingOpacity = (opacity: number) => {
    // Screens are opaque, so hide them in the overview, where the scoreboard is see-through.
    scoreboard.group.visible = opacity === 1
    for (const material of hanging) {
      material.transparent = opacity < 1
      material.opacity = opacity
      material.needsUpdate = true
    }
  }
  setHangingOpacity(OVERVIEW_HANGING_OPACITY)

  // A container without a size yet starts at 1:1, and the ResizeObserver corrects it.
  const aspect = container.clientWidth / container.clientHeight || 1
  const camera = new PerspectiveCamera(OVERVIEW_FOV, aspect, 0.1, 2000)
  fitOverview(camera, spec)

  const controls = new OrbitControls(camera, canvas)
  controls.maxPolarAngle = Math.PI / 2 - 0.05
  controls.minDistance = 5
  const rig = createCameraRig(camera, controls, spec)

  // A still scene is drawn once, not every frame, to save power. Whatever changes the picture must call redraw.
  let stale = true
  const redraw = () => {
    stale = true
  }
  controls.addEventListener('change', redraw)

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
    // In a seat, controls are off and the canvas does not pick seats.
    if (!clicks.up(event) || !controls.enabled) return
    const rect = canvas.getBoundingClientRect()
    const { seatMesh, seatIds, pickOccluders } = stadium
    onPickSeat(pickSeat(event, rect, camera, seatMesh, seatIds, pickOccluders))
  }
  canvas.addEventListener('pointerdown', clicks.down)
  canvas.addEventListener('pointermove', clicks.move)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointercancel', clicks.cancel)

  // Runs after the restore handler the renderer registered first.
  const restore = () => {
    scoreboard.capture()
    redraw()
  }
  canvas.addEventListener('webglcontextrestored', restore)

  // Show still rain to people who prefer reduced motion.
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  renderer.setAnimationLoop((time) => {
    const moved = !still.matches && environment.fall(time / 1000)
    if (!moved && !stale) return
    stale = false
    renderer.render(scene, camera)
  })

  return {
    enterSeat(seat: Seat) {
      setHangingOpacity(1)
      environment.setSeatView(true)
      rig.enterSeat(seat)
      redraw()
    },
    exitSeat() {
      setHangingOpacity(OVERVIEW_HANGING_OPACITY)
      environment.setSeatView(false)
      crowd.hide()
      rig.exitSeat()
      redraw()
    },
    setFov(fov: number) {
      rig.setFov(fov)
      redraw()
    },
    setEnvironment(conditions: Conditions) {
      environment.set(conditions)
      redraw()
    },
    /** Fills the seats around the viewer. Returns what the people hide, or null when the seats are empty. */
    showCrowd(seat: Seat, occupancy: OccupancyId) {
      redraw()
      return crowd.show(seat, occupancy)
    },
    lookAt(targetId: TargetId) {
      const target = targets.find(({ id }) => id === targetId)
      if (target) rig.lookAt(target.position)
      redraw()
    },
    showFraming(framing: Framing) {
      scoreboard.show(framing)
      redraw()
    },
    viewScreen: (seat: Seat) => viewScreen(spec, seat.position),
    lookAtScreen(seat: Seat) {
      const screen = viewScreen(spec, seat.position)
      if (screen) rig.lookAt(screen.center)
      redraw()
    },
    inspect: (seat: Seat) => inspectSeat(spec, seat, stadium.obstacleMeshes),
    dispose() {
      renderer.setAnimationLoop(null)
      observer.disconnect()
      controls.dispose()
      canvas.removeEventListener('pointerdown', clicks.down)
      canvas.removeEventListener('pointermove', clicks.move)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', clicks.cancel)
      canvas.removeEventListener('webglcontextrestored', restore)
      environment.dispose()
      stadium.group.traverse((object) => {
        if (!(object instanceof Mesh)) return
        if (object instanceof InstancedMesh) object.dispose()
        object.geometry.dispose()
        for (const material of [object.material].flat()) material.dispose()
      })
      crowd.dispose()
      scoreboard.dispose()
      release(renderer)
    },
  }
}
