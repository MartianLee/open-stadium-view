import { CROWD_CAVEAT, type CrowdReport, describeCrowd } from './crowdReport'
import { formatShare } from './formatShare'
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
  fieldHidden: number // Share of the field area that the model itself hides, from 0 to 1. Not part of the verdict
  limits: string
}

export const VERDICT_LABEL: Record<Verdict, string> = {
  blocked: 'Partly obstructed',
  clear: 'No obstruction',
  'no-obstacles': 'No obstacles to check',
}

export const LIMITS =
  'An estimate that checks only three points: the center and two key points of the sport, such as the goals. The verdict does not consider people in front, player figures, stands, fences and boards of the model, structures missing from the model, lighting or weather. The hidden share of the field counts everything in the model except people.'

export const seatName = ({ section, row, number }: Omit<SeatReport['seat'], 'id'>) =>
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

/** What the model itself hides, stands included. Kept out of the reasons, because the verdict does not count it. */
export const describeField = ({ fieldHidden }: SeatReport) =>
  `Stands and other parts of the model hide ${formatShare(fieldHidden)} of the field.`

/** Title of the verdict card. Always says it is an estimate, in case nothing else is read. */
export const verdictTitle = ({ verdict }: SeatReport) => `Estimate · ${VERDICT_LABEL[verdict]}`

/** Short reasons for the verdict card. The full limits and distances are in its details. */
export function summarizeVerdict(report: SeatReport): string[] {
  return [
    ...(report.verdict === 'clear'
      ? ['No modeled obstacle blocks the three checked points.']
      : explainVerdict(report)),
    describeField(report),
    ...(report.stadium.model === 'approximate'
      ? ['Simplified model. The real view may differ.']
      : []),
  ]
}

/** Distance to each point and whether it is blocked. Gives no result when there was nothing to check. */
export function describeTargets({ verdict, targets }: SeatReport) {
  return targets.map(({ id, label, distance, obstacle }) => {
    const result = obstacle ? `, blocked by ${obstacle.name}` : ', not blocked'
    return {
      id,
      label,
      result: `${distance.toFixed(1)} m${verdict === 'no-obstacles' ? '' : result}`,
    }
  })
}

/** For screen readers. The verdict comes first and the limits last, so it can be interrupted. */
export function announceReport(report: SeatReport): string {
  const reasons = explainVerdict(report).join(', ').replace(/\.$/, '')
  const verdict = VERDICT_LABEL[report.verdict]
  return `${seatName(report.seat)}: ${verdict}. ${reasons}. ${describeField(report)} ${report.limits}`
}

/** Includes the basis and limits so it can be handed to another person or an AI as is. */
export function formatReport(
  report: SeatReport,
  link?: string,
  crowd?: CrowdReport | null, // null or left out when the seats are empty
): string {
  const { stadium, seat, verdict, targets, limits } = report
  return [
    `${stadium.name}, ${seatName(seat)} (${seat.id})`,
    `Verdict: ${VERDICT_LABEL[verdict]}`,
    ...explainVerdict(report).map((reason) => `- ${reason}`),
    `Field: ${describeField(report)}`,
    `Distance: ${targets.map(({ label, distance }) => `${label} ${distance.toFixed(1)} m`).join(', ')}`,
    `Limits: ${limits}`,
    ...(crowd ? [`People in seats: ${describeCrowd(crowd).join(' ')} ${CROWD_CAVEAT}`] : []),
    `Model: ${stadium.note}`,
    ...(stadium.research ? [`Sources: ${documentUrl(stadium.research)}`] : []),
    ...(link ? [`View: ${link}`] : []),
  ].join('\n')
}
