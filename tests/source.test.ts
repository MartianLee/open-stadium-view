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
})
