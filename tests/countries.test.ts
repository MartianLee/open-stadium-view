import { describe, expect, it } from 'vitest'
import { localStadium } from '../src/data/localStadium'
import { countryOf, groupByCountry } from '../src/domain/countries'

const venues = localStadium.list()

describe('venues by country', () => {
  it('puts the fictional venue first and then the countries in alphabetical order', () => {
    expect(groupByCountry(venues).map(({ country }) => country)).toEqual([
      'Fictional',
      'Argentina',
      'Australia',
      'Brazil',
      'Canada',
      'France',
      'Germany',
      'India',
      'Italy',
      'Japan',
      'Mexico',
      'New Zealand',
      'South Africa',
      'South Korea',
      'Spain',
      'United Kingdom',
      'United States',
    ])
  })

  it('every venue is in exactly one group, in list order', () => {
    const groups = groupByCountry(venues)
    const ids = groups.flatMap((group) => group.venues.map(({ id }) => id))
    expect([...ids].sort()).toEqual(venues.map(({ id }) => id).sort())
    const korea = groups.find(({ country }) => country === 'South Korea')!
    expect(korea.venues.map(({ id }) => id)).toEqual([
      'seoul-world-cup',
      'daegu-im-bank-park',
      'jamsil-baseball',
      'gocheok-sky-dome',
      'kspo-dome',
    ])
  })

  it('finds the country of a venue, and none for an unknown one', () => {
    expect(countryOf(venues, 'mcg')).toBe('Australia')
    expect(countryOf(venues, 'oval')).toBe('Fictional')
    expect(countryOf(venues, 'nowhere')).toBeNull()
  })

  it('only fictional venues have no country, and they have no research document', async () => {
    for (const { id, country } of venues) {
      const { spec } = await localStadium.load(id)
      expect(country === null, id).toBe(spec.research === null)
    }
  })
})
