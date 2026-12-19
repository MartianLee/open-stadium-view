import { describe, expect, it } from 'vitest'
import { localStadium } from '../src/data/localStadium'

describe('localStadium', () => {
  it('oval을 불러오면 시드와 1408석을 돌려준다', async () => {
    const { spec, seats } = await localStadium.load('oval')
    expect(spec.id).toBe('oval')
    expect(seats).toHaveLength(1408)
  })

  it.each(['unknown', 'toString'])('등록되지 않은 ID %s는 거부한다', async (id) => {
    await expect(localStadium.load(id)).rejects.toThrow(id)
  })

  it('목록에 있는 경기장은 모두 불러올 수 있다', async () => {
    const entries = localStadium.list()
    expect(entries[0]).toEqual({ id: 'oval', name: '가상 타원 경기장' })
    for (const { id } of entries) {
      const { spec, seats } = await localStadium.load(id)
      expect(spec.id).toBe(id)
      expect(seats.length).toBeGreaterThan(0)
    }
  })

  it('모든 경기장에 쓸 수 있는 조명 값이 있다', async () => {
    for (const { id } of localStadium.list()) {
      const { spec } = await localStadium.load(id)
      const { horizontalLux, fixtureCount, lights, note, indoor } = spec.lighting
      expect(horizontalLux, id).toBeGreaterThan(0)
      expect(fixtureCount === null || fixtureCount > 0, id).toBe(true)
      expect(lights.length, id).toBeGreaterThanOrEqual(1)
      expect(lights.length, id).toBeLessThanOrEqual(4)
      for (const { position, weight } of lights) {
        expect(position[1], id).toBeGreaterThan(0)
        expect(weight, id).toBeGreaterThan(0)
      }
      expect(note, id).not.toBe('')
      expect(indoor !== null, id).toBe(id === 'chase-center')
      if (indoor) {
        // 관중석 구역은 코트보다 어둡고, 조명은 모두 천장 그리드에 달린다.
        expect(indoor.seatingLux).toBeGreaterThan(0)
        expect(indoor.seatingLux).toBeLessThan(horizontalLux)
        for (const { position } of lights) {
          expect(position[1]).toBe(indoor.grid.height)
          expect(Math.abs(position[0])).toBeLessThan(indoor.grid.length / 2)
          expect(Math.abs(position[2])).toBeLessThan(indoor.grid.width / 2)
        }
      }
      // 골대 이름의 방위와 북쪽이 서로 맞아야 저녁 해가 서쪽에 온다.
      expect(spec.northTurn, id).toBe(spec.goalLabels.plusX === '북쪽 골대' ? 0.25 : 0.5)
    }
  })
})
