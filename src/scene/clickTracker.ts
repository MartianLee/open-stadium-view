// A pointer that moves farther than this is dragging, not clicking.
const DRAG_THRESHOLD_PX = 5

type Pointer = Pick<
  PointerEvent,
  'pointerId' | 'isPrimary' | 'button' | 'clientX' | 'clientY'
>

/** Tells clicks from drags in a stream of pointer events. */
export function createClickTracker() {
  let press: { id: number; x: number; y: number; dragged: boolean } | null = null

  const track = (pointer: Pointer) => {
    if (press?.id !== pointer.pointerId) return
    const moved = Math.hypot(pointer.clientX - press.x, pointer.clientY - press.y)
    if (moved > DRAG_THRESHOLD_PX) press.dragged = true
  }

  return {
    down(pointer: Pointer) {
      // A second finger means a pinch, so it is no longer a click candidate.
      press =
        pointer.isPrimary && pointer.button === 0
          ? { id: pointer.pointerId, x: pointer.clientX, y: pointer.clientY, dragged: false }
          : null
    },
    move: track,
    /** Returns true for a click. */
    up(pointer: Pointer): boolean {
      // Move events may have been missed, so check the release position too.
      track(pointer)
      const isClick = press?.id === pointer.pointerId && !press.dragged
      press = null
      return isClick
    },
    cancel() {
      press = null
    },
  }
}
