import { OCCUPANCIES, type OccupancyId } from './crowd'
import { type Conditions, DEFAULT_CONDITIONS, TIMES, WEATHERS } from './environment'

/** View state carried in the address. Look direction, field of view and player placement are left out. */
export interface ViewState {
  stadiumId: string
  seatId: string | null
  conditions: Conditions
  occupancy: OccupancyId
}

/** Returns unknown venues and seats as they are. Swapping in another seat would mislead people. */
export function parseViewState(search: string, stadiumIds: string[]): ViewState {
  const params = new URLSearchParams(search)
  const seatId = params.get('seat') || null
  const { time, weather } = DEFAULT_CONDITIONS
  return {
    stadiumId:
      params.get('stadium') ||
      stadiumIds.find((id) => seatId?.startsWith(`${id}-`)) ||
      stadiumIds[0],
    seatId,
    conditions: {
      time: TIMES.find(({ id }) => id === params.get('time'))?.id ?? time,
      weather: WEATHERS.find(({ id }) => id === params.get('weather'))?.id ?? weather,
    },
    occupancy: OCCUPANCIES.find(({ id }) => id === params.get('crowd'))?.id ?? 'empty',
  }
}

/** Builds an address starting with ?, leaving out values that match the initial view. */
export function formatViewState(
  { stadiumId, seatId, conditions: { time, weather }, occupancy }: ViewState,
  stadiumIds: string[],
): string {
  const params = new URLSearchParams()
  if (seatId || stadiumId !== stadiumIds[0]) params.set('stadium', stadiumId)
  if (seatId) params.set('seat', seatId)
  if (time !== DEFAULT_CONDITIONS.time) params.set('time', time)
  if (weather !== DEFAULT_CONDITIONS.weather) params.set('weather', weather)
  if (occupancy !== 'empty') params.set('crowd', occupancy)
  return params.size ? `?${params}` : ''
}
