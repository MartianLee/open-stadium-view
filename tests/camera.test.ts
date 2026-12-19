import { PerspectiveCamera, Vector3 } from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { beforeEach, describe, expect, it } from 'vitest'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'
import { createCameraRig, fitOverview, OVERVIEW_FOV } from '../src/scene/camera'

const seats = generateSeats(oval)
const seatById = (id: string) => seats.find((seat) => seat.id === id)!

describe('fitOverview', () => {
  it.each([16 / 9, 1, 0.5])('화면비 %s에서 모든 좌석이 화면 안에 있다', (aspect) => {
    const camera = new PerspectiveCamera(OVERVIEW_FOV, aspect, 0.1, 2000)
    fitOverview(camera, oval)
    camera.updateMatrixWorld(true)
    for (const seat of seats) {
      const ndc = new Vector3(...seat.position).project(camera)
      expect(Math.abs(ndc.x)).toBeLessThan(1)
      expect(Math.abs(ndc.y)).toBeLessThan(1)
    }
  })
})

describe('createCameraRig', () => {
  let camera: PerspectiveCamera
  let controls: OrbitControls
  let rig: ReturnType<typeof createCameraRig>

  beforeEach(() => {
    camera = new PerspectiveCamera(OVERVIEW_FOV, 1.5, 0.1, 2000)
    controls = new OrbitControls(camera, null)
    // 사용자가 회전·이동한 조감 상태
    camera.position.set(90, 120, -40)
    controls.target.set(5, 0, 3)
    controls.update()
    rig = createCameraRig(camera, controls)
  })

  it('좌석에 들어가면 눈 위치에서 중앙을 보고 컨트롤을 끈다', () => {
    const seat = seatById('oval-A-1-6')
    rig.enterSeat(seat)
    expect(camera.position.toArray()).toEqual(seat.position)
    expect(camera.fov).toBe(60)
    expect(controls.enabled).toBe(false)
    const expected = new Vector3(...seat.lookAt).sub(camera.position).normalize()
    expect(camera.getWorldDirection(new Vector3()).distanceTo(expected)).toBeLessThan(1e-6)
  })

  it('좌석 사이를 옮겨도 처음 조감으로 복귀하고 두 번 반복할 수 있다', () => {
    for (let round = 0; round < 2; round++) {
      rig.enterSeat(seatById('oval-A-1-6'))
      rig.enterSeat(seatById('oval-E-1-6'))
      expect(camera.position.toArray()).toEqual(seatById('oval-E-1-6').position)
      rig.exitSeat()
      expect(camera.position.distanceTo(new Vector3(90, 120, -40))).toBeLessThan(1e-6)
      expect(controls.target.toArray()).toEqual([5, 0, 3])
      expect(camera.fov).toBe(OVERVIEW_FOV)
      expect(controls.enabled).toBe(true)
    }
  })

  it('조감에서 복귀를 호출해도 카메라가 움직이지 않는다', () => {
    const before = camera.position.clone()
    rig.exitSeat()
    expect(camera.position.distanceTo(before)).toBeLessThan(1e-9)
  })

  it('시선과 시야각을 바꿔도 위치는 그대로고 복귀하면 조감 시야각이다', () => {
    const seat = seatById('oval-A-1-6')
    rig.enterSeat(seat)
    rig.lookAt([52.5, 1.22, 0])
    const expected = new Vector3(52.5, 1.22, 0).sub(camera.position).normalize()
    expect(camera.getWorldDirection(new Vector3()).distanceTo(expected)).toBeLessThan(1e-6)
    rig.setFov(35)
    expect(camera.fov).toBe(35)
    rig.setFov(120)
    expect(camera.fov).toBe(90)
    expect(camera.position.toArray()).toEqual(seat.position)
    rig.exitSeat()
    expect(camera.fov).toBe(OVERVIEW_FOV)
  })

  it('조감에서는 시선과 시야각 변경을 무시한다', () => {
    const before = camera.quaternion.clone()
    rig.lookAt([0, 0, 50])
    rig.setFov(90)
    expect(camera.quaternion.angleTo(before)).toBeLessThan(1e-9)
    expect(camera.fov).toBe(OVERVIEW_FOV)
  })
})
