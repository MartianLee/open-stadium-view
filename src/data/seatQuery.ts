import { formatReport, type SeatReport } from '../domain/seatReport'
import { formatViewState } from '../domain/viewState'
import { DEFAULT_CONDITIONS } from '../domain/environment'
import { inspectSeat } from '../scene/inspectSeat'
import { createObstacleMeshes } from '../scene/obstacles'
import { localStadium } from './localStadium'

const USAGE = `사용법
  node scripts/seat.mjs list                경기장 목록
  node scripts/seat.mjs list <경기장 ID>     구역별 열 수와 좌석 수
  node scripts/seat.mjs <좌석 ID> [...]      좌석의 시야 판정. 여러 개를 주면 차례로 비교한다.
  --json                                    결과를 JSON으로 출력

좌석 ID는 경기장-구역-열-번호 형식이다. 예: oval-A-1-6`

/** 명령줄 조회의 결과다. text는 사람이, data는 프로그램이 읽는다. */
export interface QueryResult {
  text: string
  data: unknown
}

/** 화면과 같은 좌석, 장애물, 판정을 브라우저 없이 조회한다. 잘못된 인자는 예외로 알린다. */
export async function runSeatQuery(args: string[]): Promise<QueryResult> {
  const option = args.find((arg) => arg.startsWith('-'))
  if (option) throw new Error(`모르는 옵션입니다: ${option}`)
  if (!args.length) return { text: USAGE, data: { usage: USAGE } }
  if (args[0] !== 'list') return inspect(args)
  if (args.length > 2) throw new Error('list에는 경기장 ID를 하나만 줄 수 있습니다.')
  return args[1] ? listSections(args[1]) : listStadiums()
}

async function listStadiums(): Promise<QueryResult> {
  const data = await Promise.all(
    localStadium.list().map(async ({ id, name }) => {
      const { spec, seats } = await localStadium.load(id)
      const { note, research, obstacles } = spec
      return { id, name, seats: seats.length, obstacles: obstacles.length, note, research }
    }),
  )
  const lines = data.map(
    ({ id, name, seats, obstacles, note }) =>
      `${id}: ${name}, 모델 좌석 ${seats}석, 판정할 장애물 ${obstacles}개. ${note}`,
  )
  return { text: lines.join('\n'), data }
}

async function listSections(stadiumId: string): Promise<QueryResult> {
  const { seats } = await localStadium.load(stadiumId)
  const sections = new Map<string, number[]>()
  for (const { section, row } of seats) {
    const counts = sections.get(section) ?? []
    counts[row - 1] = (counts[row - 1] ?? 0) + 1
    sections.set(section, counts)
  }
  const data = [...sections].map(([section, seatsPerRow]) => ({
    section,
    rows: seatsPerRow.length,
    seatsPerRow,
  }))
  const lines = data.map(
    ({ section, rows, seatsPerRow }) =>
      `${section}: ${rows}열, 열당 ${Math.min(...seatsPerRow)}~${Math.max(...seatsPerRow)}석`,
  )
  return { text: lines.join('\n'), data }
}

async function inspect(seatIds: string[]): Promise<QueryResult> {
  const stadiums = localStadium.list().map(({ id }) => id)
  const data: Array<SeatReport & { address: string }> = []
  for (const seatId of seatIds) {
    const stadiumId = stadiums.find((id) => seatId.startsWith(`${id}-`))
    if (!stadiumId) throw new Error(`경기장을 알 수 없는 좌석 ID입니다: ${seatId}`)
    const { spec, seats } = await localStadium.load(stadiumId)
    const seat = seats.find(({ id }) => id === seatId)
    if (!seat) {
      throw new Error(
        `없는 좌석입니다: ${seatId}. list ${stadiumId}로 구역, 열, 좌석 수를 확인하세요.`,
      )
    }
    data.push({
      ...inspectSeat(spec, seat, createObstacleMeshes(spec.obstacles)),
      address: formatViewState({ stadiumId, seatId, conditions: DEFAULT_CONDITIONS }, stadiums),
    })
  }
  const text = data.map(({ address, ...report }) => formatReport(report, `앱 주소 뒤에 ${address}`))
  return { text: text.join('\n\n'), data }
}
