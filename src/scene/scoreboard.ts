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
// 몸통 옆면이 조금 보여야 입체로 읽힌다. 수평으로 찍으므로 키에는 영향이 없다.
const FIGURE_YAW = 0.5

type Shooter = Pick<WebGLRenderer, 'getRenderTarget' | 'setRenderTarget' | 'render'>

/**
 * 전광판 옆면에 선수 모형의 정지 이미지를 띄운다. 이미지는 만들 때 한 번 찍고,
 * 그래픽 장치가 초기화돼 이미지가 사라지면 capture로 다시 찍는다.
 * 화면 표시에만 쓰고 시야 판정과 좌석 선택에는 넣지 않는다.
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
    // 마주 보는 두 면은 크기가 같으므로 이미지를 함께 쓴다.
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

/** 시각 계산과 같은 세로 범위를 담도록 선수를 수평으로 찍는 카메라다. */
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
