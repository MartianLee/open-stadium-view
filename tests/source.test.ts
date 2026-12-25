import { describe, expect, it } from 'vitest'
import { localStadium } from '../src/data/localStadium'

const INDOOR = ['chase-center', 'kspo-dome', 'gocheok-sky-dome', 'bell-centre', 'ryogoku-kokugikan', 'madison-square-garden', 'lanxess-arena', 'tokyo-dome', 'crypto-com-arena', 'scotiabank-arena']

describe('localStadium', () => {
  it('loading oval returns the seed and 1408 seats', async () => {
    const { spec, seats } = await localStadium.load('oval')
    expect(spec.id).toBe('oval')
    expect(seats).toHaveLength(1408)
  })

  it.each(['unknown', 'toString'])('rejects the unregistered ID %s', async (id) => {
    await expect(localStadium.load(id)).rejects.toThrow(id)
  })

  it('every venue in the list can be loaded', async () => {
    const entries = localStadium.list()
    expect(entries[0]).toEqual({ id: 'oval', name: 'Fictional Oval Stadium', country: null })
    for (const { id } of entries) {
      const { spec, seats } = await localStadium.load(id)
      expect(spec.id).toBe(id)
      expect(seats.length).toBeGreaterThan(0)
    }
  })

  it('every venue has usable lighting values', async () => {
    for (const { id } of localStadium.list()) {
      const { spec } = await localStadium.load(id)
      const { horizontalLux, fixtureCount, lights, note, indoor } = spec.lighting
      expect(horizontalLux, id).toBeGreaterThan(0)
      expect(fixtureCount === null || fixtureCount > 0, id).toBe(true)
      expect(lights.length, id).toBeGreaterThanOrEqual(1)
      expect(lights.length, id).toBeLessThanOrEqual(4)
      for (const { position, weight } of lights) {
        expect(position[1], id).toBeGreaterThan(0)
        expect(weight, id).toBeGreaterThan(0)
      }
      expect(note, id).not.toBe('')
      expect(indoor !== null, id).toBe(INDOOR.includes(id))
      if (indoor) {
        // The seating zone is darker than the court, and every light hangs from the ceiling grid.
        expect(indoor.seatingLux).toBeGreaterThan(0)
        expect(indoor.seatingLux).toBeLessThan(horizontalLux)
        for (const { position } of lights) {
          expect(position[1]).toBe(indoor.grid.height)
          expect(Math.abs(position[0])).toBeLessThan(indoor.grid.length / 2)
          expect(Math.abs(position[2])).toBeLessThan(indoor.grid.width / 2)
        }
      }
      // The goal names and north must agree for the evening sun to be in the west.
      // Jamsil's goal names are not directions. Its center field faces south-southwest, read from a satellite image.
      // Anfield's pitch points 40° east of north, read from OpenStreetMap.
      // Principality Stadium's pitch points 26° west of north, also from OpenStreetMap.
      // The others were read from OpenStreetMap too. Each venue's own test gives the direction in words.
      const measured: Record<string, number> = {
        'jamsil-baseball': 0.806,
        anfield: 0.36,
        'principality-stadium': 0.178,
        maracana: 0.336,
        bernabeu: 0.261,
        'estadio-azteca': 0.267,
        'fnb-stadium': 0.247,
        'stade-de-france': 0.219,
        'dodger-stadium': 0.322,
        'centre-court': 0.175,
        'eden-gardens': 0.25,
        'fenway-park': 0.375,
        koshien: 0.753,
        lords: 0.397,
        twickenham: 0.154,
        'court-philippe-chatrier': 0.309,
        'rod-laver-arena': 0.273,
        'rose-bowl': 0.23,
        'san-siro': 0.309,
        'signal-iduna-park': 0.228,
        'wrigley-field': 0.364,
        'eden-park': 0.54,
        'sydney-cricket-ground': 0.204,
        'indian-wells': 0.25,
        'arrowhead-stadium': 0.131,
        'old-trafford': 0.446,
        'la-bombonera': 0.176,
      }
      const expected = measured[id] ?? (spec.goalLabels.plusX.startsWith('North') ? 0.25 : 0.5)
      expect(spec.northTurn, id).toBe(expected)
    }
  })
})
