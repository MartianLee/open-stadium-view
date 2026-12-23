import { describe, expect, it } from 'vitest'
import { runSeatQuery } from '../src/data/seatQuery'

describe('runSeatQuery', () => {
  it('no arguments return the usage, and list returns the venues', async () => {
    expect((await runSeatQuery([])).text).toContain('Usage')
    const { text, data } = await runSeatQuery(['list'])
    expect(text).toContain('oval')
    expect(data).toContainEqual(
      expect.objectContaining({ id: 'seoul-world-cup', country: 'South Korea', seats: 63532, obstacles: 0 }),
    )
  })

  it('list <venue> returns the rows of each section and the seats in each row', async () => {
    const { data } = await runSeatQuery(['list', 'daegu-im-bank-park'])
    const sections = data as Array<{ section: string; rows: number; seatsPerRow: number[] }>
    const first = sections.find(({ section }) => section === '1E1')!
    expect(first.rows).toBe(9)
    expect(first.seatsPerRow).toHaveLength(9)
    const total = sections.flatMap(({ seatsPerRow }) => seatsPerRow).reduce((a, b) => a + b)
    expect(total).toBe(12398)
  })

  it('compares seats from several venues in the order asked', async () => {
    const ids = ['seoul-world-cup-2E4-27-1', 'oval-A-1-6', 'oval-E-1-6']
    const { data, text } = await runSeatQuery(ids)
    expect(data).toMatchObject([
      { seat: { id: ids[0] }, verdict: 'no-obstacles' },
      { seat: { id: ids[1] }, verdict: 'blocked' },
      { seat: { id: ids[2] }, verdict: 'clear', limits: expect.stringContaining('estimate') },
    ])
    expect(data).toMatchObject([{}, { address: '?stadium=oval&seat=oval-A-1-6' }, {}])
    expect(text.match(/Limits:/g)).toHaveLength(3)
    expect(text.match(/of the field\./g)).toHaveLength(3)
    expect(data).toMatchObject([{ fieldHidden: 0 }, { fieldHidden: expect.any(Number) }, {}])
  })

  it.each([
    [['oval-A-1-99'], 'oval-A-1-99'],
    [['nowhere-1-1'], 'nowhere-1-1'],
    [['list', 'nowhere'], 'nowhere'],
    [['oval-A-1-6', '--jsn'], '--jsn'],
  ])('%j fails and says what is wrong', async (args, part) => {
    await expect(runSeatQuery(args)).rejects.toThrow(part)
  })
})
