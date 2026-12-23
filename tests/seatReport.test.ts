import { describe, expect, it } from 'vitest'
import { bellCentre } from '../src/data/bellCentre'
import { chaseCenter } from '../src/data/chaseCenter'
import { localStadium } from '../src/data/localStadium'
import { oval } from '../src/data/oval'
import { seoulWorldCup } from '../src/data/seoulWorldCup'
import { generateSeats } from '../src/domain/generateSeats'
import { CROWD_CAVEAT, type CrowdReport, describeCrowd } from '../src/domain/crowdReport'
import {
  announceReport,
  describeField,
  describeTargets,
  explainVerdict,
  formatReport,
  LIMITS,
  summarizeVerdict,
  VERDICT_LABEL,
  verdictTitle,
} from '../src/domain/seatReport'
import { getTargets } from '../src/domain/targets'
import type { StadiumSpec } from '../src/domain/types'
import { inspectSeat } from '../src/scene/inspectSeat'
import { createObstacleMeshes } from '../src/scene/obstacles'
import { createStadium } from '../src/scene/createStadium'
import { checkVisibility } from '../src/scene/visibility'

function inspect(spec: StadiumSpec, id: string) {
  const seats = generateSeats(spec)
  const seat = seats.find((candidate) => candidate.id === id)!
  return inspectSeat(spec, seat, createStadium(spec, seats))
}

describe('inspectSeat', () => {
  it('reports the blocked point and the obstacle', () => {
    const report = inspect(oval, 'oval-A-1-6')
    expect(report).toMatchObject({
      stadium: { id: 'oval', model: 'fictional', research: null },
      seat: { id: 'oval-A-1-6', section: 'A', row: 1, number: 6 },
      verdict: 'blocked',
      checkedObstacles: 2,
    })
    expect(report.targets.map(({ id, obstacle }) => [id, obstacle])).toEqual([
      ['center', { id: 'R1', name: 'rail R1' }],
      ['goal-east', null],
      ['goal-west', null],
    ])
    // Distance from the eye at [0, 2.2, 54] to the origin.
    expect(report.targets[0].distance).toBeCloseTo(Math.hypot(2.2, 54))
  })

  it('is clear when nothing blocks the view', () => {
    expect(inspect(oval, 'oval-E-1-6').verdict).toBe('clear')
  })

  it('does not call a model without obstacles unobstructed', () => {
    const report = inspect(seoulWorldCup, 'seoul-world-cup-2E4-27-1')
    expect(report).toMatchObject({
      stadium: { model: 'approximate', research: 'docs/venues/seoul-world-cup.md' },
      verdict: 'no-obstacles',
      checkedObstacles: 0,
    })
    expect(announceReport(report)).not.toContain(VERDICT_LABEL.clear)
    expect(formatReport(report)).not.toContain(VERDICT_LABEL.clear)
  })

  it('every seat in a real venue currently gets the same verdict', async () => {
    // README states this under its verdict limits. Update both if the obstacles change.
    for (const { id } of localStadium.list()) {
      if (id === 'oval') continue
      const { spec, seats } = await localStadium.load(id)
      const meshes = createObstacleMeshes(spec.obstacles)
      const targets = getTargets(spec)
      // The verdict without the share of the field, which would take too long for every seat.
      const blocked = seats.filter((seat) =>
        checkVisibility(seat.position, targets, meshes).some(({ obstacleId }) => obstacleId !== null),
      )
      expect(blocked, id).toEqual([])
      expect(inspectSeat(spec, seats[0], createStadium(spec, seats)).verdict, id).toBe(
        spec.obstacles.length ? 'clear' : 'no-obstacles',
      )
    }
  })

  it('measures the distance to the rim in basketball', () => {
    const seat = generateSeats(chaseCenter)[0]
    const { targets } = inspect(chaseCenter, seat.id)
    const [x, y, z] = seat.position
    expect(targets[1].label).toBe('North goal')
    expect(targets[1].distance).toBeCloseTo(Math.hypot(x - 12.7253, y - 3.048, z), 3)
  })
})

describe('share of the field that the venue hides', () => {
  it('differs between seats behind the boards of an ice rink', () => {
    const low = inspect(bellCentre, 'bell-centre-Red1-1-2')
    const high = inspect(bellCentre, 'bell-centre-Red1-15-2')
    expect(low.fieldHidden).toBeGreaterThan(high.fieldHidden)
    expect(high.fieldHidden).toBeGreaterThan(0)
    expect(low.verdict).toBe(high.verdict)
  })

  it('counts stands, obstacles and barriers, each on its own', () => {
    const seats = generateSeats(oval)
    const seat = seats.find(({ id }) => id === 'oval-A-1-6')!
    const { obstacleMeshes, standMeshes } = createStadium(oval, seats)
    const none = { obstacleMeshes: [], standMeshes: [], barrierMeshes: [] }
    const share = (part: Partial<typeof none | ReturnType<typeof createStadium>>) =>
      inspectSeat(oval, seat, { ...none, ...part }).fieldHidden
    expect(share({})).toBe(0)
    expect(share({ obstacleMeshes })).toBeGreaterThan(0)
    expect(share({ barrierMeshes: obstacleMeshes })).toBe(share({ obstacleMeshes }))
    expect(share({ standMeshes })).toBe(0)
  })

  it('is given in the card, the copied text and the status message, apart from the verdict', () => {
    const report = { ...inspect(seoulWorldCup, 'seoul-world-cup-2E4-27-1'), fieldHidden: 0.052 }
    const sentence = 'Stands and other parts of the model hide about 5% of the field.'
    expect(describeField(report)).toBe(sentence)
    expect(summarizeVerdict(report)).toContain(sentence)
    expect(formatReport(report)).toContain(sentence)
    expect(announceReport(report)).toContain(sentence)
    expect(explainVerdict(report)).not.toContain(sentence)
  })

  it('never says that nothing is hidden', () => {
    const report = inspect(seoulWorldCup, 'seoul-world-cup-2E4-27-1')
    expect(report.fieldHidden).toBe(0)
    expect(describeField(report)).toContain('less than 1%')
  })
})

describe('report text', () => {
  it('gives the verdict together with its limits in every venue', async () => {
    const documents = Object.keys(import.meta.glob('../docs/venues/*.md'))
    for (const { id } of localStadium.list()) {
      const { spec, seats } = await localStadium.load(id)
      const report = inspectSeat(spec, seats[0], createStadium(spec, seats))
      const text = formatReport(report, 'https://example.test/?seat=1')
      for (const part of [spec.name, spec.note, seats[0].id, VERDICT_LABEL[report.verdict], LIMITS]) {
        expect(text, id).toContain(part)
      }
      expect(text).toContain('https://example.test/?seat=1')
      expect(announceReport(report), id).toContain(LIMITS)
      if (id === 'oval') expect(spec.research).toBeNull()
      else {
        expect(documents, id).toContain(`../${spec.research}`)
        expect(text).toContain(`Sources: https://github.com/MartianLee/open-stadium-view/blob/main/${spec.research}`)
      }
    }
  })

  it('names the blocked point and what blocks it', () => {
    const report = inspect(oval, 'oval-A-2-4')
    expect(announceReport(report)).toContain('East goal: blocked by pillar P1')
    expect(formatReport(report)).toContain('East goal: blocked by pillar P1')
  })
})

describe('crowd text', () => {
  const crowd = (
    occupancy: CrowdReport['occupancy'],
    hiddenBy: Array<'people' | 'venue' | null>,
    fieldHidden: number,
  ): CrowdReport => ({
    seatId: 'oval-A-1-6',
    occupancy,
    fieldHidden,
    targets: getTargets(oval).map(({ id, label }, index) => ({ id, label, hiddenBy: hiddenBy[index] })),
  })

  it('names the points hidden by people apart from the clear ones', () => {
    expect(describeCrowd(crowd('80', [null, 'people', null], 0.123))).toEqual([
      'With 80% of seats taken: East goal hidden by a person in front; Center and West goal clear of people.',
      'People hide about 12% of the field.',
    ])
    expect(describeCrowd(crowd('full', ['people', 'people', 'people'], 0.995))).toEqual([
      'With every seat taken: Center, East goal and West goal hidden by a person in front.',
      'People hide more than 99% of the field.',
    ])
    expect(describeCrowd(crowd('30', [null, null, null], 0))).toEqual([
      'With 30% of seats taken: Center, East goal and West goal clear of people.',
      'People hide less than 1% of the field.',
    ])
  })

  it('does not blame people for a point that the venue itself hides', () => {
    expect(describeCrowd(crowd('full', ['people', 'venue', null], 0.123))[0]).toBe(
      'With every seat taken: Center hidden by a person in front; East goal behind part of the venue even without people; West goal clear of people.',
    )
  })

  it('is added to the copied text with its caveat and leaves the rest as it was', () => {
    const report = inspect(oval, 'oval-A-1-6')
    const link = 'https://example.test/'
    const without = formatReport(report, link).split('\n')
    const lines = formatReport(report, link, crowd('80', ['people', null, null], 0.2)).split('\n')
    const added = lines.filter((line) => !without.includes(line))
    expect(lines.filter((line) => without.includes(line))).toEqual(without)
    expect(added).toHaveLength(1)
    expect(added[0]).toContain('Center hidden by a person in front')
    expect(added[0]).toContain(CROWD_CAVEAT)
  })

  it('the limits say that the verdict does not consider people', () => {
    expect(LIMITS).toContain('The verdict does not consider people in front')
  })

  it('the limits say that the verdict does not consider the stands, fences and boards of the model', () => {
    expect(LIMITS).toContain('stands, fences and boards')
  })
})

describe('verdict card', () => {
  const blocked = inspect(oval, 'oval-A-1-6')
  const clear = inspect(oval, 'oval-E-1-6')
  const unknown = inspect(seoulWorldCup, 'seoul-world-cup-2E4-27-1')

  it('says it is an estimate in every title', () => {
    expect([blocked, clear, unknown].map(verdictTitle)).toEqual([
      'Estimate · Partly obstructed',
      'Estimate · No obstruction',
      'Estimate · No obstacles to check',
    ])
  })

  it('keeps the three meanings apart in the summary', () => {
    expect(summarizeVerdict(blocked)[0]).toBe('Center: blocked by rail R1')
    expect(summarizeVerdict(clear)[0]).toBe('No modeled obstacle blocks the three checked points.')
    expect(summarizeVerdict(unknown)[0]).toBe(
      'The model has no obstacles, so it cannot tell whether anything blocks the view.',
    )
  })

  it('warns that the real view may differ in real venues only', () => {
    const warning = 'Simplified model. The real view may differ.'
    expect(summarizeVerdict(unknown)).toContain(warning)
    expect(summarizeVerdict(inspect(chaseCenter, generateSeats(chaseCenter)[0].id))).toContain(warning)
    expect(summarizeVerdict(clear)).not.toContain(warning)
  })

  it('gives the distance and result of each point, but no result when nothing was checked', () => {
    expect(describeTargets(blocked).map(({ label, result }) => [label, result])).toEqual([
      ['Center', '54.0 m, blocked by rail R1'],
      ['East goal', '75.3 m, not blocked'],
      ['West goal', '75.3 m, not blocked'],
    ])
    for (const { result } of describeTargets(unknown)) expect(result).toMatch(/^[\d.]+ m$/)
  })
})
