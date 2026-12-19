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
})
