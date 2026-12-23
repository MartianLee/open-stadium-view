import { formatReport, type SeatReport } from '../domain/seatReport'
import { formatViewState } from '../domain/viewState'
import { DEFAULT_CONDITIONS } from '../domain/environment'
import { inspectSeat } from '../scene/inspectSeat'
import { createObstacleMeshes } from '../scene/obstacles'
import { localStadium } from './localStadium'

const USAGE = `Usage
  node scripts/seat.mjs list                List venues
  node scripts/seat.mjs list <venue ID>     Rows and seats in each section
  node scripts/seat.mjs <seat ID> [...]     View verdict for each seat, in the order given
  --json                                    Print the result as JSON

Seat IDs look like venue-section-row-seat, for example oval-A-1-6`

/** Result of a command-line query. text is for people, data is for programs. */
export interface QueryResult {
  text: string
  data: unknown
}

/** Looks up the same seats, obstacles and verdicts as the app, without a browser. Throws on bad arguments. */
export async function runSeatQuery(args: string[]): Promise<QueryResult> {
  const option = args.find((arg) => arg.startsWith('-'))
  if (option) throw new Error(`Unknown option: ${option}`)
  if (!args.length) return { text: USAGE, data: { usage: USAGE } }
  if (args[0] !== 'list') return inspect(args)
  if (args.length > 2) throw new Error('list takes only one venue ID.')
  return args[1] ? listSections(args[1]) : listStadiums()
}

async function listStadiums(): Promise<QueryResult> {
  const data = await Promise.all(
    localStadium.list().map(async ({ id, name, country }) => {
      const { spec, seats } = await localStadium.load(id)
      const { note, research, obstacles } = spec
      return { id, name, country, seats: seats.length, obstacles: obstacles.length, note, research }
    }),
  )
  const lines = data.map(
    ({ id, name, country, seats, obstacles, note }) =>
      `${id}: ${name}, ${country ?? 'fictional'}, ${seats} modeled seats, ${obstacles} obstacles to check. ${note}`,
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
      `${section}: ${rows} rows, ${Math.min(...seatsPerRow)}-${Math.max(...seatsPerRow)} seats per row`,
  )
  return { text: lines.join('\n'), data }
}

async function openVenue(stadiumId: string) {
  const { spec, seats } = await localStadium.load(stadiumId)
  return {
    spec,
    seats: new Map(seats.map((seat) => [seat.id, seat])),
    obstacles: createObstacleMeshes(spec.obstacles),
  }
}

async function inspect(seatIds: string[]): Promise<QueryResult> {
  const stadiums = localStadium.list().map(({ id }) => id)
  const data: Array<SeatReport & { address: string }> = []
  // Generating the seats is slow, so load each venue only once.
  const venues = new Map<string, Awaited<ReturnType<typeof openVenue>>>()
  for (const seatId of seatIds) {
    const stadiumId = stadiums.find((id) => seatId.startsWith(`${id}-`))
    if (!stadiumId) throw new Error(`No venue matches this seat ID: ${seatId}`)
    const venue = venues.get(stadiumId) ?? (await openVenue(stadiumId))
    venues.set(stadiumId, venue)
    const { spec, seats, obstacles } = venue
    const seat = seats.get(seatId)
    if (!seat) {
      throw new Error(
        `No such seat: ${seatId}. Run list ${stadiumId} to see its sections, rows and seat counts.`,
      )
    }
    data.push({
      ...inspectSeat(spec, seat, obstacles),
      address: formatViewState(
        { stadiumId, seatId, conditions: DEFAULT_CONDITIONS, occupancy: 'empty' },
        stadiums,
      ),
    })
  }
  const text = data.map(({ address, ...report }) =>
    formatReport(report, `append ${address} to the app URL`),
  )
  return { text: text.join('\n\n'), data }
}
