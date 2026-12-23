import { OCCUPANCIES, type OccupancyId } from './crowd'
import type { TargetId } from './targets'

/** What the people in the seats hide. Kept apart from SeatReport, whose verdict never counts people. */
export interface CrowdReport {
  seatId: string
  occupancy: OccupancyId
  // What the venue hides anyway is not the fault of the people.
  targets: Array<{ id: TargetId; label: string; hiddenBy: 'people' | 'venue' | null }>
  fieldHidden: number // Share of the field area that only people hide, from 0 to 1
}

export const CROWD_CAVEAT = 'An example with made-up people of average size, not a prediction.'

export function describeCrowd({ occupancy, targets, fieldHidden }: CrowdReport): string[] {
  const taken =
    occupancy === 'full'
      ? 'every seat'
      : `${OCCUPANCIES.find(({ id }) => id === occupancy)?.label} of seats`
  const list = (hiddenBy: CrowdReport['targets'][number]['hiddenBy'], result: string) => {
    const labels = targets.filter((target) => target.hiddenBy === hiddenBy).map(({ label }) => label)
    return labels.length ? [`${joinNames(labels)} ${result}`] : []
  }
  const results = [
    ...list('people', 'hidden by a person in front'),
    ...list('venue', 'behind part of the venue even without people'),
    ...list(null, 'clear of people'),
  ]
  return [
    `With ${taken} taken: ${results.join('; ')}.`,
    `People hide ${formatShare(fieldHidden)} of the field.`,
  ]
}

const joinNames = (names: string[]) =>
  names.length < 2 ? names.join() : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`

/** The share comes from sample points, so it never claims all or nothing. */
function formatShare(share: number) {
  if (share < 0.01) return 'less than 1%'
  if (share > 0.99) return 'more than 99%'
  return `about ${Math.round(share * 100)}%`
}
