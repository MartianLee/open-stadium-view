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
  it('pressing and releasing in place is a click, allowing up to 5 px of wobble', () => {
    const tracker = createClickTracker()
    tracker.down(at(10))
    tracker.move(at(14))
    expect(tracker.up(at(13))).toBe(true)
  })

  it('a drag that goes far and comes back is not a click', () => {
    const tracker = createClickTracker()
    tracker.down(at(10))
    tracker.move(at(80))
    expect(tracker.up(at(10))).toBe(false)
  })

  it('releasing far away is not a click even without move events', () => {
    const tracker = createClickTracker()
    tracker.down(at(10))
    expect(tracker.up(at(80))).toBe(false)
  })

  it('a second finger, a cancel and a secondary button are not clicks', () => {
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
