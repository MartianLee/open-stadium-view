import { PerspectiveCamera, Vector3 } from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { beforeEach, describe, expect, it } from 'vitest'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'
import { createCameraRig, fitOverview, OVERVIEW_FOV } from '../src/scene/camera'

const seats = generateSeats(oval)
const seatById = (id: string) => seats.find((seat) => seat.id === id)!

describe('fitOverview', () => {
  it.each([16 / 9, 1, 0.5])('every seat is in view at aspect ratio %s', (aspect) => {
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
    // An overview the user has rotated and panned
    camera.position.set(90, 120, -40)
    controls.target.set(5, 0, 3)
    controls.update()
    rig = createCameraRig(camera, controls, oval)
  })

  it('entering a seat looks at the center from the eye position and turns the controls off', () => {
    const seat = seatById('oval-A-1-6')
    rig.enterSeat(seat)
    expect(camera.position.toArray()).toEqual(seat.position)
    expect(camera.fov).toBe(60)
    expect(controls.enabled).toBe(false)
    expect(camera.near).toBe(0.1)
    const expected = new Vector3(...seat.lookAt).sub(camera.position).normalize()
    expect(camera.getWorldDirection(new Vector3()).distanceTo(expected)).toBeLessThan(1e-6)
  })

  it('returns to the first overview after moving between seats, twice in a row', () => {
    for (let round = 0; round < 2; round++) {
      rig.enterSeat(seatById('oval-A-1-6'))
      rig.enterSeat(seatById('oval-E-1-6'))
      expect(camera.position.toArray()).toEqual(seatById('oval-E-1-6').position)
      rig.exitSeat()
      expect(camera.position.distanceTo(new Vector3(90, 120, -40))).toBeLessThan(1e-6)
      expect(controls.target.toArray()).toEqual([5, 0, 3])
      expect(camera.fov).toBe(OVERVIEW_FOV)
      expect(controls.enabled).toBe(true)
      expect(camera.near).toBe(1)
    }
  })

  it('leaving a seat while in the overview does not move the camera', () => {
    const before = camera.position.clone()
    rig.exitSeat()
    expect(camera.position.distanceTo(before)).toBeLessThan(1e-9)
  })

  it('changing the look direction and field of view keeps the position, and leaving restores the overview field of view', () => {
    const seat = seatById('oval-A-1-6')
    rig.enterSeat(seat)
    rig.lookAt([52.5, 1.22, 0])
    const expected = new Vector3(52.5, 1.22, 0).sub(camera.position).normalize()
    expect(camera.getWorldDirection(new Vector3()).distanceTo(expected)).toBeLessThan(1e-6)
    rig.setFov(35)
    expect(camera.fov).toBe(35)
    rig.setFov(10)
    expect(camera.fov).toBe(35)
    rig.setFov(120)
    expect(camera.fov).toBe(90)
    expect(camera.position.toArray()).toEqual(seat.position)
    rig.exitSeat()
    expect(camera.fov).toBe(OVERVIEW_FOV)
  })

  it('the overview ignores look direction and field of view changes', () => {
    const before = camera.quaternion.clone()
    rig.lookAt([0, 0, 50])
    rig.setFov(90)
    expect(camera.quaternion.angleTo(before)).toBeLessThan(1e-9)
    expect(camera.fov).toBe(OVERVIEW_FOV)
  })
})

describe('aspect ratio changes', () => {
  const setup = () => {
    const camera = new PerspectiveCamera(OVERVIEW_FOV, 16 / 9, 0.1, 2000)
    fitOverview(camera, oval)
    const controls = new OrbitControls(camera, null)
    return { camera, controls, rig: createCameraRig(camera, controls, oval) }
  }
  const seatsOutside = (camera: PerspectiveCamera) => {
    camera.updateMatrixWorld(true)
    return seats.filter((seat) => {
      const ndc = new Vector3(...seat.position).project(camera)
      return Math.abs(ndc.x) > 1 || Math.abs(ndc.y) > 1
    }).length
  }

  it('every seat stays visible from landscape to portrait, and switching back restores the distance', () => {
    const { camera, controls, rig } = setup()
    const before = camera.position.clone()
    rig.setAspect(390 / 844)
    expect(seatsOutside(camera)).toBe(0)
    expect(controls.maxDistance).toBeGreaterThan(camera.position.length())
    rig.setAspect(16 / 9)
    expect(camera.position.distanceTo(before)).toBeLessThan(1e-6)
  })

  it('a change while seated keeps the eye position, and the restored overview shows every seat', () => {
    const { camera, rig } = setup()
    const seat = seatById('oval-A-1-6')
    rig.enterSeat(seat)
    rig.setAspect(390 / 844)
    expect(camera.position.toArray()).toEqual(seat.position)
    expect(camera.fov).toBe(60)
    rig.exitSeat()
    expect(seatsOutside(camera)).toBe(0)
  })

  it('keeps the direction and relative zoom the user chose', () => {
    const { camera, controls, rig } = setup()
    const fitted = camera.position.length()
    camera.position.set(1, 1, 0).setLength(fitted / 2)
    controls.update()
    rig.setAspect(0.5)
    const { x, y, z } = camera.position.clone().normalize()
    expect([x, y, z].map((value) => +value.toFixed(6))).toEqual([0.707107, 0.707107, 0])
    expect(camera.position.length() / (controls.maxDistance / 1.5)).toBeCloseTo(0.5)
  })
})
