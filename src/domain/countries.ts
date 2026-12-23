import type { StadiumEntry } from './types'

/** Shown in place of a country for venues that do not exist. */
const FICTIONAL = 'Fictional'

const label = ({ country }: StadiumEntry) => country ?? FICTIONAL

/** Venues grouped by country. Fictional venues come first, then countries in alphabetical order. */
export function groupByCountry(entries: StadiumEntry[]) {
  const names = [...new Set(entries.map(label))].sort(
    (a, b) => Number(b === FICTIONAL) - Number(a === FICTIONAL) || a.localeCompare(b, 'en'),
  )
  return names.map((country) => ({
    country,
    venues: entries.filter((entry) => label(entry) === country),
  }))
}

/** Country group that a venue belongs to. null for an unknown venue. */
export function countryOf(entries: StadiumEntry[], stadiumId: string) {
  const entry = entries.find(({ id }) => id === stadiumId)
  return entry ? label(entry) : null
}
