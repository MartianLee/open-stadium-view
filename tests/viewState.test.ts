import { describe, expect, it } from 'vitest'
import { DEFAULT_CONDITIONS } from '../src/domain/environment'
import { formatViewState, parseViewState, type ViewState } from '../src/domain/viewState'

const IDS = ['oval', 'chase-center']
const initial: ViewState = {
  stadiumId: 'oval',
  seatId: null,
  conditions: DEFAULT_CONDITIONS,
  occupancy: 'empty',
}

describe('viewState', () => {
  it("an empty address is the first venue's overview, and that state leaves the address empty", () => {
    expect(parseViewState('', IDS)).toEqual(initial)
    expect(formatViewState(initial, IDS)).toBe('')
  })

  it.each<[string, ViewState]>([
    ['venue only', { ...initial, stadiumId: 'chase-center' }],
    ['seat', { ...initial, seatId: 'oval-A-1-6' }],
    ['non-ASCII section', { ...initial, stadiumId: 'chase-center', seatId: 'chase-center-Tribüne1-11-1' }],
    ['conditions', { ...initial, seatId: 'oval-A-1-6', conditions: { time: 'night', weather: 'rain' } }],
    ['few people', { ...initial, seatId: 'oval-A-1-6', occupancy: '30' }],
    ['every seat taken', { ...initial, seatId: 'oval-A-1-6', occupancy: 'full' }],
    ['conditions only', { ...initial, conditions: { time: 'day', weather: 'fog' } }],
  ])('turns a state with %s into an address and back', (_, state) => {
    expect(parseViewState(formatViewState(state, IDS), IDS)).toEqual(state)
  })

  it('leaves default conditions out of the address', () => {
    const search = formatViewState({ ...initial, seatId: 'oval-A-1-6' }, IDS)
    expect(search).toBe('?stadium=oval&seat=oval-A-1-6')
  })

  it('finds the venue from a seat ID alone', () => {
    expect(parseViewState('?seat=chase-center-Upper1-11-1', IDS)).toMatchObject({
      stadiumId: 'chase-center',
      seatId: 'chase-center-Upper1-11-1',
    })
  })

  it('passes unknown venues and seats through so the app can report them', () => {
    expect(parseViewState('?stadium=nowhere&seat=oval-Z-9-9', IDS)).toMatchObject({
      stadiumId: 'nowhere',
      seatId: 'oval-Z-9-9',
    })
  })

  it('writes the occupancy as crowd, and takes unknown values as empty', () => {
    expect(formatViewState({ ...initial, seatId: 'oval-A-1-6', occupancy: '80' }, IDS)).toBe(
      '?stadium=oval&seat=oval-A-1-6&crowd=80',
    )
    for (const value of ['', '40', '100', 'FULL']) {
      expect(parseViewState(`?crowd=${value}`, IDS).occupancy).toBe('empty')
    }
  })

  it('uses defaults for unknown times and weather', () => {
    expect(parseViewState('?time=noon&weather=snow', IDS).conditions).toEqual(DEFAULT_CONDITIONS)
  })
})
