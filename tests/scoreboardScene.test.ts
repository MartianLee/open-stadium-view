import {
  Box3,
  type Camera,
  Mesh,
  MeshBasicMaterial,
  type Object3D,
  Scene,
  Vector3,
  type WebGLRenderTarget,
} from 'three'
import { describe, expect, it } from 'vitest'
import { chaseCenter } from '../src/data/chaseCenter'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'
import { type Framing, getScreens, PLAYER_HEIGHT, playerOnScreen } from '../src/domain/scoreboard'
import { getTargets } from '../src/domain/targets'
import type { StadiumSpec } from '../src/domain/types'
import { createStadium } from '../src/scene/createStadium'
import { createPlayerFigures } from '../src/scene/players'
import { createScoreboard } from '../src/scene/scoreboard'
import { checkVisibility } from '../src/scene/visibility'

/** WebGL이 없는 Node에서 촬영 호출만 기록하는 대역이다. */
function setup(spec: StadiumSpec = chaseCenter) {
  const previous = {} as WebGLRenderTarget
  let current: WebGLRenderTarget | null = previous
  const shots: Array<{ target: WebGLRenderTarget; low: number; top: number; aspect: number }> = []
  const disposed: string[] = []
  const track = (name: string, object: object) =>
    (object as Mesh['geometry']).addEventListener('dispose', () => disposed.push(name))

  const scoreboard = createScoreboard(
    {
      getRenderTarget: () => current,
      setRenderTarget: (target) => {
        current = target as WebGLRenderTarget | null
      },
      render: (scene: Object3D, camera: Camera) => {
        scene.updateMatrixWorld(true)
        camera.updateMatrixWorld(true)
        const box = new Box3().setFromObject((scene as Scene).getObjectByName('players')!)
        const y = (height: number) => new Vector3(0, height, 0).project(camera).y
        const { elements } = camera.projectionMatrix
        shots.push({
          target: current!,
          low: y(box.min.y),
          top: y(box.max.y),
          aspect: elements[5] / elements[0],
        })
        track('target', current!)
        scene.traverse((object) => {
          if (object instanceof Mesh) track('figure', object.geometry)
        })
      },
    },
    spec,
  )
  const meshes = scoreboard.group.children as Array<Mesh<Mesh['geometry'], MeshBasicMaterial>>
  return { scoreboard, meshes, shots, disposed, previous, currentTarget: () => current, track }
}

describe('createScoreboard', () => {
  it('네 화면을 바깥을 향하게 붙이고 조명과 안개를 받지 않게 한다', () => {
    const { meshes } = setup()
    const screens = getScreens(chaseCenter)
    expect(meshes).toHaveLength(4)
    meshes.forEach((mesh, index) => {
      const { center, normal, width, height } = screens[index]
      mesh.updateMatrixWorld(true)
      expect(mesh.position.toArray()).toEqual(center)
      const facing = mesh.getWorldDirection(new Vector3())
      expect(facing.distanceTo(new Vector3(...normal))).toBeCloseTo(0)
      const size = new Box3().setFromObject(mesh).getSize(new Vector3())
      expect(Math.max(size.x, size.z)).toBeCloseTo(width)
      expect(size.y).toBeCloseTo(height)
      expect(mesh.material).toBeInstanceOf(MeshBasicMaterial)
      expect(mesh.material).toMatchObject({ fog: false, toneMapped: false, transparent: false })
    })
  })

  it('비율과 구도마다 한 번씩 네 장만 찍고 이전 렌더 타깃을 되돌린다', () => {
    const { shots, currentTarget, previous, scoreboard } = setup()
    expect(shots).toHaveLength(4)
    expect(new Set(shots.map(({ target }) => target)).size).toBe(4)
    for (const { target, aspect } of shots) {
      expect(target.width / target.height).toBeCloseTo(aspect, 2)
    }
    expect(currentTarget()).toBe(previous)
    scoreboard.show('closeUp')
    expect(shots).toHaveLength(4)
  })

  it('capture는 같은 렌더 타깃 네 개에 다시 찍는다', () => {
    const { scoreboard, shots, currentTarget, previous } = setup()
    const first = shots.map(({ target }) => target)
    scoreboard.capture()
    expect(shots.slice(4).map(({ target }) => target)).toEqual(first)
    expect(currentTarget()).toBe(previous)
  })

  it.each<Framing>(['full', 'closeUp'])('%s 이미지의 선수 크기는 시각 계산과 같다', (framing) => {
    const { scoreboard, meshes, shots } = setup()
    scoreboard.show(framing)
    getScreens(chaseCenter).forEach((screen, index) => {
      const { map } = meshes[index].material
      const shot = shots.find(({ target }) => target.texture === map)!
      expect(shot.aspect).toBeCloseTo(screen.width / screen.height)
      const [low, top] = playerOnScreen(screen, framing)
      const ndc = (y: number) => ((y - screen.center[1]) / screen.height) * 2
      expect(shot.top).toBeCloseTo(ndc(top[1]))
      // 근접에서는 다리가 화면 아래로 잘린다.
      expect(Math.max(shot.low, -1)).toBeCloseTo(ndc(low[1]))
    })
  })

  it('크기 계산에 쓰는 키는 선수 모형의 키와 같다', () => {
    const figure = createPlayerFigures([{ team: 0, position: [0, 0, 0], yaw: 0 }])
    expect(new Box3().setFromObject(figure).max.y).toBeCloseTo(PLAYER_HEIGHT)
  })

  it('촬영용 선수는 바로, 나머지는 dispose에서 해제한다', () => {
    const { scoreboard, meshes, disposed, track } = setup()
    expect(disposed).toContain('figure')
    expect(disposed).not.toContain('target')
    for (const { geometry, material } of meshes) {
      track('geometry', geometry)
      track('material', material)
    }
    scoreboard.dispose()
    const count = (name: string) => disposed.filter((item) => item === name).length
    expect([count('target'), count('geometry'), count('material')]).toEqual([4, 4, 4])
  })

  it('화면이 없는 경기장에서는 아무것도 만들지 않는다', () => {
    const { meshes, shots } = setup(oval)
    expect(meshes).toHaveLength(0)
    expect(shots).toHaveLength(0)
  })

  it('화면은 장애물과 좌석 선택의 가림 대상에 들어가지 않고 판정을 바꾸지 않는다', () => {
    const seats = generateSeats(chaseCenter)
    const { group, obstacleMeshes, pickOccluders } = createStadium(chaseCenter, seats, 1)
    const targets = getTargets(chaseCenter)
    const sample = seats.filter((_, index) => index % 500 === 0)
    const verdicts = () =>
      sample.map(({ position }) => checkVisibility(position, targets, obstacleMeshes))
    const before = verdicts()
    const { scoreboard, meshes } = setup()
    new Scene().add(group, scoreboard.group)
    expect(obstacleMeshes.map(({ name }) => name)).toEqual(['SB-body', 'SB-halo'])
    for (const mesh of meshes) expect(pickOccluders).not.toContain(mesh)
    expect(verdicts()).toEqual(before)
  })
})
