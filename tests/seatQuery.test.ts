import { describe, expect, it } from 'vitest'
import { runSeatQuery } from '../src/data/seatQuery'

describe('runSeatQuery', () => {
  it('인자가 없으면 사용법을, list는 경기장 목록을 돌려준다', async () => {
    expect((await runSeatQuery([])).text).toContain('사용법')
    const { text, data } = await runSeatQuery(['list'])
    expect(text).toContain('oval')
    expect(data).toContainEqual(
      expect.objectContaining({ id: 'seoul-world-cup', seats: 63532, obstacles: 0 }),
    )
  })

  it('list 경기장은 구역마다 열 수와 열별 좌석 수를 돌려준다', async () => {
    const { data } = await runSeatQuery(['list', 'daegu-im-bank-park'])
    const sections = data as Array<{ section: string; rows: number; seatsPerRow: number[] }>
    const first = sections.find(({ section }) => section === '1E1')!
    expect(first.rows).toBe(7)
    expect(first.seatsPerRow).toHaveLength(7)
    const total = sections.flatMap(({ seatsPerRow }) => seatsPerRow).reduce((a, b) => a + b)
    expect(total).toBe(12386)
  })

  it('여러 경기장의 좌석을 물은 순서대로 비교한다', async () => {
    const ids = ['seoul-world-cup-2E4-27-1', 'oval-A-1-6', 'oval-E-1-6']
    const { data, text } = await runSeatQuery(ids)
    expect(data).toMatchObject([
      { seat: { id: ids[0] }, verdict: 'no-obstacles' },
      { seat: { id: ids[1] }, verdict: 'blocked' },
      { seat: { id: ids[2] }, verdict: 'clear', limits: expect.stringContaining('추정') },
    ])
    expect(data).toMatchObject([{}, { address: '?stadium=oval&seat=oval-A-1-6' }, {}])
    expect(text.match(/한계:/g)).toHaveLength(3)
  })

  it.each([
    [['oval-A-1-99'], 'oval-A-1-99'],
    [['nowhere-1-1'], 'nowhere-1-1'],
    [['list', 'nowhere'], 'nowhere'],
    [['oval-A-1-6', '--jsn'], '--jsn'],
  ])('%j는 무엇이 틀렸는지 알리고 실패한다', async (args, part) => {
    await expect(runSeatQuery(args)).rejects.toThrow(part)
  })
})
