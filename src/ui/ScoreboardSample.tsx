import type { Framing, ScreenView } from '../domain/scoreboard'

const SIDE_LABEL = { side: '측면', end: '끝면' }
const FRAMING_LABEL: Record<Framing, { name: string; part: string; share: string }> = {
  full: { name: '전신', part: '키', share: '전신이 화면 높이의 80%' },
  closeUp: { name: '근접', part: '상반신', share: '상반신이 화면 높이의 90%' },
}
const FRAMINGS = Object.keys(FRAMING_LABEL) as Framing[]

interface ScoreboardSampleProps {
  screen: ScreenView
  framing: Framing
  looking: boolean
  onFramingChange: (framing: Framing) => void
  onLook: () => void
}

/** 전광판 속 선수가 이 좌석에서 얼마나 크게 보이는지 코트 위 선수와 비교한다. */
export function ScoreboardSample({
  screen,
  framing,
  looking,
  onFramingChange,
  onLook,
}: ScoreboardSampleProps) {
  const { part, share } = FRAMING_LABEL[framing]
  const { height, angle, courtAngle } = screen.sizes[framing]

  return (
    <div className="scoreboard-sample" role="group" aria-label="전광판 속 선수">
      <button type="button" aria-pressed={looking} onClick={onLook}>
        전광판 보기
      </button>
      <div className="looks framings" role="group" aria-label="화면 구도">
        {FRAMINGS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={framing === id}
            onClick={() => onFramingChange(id)}
          >
            {FRAMING_LABEL[id].name}
          </button>
        ))}
      </div>
      <dl>
        <dt>{SIDE_LABEL[screen.side]} 화면 속 {part}</dt>
        <dd>{height.toFixed(1)}m</dd>
        <dt>보이는 각도</dt>
        <dd>{angle.toFixed(1)}°</dd>
        <dt>코트 중앙 선수의 {part}</dt>
        <dd>{courtAngle.toFixed(1)}°</dd>
      </dl>
      <p>
        코트 중앙 선수의 <strong>{(angle / courtAngle).toFixed(1)}배</strong>로 보입니다.
      </p>
      <p className="hint">
        {share}를 채운다고 가정했습니다. 경기 전체를 넓게 잡은 화면에서는 선수가 더 작습니다.
        전광판의 높이와 깊이도 추정입니다. 실제 전광판에 있는 바닥석용 안쪽 화면은 모델에 없어 바깥
        화면만 비교합니다.
      </p>
    </div>
  )
}
