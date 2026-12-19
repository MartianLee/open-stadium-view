import { describe, expect, it } from 'vitest'
import { createClickTracker } from '../src/scene/clickTracker'

const at = (clientX: number, clientY = 0, extra = {}) => ({
  pointerId: 1,
  isPrimary: true,
  button: 0,
  clientX,
  clientY,
  ...extra,
})

describe('createClickTracker', () => {
  it('제자리에서 눌렀다 떼면 클릭이고 5px까지는 흔들려도 된다', () => {
    const tracker = createClickTracker()
    tracker.down(at(10))
    tracker.move(at(14))
    expect(tracker.up(at(13))).toBe(true)
  })

  it('멀리 갔다가 제자리로 돌아온 드래그는 클릭이 아니다', () => {
    const tracker = createClickTracker()
    tracker.down(at(10))
    tracker.move(at(80))
    expect(tracker.up(at(10))).toBe(false)
  })

  it('이동 이벤트 없이 먼 곳에서 떼도 클릭이 아니다', () => {
    const tracker = createClickTracker()
    tracker.down(at(10))
    expect(tracker.up(at(80))).toBe(false)
  })

  it('두 번째 손가락, 취소, 보조 버튼은 클릭이 아니다', () => {
    const tracker = createClickTracker()
    tracker.down(at(10))
    tracker.down(at(50, 0, { pointerId: 2, isPrimary: false }))
    expect(tracker.up(at(10))).toBe(false)
    tracker.down(at(10))
    tracker.cancel()
    expect(tracker.up(at(10))).toBe(false)
    tracker.down(at(10, 0, { button: 2 }))
    expect(tracker.up(at(10, 0, { button: 2 }))).toBe(false)
  })
})
