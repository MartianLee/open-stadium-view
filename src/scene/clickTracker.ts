// 이보다 많이 움직인 포인터는 클릭이 아니라 드래그로 본다.
const DRAG_THRESHOLD_PX = 5

type Pointer = Pick<
  PointerEvent,
  'pointerId' | 'isPrimary' | 'button' | 'clientX' | 'clientY'
>

/** 포인터 이벤트 흐름에서 클릭과 드래그를 구분한다. */
export function createClickTracker() {
  let press: { id: number; x: number; y: number; dragged: boolean } | null = null

  const track = (pointer: Pointer) => {
    if (press?.id !== pointer.pointerId) return
    const moved = Math.hypot(pointer.clientX - press.x, pointer.clientY - press.y)
    if (moved > DRAG_THRESHOLD_PX) press.dragged = true
  }

  return {
    down(pointer: Pointer) {
      // 두 번째 손가락이 닿으면 확대 동작이므로 클릭 후보에서 뺀다.
      press =
        pointer.isPrimary && pointer.button === 0
          ? { id: pointer.pointerId, x: pointer.clientX, y: pointer.clientY, dragged: false }
          : null
    },
    move: track,
    /** 클릭이면 true를 돌려준다. */
    up(pointer: Pointer): boolean {
      // 중간 이동 이벤트가 빠졌을 수 있으므로 뗀 위치도 검사한다.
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
