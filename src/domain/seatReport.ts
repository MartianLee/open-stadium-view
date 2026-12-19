import type { TargetId } from './targets'

/** 장애물이 없는 모델은 가리는 것이 없다고 말할 근거가 없어 clear와 나눈다. */
export type Verdict = 'blocked' | 'clear' | 'no-obstacles'

export interface SeatReport {
  stadium: {
    id: string
    name: string
    model: 'fictional' | 'approximate'
    research: string | null // 값의 출처와 확인·계산·추정 구분을 적은 문서
  }
  seat: { id: string; section: string; row: number; number: number }
  verdict: Verdict
  checkedObstacles: number
  targets: Array<{
    id: TargetId
    label: string
    distance: number // 눈에서 지점까지의 직선거리(m)
    obstacle: { id: string; name: string } | null
  }>
  limits: string
}

export const VERDICT_LABEL: Record<Verdict, string> = {
  blocked: '일부 시야 방해',
  clear: '방해 없음',
  'no-obstacles': '판정할 장애물 없음',
}

export const LIMITS =
  '중앙과 양 골대, 세 지점만 검사한 추정입니다. 앞사람, 선수 모형, 모델에 없는 시설물, 조명과 날씨는 반영하지 않습니다.'

export const seatName = ({ section, row, number }: SeatReport['seat']) =>
  `${section}구역 ${row}열 ${number}번`

/** 판정의 근거를 문장 목록으로 만든다. */
export function explainVerdict({ verdict, checkedObstacles, targets }: SeatReport): string[] {
  if (verdict === 'no-obstacles') {
    return ['모델에 장애물이 없어 가리는 것이 있는지 알 수 없습니다.']
  }
  if (verdict === 'clear') {
    return [`모델에 넣은 장애물 ${checkedObstacles}개가 세 지점을 가리지 않습니다.`]
  }
  return targets.flatMap(({ label, obstacle }) =>
    obstacle ? [`${label}: ${obstacle.name}에 가림`] : [],
  )
}

/** 화면 낭독기에 알리는 한 줄이다. 이 줄만 읽어도 추정임을 알 수 있게 한다. */
export function announceReport(report: SeatReport): string {
  const reasons = explainVerdict(report).join(', ').replace(/\.$/, '')
  const verdict = VERDICT_LABEL[report.verdict]
  return `${seatName(report.seat)}, ${verdict}. ${reasons}. 단순 모델의 추정입니다.`
}

/** 다른 사람이나 AI에게 그대로 건넬 수 있도록 근거와 한계를 함께 적는다. */
export function formatReport(report: SeatReport, link?: string): string {
  const { stadium, seat, verdict, targets, limits } = report
  return [
    `${stadium.name} ${seatName(seat)} (${seat.id})`,
    `판정: ${VERDICT_LABEL[verdict]}`,
    ...explainVerdict(report).map((reason) => `- ${reason}`),
    `거리: ${targets.map(({ label, distance }) => `${label} ${distance.toFixed(1)}m`).join(', ')}`,
    `한계: ${limits}`,
    stadium.research
      ? `모델: 공개 자료와 추정치로 만든 단순 모델이며 실제 좌석의 시야를 보장하지 않습니다. 근거는 저장소의 ${stadium.research}에 있습니다.`
      : '모델: 지어낸 치수로 만든 가상의 경기장입니다.',
    ...(link ? [`화면: ${link}`] : []),
  ].join('\n')
}
