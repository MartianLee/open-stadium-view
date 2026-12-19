import { describe, expect, it } from 'vitest'
import { DEFAULT_CONDITIONS } from '../src/domain/environment'
import { formatViewState, parseViewState, type ViewState } from '../src/domain/viewState'

const IDS = ['oval', 'chase-center']
const initial: ViewState = { stadiumId: 'oval', seatId: null, conditions: DEFAULT_CONDITIONS }

describe('viewState', () => {
  it('빈 주소는 첫 경기장의 조감이고, 그 상태는 주소를 비워 둔다', () => {
    expect(parseViewState('', IDS)).toEqual(initial)
    expect(formatViewState(initial, IDS)).toBe('')
  })

  it.each<[string, ViewState]>([
    ['경기장만', { ...initial, stadiumId: 'chase-center' }],
    ['좌석', { ...initial, seatId: 'oval-A-1-6' }],
    ['한글 구역', { ...initial, stadiumId: 'chase-center', seatId: 'chase-center-상단1-11-1' }],
    ['조건', { ...initial, seatId: 'oval-A-1-6', conditions: { time: 'night', weather: 'rain' } }],
    ['조건만', { ...initial, conditions: { time: 'day', weather: 'fog' } }],
  ])('%s 상태를 주소로 바꿨다가 되돌린다', (_, state) => {
    expect(parseViewState(formatViewState(state, IDS), IDS)).toEqual(state)
  })

  it('기본 조건은 주소에서 뺀다', () => {
    const search = formatViewState({ ...initial, seatId: 'oval-A-1-6' }, IDS)
    expect(search).toBe('?stadium=oval&seat=oval-A-1-6')
  })

  it('좌석 ID만 있어도 경기장을 찾는다', () => {
    expect(parseViewState('?seat=chase-center-상단1-11-1', IDS)).toMatchObject({
      stadiumId: 'chase-center',
      seatId: 'chase-center-상단1-11-1',
    })
  })

  it('없는 경기장과 좌석은 바꾸지 않고 넘겨 화면에서 알리게 한다', () => {
    expect(parseViewState('?stadium=nowhere&seat=oval-Z-9-9', IDS)).toMatchObject({
      stadiumId: 'nowhere',
      seatId: 'oval-Z-9-9',
    })
  })

  it('모르는 시간과 날씨는 기본값으로 둔다', () => {
    expect(parseViewState('?time=noon&weather=snow', IDS).conditions).toEqual(DEFAULT_CONDITIONS)
  })
})
