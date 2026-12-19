import { Mesh, Raycaster, Vector3 } from 'three'
import { beforeAll, describe, expect, it } from 'vitest'
import { generateSeats } from '../src/domain/generateSeats'
import { getTargets } from '../src/domain/targets'
import type { Seat, StadiumSpec } from '../src/domain/types'
import { createStadium } from '../src/scene/createStadium'
import { findBlocker } from '../src/scene/visibility'

interface Expectation {
  capacity: number // 문서로 확인한 좌석 수
  tolerance: number // 허용하는 상대 오차
}

const SAMPLE_SIZE = 300

/** 모든 경기장 모델이 지켜야 할 조건을 검사한다. */
export function describeVenue(spec: StadiumSpec, { capacity, tolerance }: Expectation) {
  describe(`${spec.name} 모델`, () => {
    let seats: Seat[]
    let sample: Seat[]
    let stands: Mesh[]
    const eyeHeights = new Map(
      spec.tiers.flatMap((tier) => tier.sections.map((section) => [section, tier.eyeHeight])),
    )

    beforeAll(() => {
      seats = generateSeats(spec)
      const stadium = createStadium(spec, seats)
      stadium.group.updateMatrixWorld(true)
      stands = stadium.standMeshes
      // 층마다 고르게 뽑되 각 층의 첫 열과 마지막 열은 반드시 넣는다.
      sample = spec.tiers.flatMap((tier) => {
        const own = seats.filter((seat) => tier.sections.includes(seat.section))
        const step = Math.max(1, Math.floor((own.length * spec.tiers.length) / SAMPLE_SIZE))
        const edges = own.filter(
          ({ row, seat }) => (row === 1 || row === tier.rows) && seat === 1,
        )
        return [...own.filter((_, index) => index % step === 0), ...edges]
      })
    })

    it('좌석 수가 확인된 수용 인원에 가깝다', () => {
      expect(Math.abs(seats.length - capacity) / capacity).toBeLessThanOrEqual(tolerance)
    })

    it('구역 이름과 좌석 ID가 겹치지 않고 좌표가 유효하다', () => {
      const sections = spec.tiers.flatMap((tier) => tier.sections)
      expect(new Set(sections).size).toBe(sections.length)
      expect(new Set(seats.map((seat) => seat.id)).size).toBe(seats.length)
      expect(seats.every((seat) => seat.position.every(Number.isFinite))).toBe(true)
    })

    it('같은 열에서 이웃한 좌석은 0.4m 이상 떨어져 있다', () => {
      const tight = seats.filter((seat, index) => {
        const next = seats[index + 1]
        if (next?.section !== seat.section || next.row !== seat.row) return false
        const [x, , z] = seat.position
        const [nextX, , nextZ] = next.position
        return Math.hypot(nextX - x, nextZ - z) < 0.4
      })
      expect(tight.map((seat) => seat.id)).toEqual([])
    })

    it('좌석이 경기 공간 밖에 있다', () => {
      const { length, width } = spec.field
      const inside = seats.filter(
        ({ position: [x, , z] }) => Math.abs(x) < length / 2 && Math.abs(z) < width / 2,
      )
      expect(inside.map((seat) => seat.id)).toEqual([])
    })

    it('눈 아래에는 자기 열 바닥이, 머리 위에는 1m 이상의 공간이 있다', () => {
      const down = new Vector3(0, -1, 0)
      const up = new Vector3(0, 1, 0)
      const bad = sample.filter((seat) => {
        const eye = new Vector3(...seat.position)
        const floor = new Raycaster(eye, down).intersectObjects(stands, false)[0]?.distance
        const ceiling = new Raycaster(eye, up, 0, 1).intersectObjects(stands, false).length
        return Math.abs((floor ?? 0) - eyeHeights.get(seat.section)!) > 0.02 || ceiling > 0
      })
      expect(bad.map((seat) => seat.id)).toEqual([])
    })

    it('관중석 구조물이 중앙과 양 골대를 가리지 않는다', () => {
      const targets = getTargets(spec)
      const blocked = sample.flatMap((seat) =>
        targets
          .filter(({ position }) => findBlocker(seat.position, position, stands) !== null)
          .map(({ id }) => `${seat.id}:${id}`),
      )
      expect(blocked).toEqual([])
    })
  })
}
