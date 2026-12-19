import {
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  LinearMipmapLinearFilter,
  type Material,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  type Texture,
  type WebGLRenderer,
  WebGLRenderTarget,
} from 'three'
import { type Framing, FRAMINGS, getScreens } from '../domain/scoreboard'
import type { StadiumSpec } from '../domain/types'
import { createPlayerFigures } from './players'

const IMAGE_HEIGHT = 1024
// A little of the torso's side must show for it to read as solid. The shot is horizontal, so height is unaffected.
const FIGURE_YAW = 0.5

type Shooter = Pick<WebGLRenderer, 'getRenderTarget' | 'setRenderTarget' | 'render'>

/**
 * Shows still images of a player figure on the scoreboard's sides. They are captured once at creation,
 * and capture takes them again if a graphics reset wipes them.
 * For display only; left out of the view check and seat picking.
 */
export function createScoreboard(renderer: Shooter, spec: StadiumSpec) {
  const group = new Group()
  group.name = 'scoreboard-screens'
  const shots: Array<{ target: WebGLRenderTarget; camera: OrthographicCamera }> = []
  const panels: Array<{
    mesh: Mesh<PlaneGeometry, MeshBasicMaterial>
    images: Record<Framing, Texture>
  }> = []

  if (spec.screens) {
    const screens = getScreens(spec)
    const plan = (framing: Framing, aspect: number) => {
      const target = new WebGLRenderTarget(Math.round(IMAGE_HEIGHT * aspect), IMAGE_HEIGHT, {
        samples: 4,
        generateMipmaps: true,
        minFilter: LinearMipmapLinearFilter,
        anisotropy: 8,
      })
      shots.push({ target, camera: createFramingCamera(framing, aspect) })
      return target.texture
    }
    const planBoth = ({ width, height }: { width: number; height: number }) => ({
      full: plan('full', width / height),
      closeUp: plan('closeUp', width / height),
    })
    // Opposite faces are the same size, so they share an image.
    const images = { side: planBoth(spec.screens.side), end: planBoth(spec.screens.end) }

    for (const { side, center, normal, width, height } of screens) {
      const mesh = new Mesh(
        new PlaneGeometry(width, height),
        new MeshBasicMaterial({ map: images[side].full, fog: false, toneMapped: false }),
      )
      mesh.position.set(...center)
      mesh.rotation.y = Math.atan2(normal[0], normal[2])
      group.add(mesh)
      panels.push({ mesh, images: images[side] })
    }
  }

  const capture = () => {
    if (!shots.length) return
    const studio = createStudio()
    const previous = renderer.getRenderTarget()
    for (const { target, camera } of shots) {
      renderer.setRenderTarget(target)
      renderer.render(studio.scene, camera)
    }
    renderer.setRenderTarget(previous)
    studio.dispose()
  }
  capture()

  return {
    group,
    capture,
    show(framing: Framing) {
      for (const { mesh, images } of panels) mesh.material.map = images[framing]
    },
    dispose() {
      for (const { mesh } of panels) {
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
      for (const { target } of shots) target.dispose()
    },
  }
}

/** A camera that shoots the player horizontally, covering the same vertical range as the angle calculation. */
function createFramingCamera(framing: Framing, aspect: number) {
  const { bottom, height } = FRAMINGS[framing]
  const halfWidth = (height * aspect) / 2
  const camera = new OrthographicCamera(-halfWidth, halfWidth, bottom + height, bottom, 0.1, 10)
  camera.position.z = 5
  return camera
}

function createStudio() {
  const scene = new Scene()
  scene.background = new Color(0x1d2c44)
  const key = new DirectionalLight(0xffffff, 2)
  key.position.set(2, 3, 5)
  const players = createPlayerFigures([{ team: 0, position: [0, 0, 0], yaw: FIGURE_YAW }])
  scene.add(new HemisphereLight(0xffffff, 0x7c8a78, 2), key, players)
  return {
    scene,
    dispose() {
      for (const mesh of players.children as InstancedMesh[]) {
        mesh.dispose()
        mesh.geometry.dispose()
        ;(mesh.material as Material).dispose()
      }
    },
  }
}
