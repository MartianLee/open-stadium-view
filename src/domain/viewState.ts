import { type Conditions, DEFAULT_CONDITIONS, TIMES, WEATHERS } from './environment'

/** 주소로 주고받는 화면 상태다. 시선, 시야각, 선수 배치는 담지 않는다. */
export interface ViewState {
  stadiumId: string
  seatId: string | null
  conditions: Conditions
}

/** 없는 경기장이나 좌석도 그대로 돌려준다. 다른 좌석으로 바꾸면 잘못 알려주게 된다. */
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
  }
}

/** 처음 여는 화면과 같은 값은 빼고 ?로 시작하는 주소를 만든다. */
export function formatViewState(
  { stadiumId, seatId, conditions: { time, weather } }: ViewState,
  stadiumIds: string[],
): string {
  const params = new URLSearchParams()
  if (seatId || stadiumId !== stadiumIds[0]) params.set('stadium', stadiumId)
  if (seatId) params.set('seat', seatId)
  if (time !== DEFAULT_CONDITIONS.time) params.set('time', time)
  if (weather !== DEFAULT_CONDITIONS.weather) params.set('weather', weather)
  return params.size ? `?${params}` : ''
}
