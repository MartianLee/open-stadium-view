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
import { type Framing, getScreens, PLAYER_HEIGHT, playerOnScreen } from '../src/domain/scoreboard'
import type { StadiumSpec } from '../src/domain/types'
import { createPlayerFigures } from '../src/scene/players'
import { createScoreboard } from '../src/scene/scoreboard'

/** A stand-in that only records capture calls, because Node has no WebGL. */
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
  it('attaches four screens facing outward that ignore lights and fog', () => {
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

  it('captures four images, one per aspect ratio and framing, and restores the previous render target', () => {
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

  it('capture draws into the same four render targets again', () => {
    const { scoreboard, shots, currentTarget, previous } = setup()
    const first = shots.map(({ target }) => target)
    scoreboard.capture()
    expect(shots.slice(4).map(({ target }) => target)).toEqual(first)
    expect(currentTarget()).toBe(previous)
  })

  it.each<Framing>(['full', 'closeUp'])('the player size in the %s image matches the angle calculation', (framing) => {
    const { scoreboard, meshes, shots } = setup()
    scoreboard.show(framing)
    getScreens(chaseCenter).forEach((screen, index) => {
      const { map } = meshes[index].material
      const shot = shots.find(({ target }) => target.texture === map)!
      expect(shot.aspect).toBeCloseTo(screen.width / screen.height)
      const [low, top] = playerOnScreen(screen, framing)
      const ndc = (y: number) => ((y - screen.center[1]) / screen.height) * 2
      expect(shot.top).toBeCloseTo(ndc(top[1]))
      // In a close-up the legs are cut off below the screen.
      expect(Math.max(shot.low, -1)).toBeCloseTo(ndc(low[1]))
    })
  })

  it('the height used for size calculations matches the player figure', () => {
    const figure = createPlayerFigures([{ team: 0, position: [0, 0, 0], yaw: 0 }])
    expect(new Box3().setFromObject(figure).max.y).toBeCloseTo(PLAYER_HEIGHT)
  })

  it('frees the player used for capture at once and the rest on dispose', () => {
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

  it('creates nothing in a venue without screens', () => {
    const { meshes, shots } = setup(oval)
    expect(meshes).toHaveLength(0)
    expect(shots).toHaveLength(0)
  })
})
