import { documentUrl } from './repository'
import type { TargetId } from './targets'

/** A model without obstacles gives no grounds to say nothing blocks the view, so keep it apart from clear. */
export type Verdict = 'blocked' | 'clear' | 'no-obstacles'

export interface SeatReport {
  stadium: {
    id: string
    name: string
    model: 'fictional' | 'approximate'
    note: string // Basis and limits of the model
    research: string | null // Document with sources and the confirmed, calculated or estimated status of each value
  }
  seat: { id: string; section: string; row: number; number: number }
  verdict: Verdict
  checkedObstacles: number
  targets: Array<{
    id: TargetId
    label: string
    distance: number // Straight-line distance from the eye to the point (m)
    obstacle: { id: string; name: string } | null
  }>
  limits: string
}

export const VERDICT_LABEL: Record<Verdict, string> = {
  blocked: 'Partly obstructed',
  clear: 'No obstruction',
  'no-obstacles': 'No obstacles to check',
}

export const LIMITS =
  'An estimate that checks only three points: the center and one target at each end of the field. People in front, player figures, structures missing from the model, lighting and weather are not considered.'

export const seatName = ({ section, row, number }: SeatReport['seat']) =>
  `Section ${section}, Row ${row}, Seat ${number}`

/** Explains the verdict as a list of sentences. */
export function explainVerdict({ verdict, checkedObstacles, targets }: SeatReport): string[] {
  if (verdict === 'no-obstacles') {
    return ['The model has no obstacles, so it cannot tell whether anything blocks the view.']
  }
  if (verdict === 'clear') {
    return [`Modeled obstacles checked: ${checkedObstacles}. None blocks any of the three points.`]
  }
  return targets.flatMap(({ label, obstacle }) =>
    obstacle ? [`${label}: blocked by ${obstacle.name}`] : [],
  )
}

/** One line for screen readers. It must be clear from this line alone that the result is an estimate. */
export function announceReport(report: SeatReport): string {
  const reasons = explainVerdict(report).join(', ').replace(/\.$/, '')
  const verdict = VERDICT_LABEL[report.verdict]
  return `${seatName(report.seat)}: ${verdict}. ${reasons}. Estimate from a simplified model.`
}

/** Includes the basis and limits so it can be handed to another person or an AI as is. */
export function formatReport(report: SeatReport, link?: string): string {
  const { stadium, seat, verdict, targets, limits } = report
  return [
    `${stadium.name}, ${seatName(seat)} (${seat.id})`,
    `Verdict: ${VERDICT_LABEL[verdict]}`,
    ...explainVerdict(report).map((reason) => `- ${reason}`),
    `Distance: ${targets.map(({ label, distance }) => `${label} ${distance.toFixed(1)} m`).join(', ')}`,
    `Limits: ${limits}`,
    `Model: ${stadium.note}`,
    ...(stadium.research ? [`Sources: ${documentUrl(stadium.research)}`] : []),
    ...(link ? [`View: ${link}`] : []),
  ].join('\n')
}
