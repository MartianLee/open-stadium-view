import { describe, expect, it } from 'vitest'
import { chaseCenter } from '../src/data/chaseCenter'
import { localStadium } from '../src/data/localStadium'
import { oval } from '../src/data/oval'
import { seoulWorldCup } from '../src/data/seoulWorldCup'
import { generateSeats } from '../src/domain/generateSeats'
import { announceReport, formatReport, LIMITS, VERDICT_LABEL } from '../src/domain/seatReport'
import type { StadiumSpec } from '../src/domain/types'
import { inspectSeat } from '../src/scene/inspectSeat'
import { createObstacleMeshes } from '../src/scene/obstacles'

function inspect(spec: StadiumSpec, id: string) {
  const seat = generateSeats(spec).find((candidate) => candidate.id === id)!
  return inspectSeat(spec, seat, createObstacleMeshes(spec.obstacles))
}

describe('inspectSeat', () => {
  it('가린 지점과 장애물을 알린다', () => {
    const report = inspect(oval, 'oval-A-1-6')
    expect(report).toMatchObject({
      stadium: { id: 'oval', model: 'fictional', research: null },
      seat: { id: 'oval-A-1-6', section: 'A', row: 1, number: 6 },
      verdict: 'blocked',
      checkedObstacles: 2,
    })
    expect(report.targets.map(({ id, obstacle }) => [id, obstacle])).toEqual([
      ['center', { id: 'R1', name: '난간 R1' }],
      ['goal-east', null],
      ['goal-west', null],
    ])
    // 눈 [0, 2.2, 54]에서 원점까지의 거리다.
    expect(report.targets[0].distance).toBeCloseTo(Math.hypot(2.2, 54))
  })

  it('가리는 것이 없으면 clear다', () => {
    expect(inspect(oval, 'oval-E-1-6').verdict).toBe('clear')
  })

  it('장애물이 없는 모델은 방해 없음으로 판정하지 않는다', () => {
    const report = inspect(seoulWorldCup, 'seoul-world-cup-2E4-27-1')
    expect(report).toMatchObject({
      stadium: { model: 'approximate', research: 'docs/venues/seoul-world-cup.md' },
      verdict: 'no-obstacles',
      checkedObstacles: 0,
    })
    expect(announceReport(report)).not.toContain(VERDICT_LABEL.clear)
    expect(formatReport(report)).not.toContain(VERDICT_LABEL.clear)
  })

  it('실제 경기장은 현재 모델에서 모든 좌석의 판정이 같다', async () => {
    // README의 판정 한계에 적은 사실이다. 장애물을 바꾸면 함께 고친다.
    for (const { id } of localStadium.list()) {
      if (id === 'oval') continue
      const { spec, seats } = await localStadium.load(id)
      const meshes = createObstacleMeshes(spec.obstacles)
      const verdicts = new Set(seats.map((seat) => inspectSeat(spec, seat, meshes).verdict))
      expect([...verdicts], id).toEqual([spec.obstacles.length ? 'clear' : 'no-obstacles'])
    }
  })

  it('농구는 림까지의 거리를 잰다', () => {
    const seat = generateSeats(chaseCenter)[0]
    const { targets } = inspect(chaseCenter, seat.id)
    const [x, y, z] = seat.position
    expect(targets[1].label).toBe('북쪽 골대')
    expect(targets[1].distance).toBeCloseTo(Math.hypot(x - 12.7253, y - 3.048, z), 3)
  })
})

describe('보고서 문장', () => {
  it('모든 경기장에서 판정과 한계를 함께 알린다', async () => {
    const documents = Object.keys(import.meta.glob('../docs/venues/*.md'))
    for (const { id } of localStadium.list()) {
      const { spec, seats } = await localStadium.load(id)
      const report = inspectSeat(spec, seats[0], createObstacleMeshes(spec.obstacles))
      const text = formatReport(report, 'https://example.test/?seat=1')
      for (const part of [spec.name, spec.note, seats[0].id, VERDICT_LABEL[report.verdict], LIMITS]) {
        expect(text, id).toContain(part)
      }
      expect(text).toContain('https://example.test/?seat=1')
      expect(announceReport(report), id).toContain('추정')
      if (id === 'oval') expect(spec.research).toBeNull()
      else {
        expect(documents, id).toContain(`../${spec.research}`)
        expect(text).toContain(spec.research)
      }
    }
  })

  it('가린 지점의 이름과 원인을 적는다', () => {
    const report = inspect(oval, 'oval-A-2-4')
    expect(announceReport(report)).toContain('동쪽 골대: 기둥 P1에 가림')
    expect(formatReport(report)).toContain('동쪽 골대: 기둥 P1에 가림')
  })
})
