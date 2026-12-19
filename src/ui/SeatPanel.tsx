import type { Seat } from '../domain/types'

interface SeatPanelProps {
  seat: Seat
  onExit: () => void
}

export function SeatPanel({ seat, onExit }: SeatPanelProps) {
  return (
    <section className="card" aria-label="선택한 좌석">
      <h2>
        {seat.section}구역 {seat.row}열 {seat.seat}번
      </h2>
      <p className="seat-id">{seat.id}</p>
      <button type="button" onClick={onExit}>
        전체 보기
      </button>
    </section>
  )
}
