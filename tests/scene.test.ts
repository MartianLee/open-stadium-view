import { PerspectiveCamera, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { oval } from '../src/data/oval'
import { generateSeats } from '../src/domain/generateSeats'
import { createStadium } from '../src/scene/createStadium'
import { pickSeat } from '../src/scene/pickSeat'

const seats = generateSeats(oval)
const stadium = createStadium(oval, seats)
stadium.group.updateMatrixWorld(true)

const worldPosition = (name: string) => {
  const object = stadium.group.getObjectByName(name)
  if (!object) throw new Error(`${name} 객체가 없습니다.`)
  return object.getWorldPosition(new Vector3())
}

describe('createStadium', () => {
  it('골대 중심 X는 ±52.5이고 중앙 원은 원점에 있다', () => {
    expect(worldPosition('goal-east').x).toBeCloseTo(52.5)
    expect(worldPosition('goal-west').x).toBeCloseTo(-52.5)
    expect(worldPosition('center-circle').x).toBeCloseTo(0)
    expect(worldPosition('center-circle').z).toBeCloseTo(0)
  })

  it('좌석 메시는 1408개이고 ID 배열과 순서가 같다', () => {
    expect(stadium.seatMesh.count).toBe(1408)
    expect(stadium.seatIds).toHaveLength(1408)
    expect(stadium.seatIds[0]).toBe('oval-A-1-1')
  })
})

describe('pickSeat', () => {
  // 화면 왼쪽 위가 (100, 50)인 캔버스로 오프셋 처리까지 확인한다.
  const rect = { left: 100, top: 50, width: 800, height: 600 }
  const camera = new PerspectiveCamera(45, rect.width / rect.height, 0.1, 1000)
  camera.position.set(0, 60, 0)
  camera.lookAt(0, 2, 54)
  camera.updateMatrixWorld(true)

  const pointerAt = (id: string) => {
    const seat = seats.find((candidate) => candidate.id === id)!
    const [x, y, z] = seat.position
    const ndc = new Vector3(x, y - 0.8, z).project(camera)
    return {
      clientX: rect.left + ((ndc.x + 1) / 2) * rect.width,
      clientY: rect.top + ((1 - ndc.y) / 2) * rect.height,
    }
  }

  it.each(['oval-A-1-6', 'oval-A-1-7', 'oval-A-8-3'])('%s 위를 누르면 그 ID를 돌려준다', (id) => {
    expect(pickSeat(pointerAt(id), rect, camera, stadium.seatMesh, stadium.seatIds)).toBe(id)
  })

  it('빈 공간은 null이다', () => {
    const pointer = { clientX: 101, clientY: 51 }
    expect(pickSeat(pointer, rect, camera, stadium.seatMesh, stadium.seatIds)).toBeNull()
  })

  it('관중석 뒷벽에 가린 좌석은 고르지 않는다', () => {
    const outside = new PerspectiveCamera(45, rect.width / rect.height, 0.1, 1000)
    outside.position.set(0, 2, 120)
    outside.lookAt(0, 1.8, 54)
    outside.updateMatrixWorld(true)
    const center = { clientX: 500, clientY: 350 }
    const { seatMesh, seatIds, pickOccluders } = stadium
    expect(pickSeat(center, rect, outside, seatMesh, seatIds)).not.toBeNull()
    expect(pickSeat(center, rect, outside, seatMesh, seatIds, pickOccluders)).toBeNull()
  })

  it.each([
    ['기둥', [0, 12, -120], 'oval-A-1-6'],
    // 동쪽 골대 기둥(z=3.72)이 시선 한가운데 걸리는 위치
    ['골대', [25, 1.4, 7.44], 'oval-E-1-6'],
  ] as const)('%s 뒤에 가린 좌석은 고르지 않는다', (_, eye, id) => {
    const [x, y, z] = seats.find((seat) => seat.id === id)!.position
    const low = new PerspectiveCamera(45, rect.width / rect.height, 0.1, 1000)
    low.position.set(eye[0], eye[1], eye[2])
    low.lookAt(x, y - 0.8, z)
    low.updateMatrixWorld(true)
    const center = { clientX: 500, clientY: 350 }
    const { seatMesh, seatIds, pickOccluders } = stadium
    expect(pickSeat(center, rect, low, seatMesh, seatIds)).toBe(id)
    expect(pickSeat(center, rect, low, seatMesh, seatIds, pickOccluders)).toBeNull()
  })
})
