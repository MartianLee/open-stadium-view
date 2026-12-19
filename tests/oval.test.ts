import { describe, expect, it } from 'vitest'
import { oval } from '../src/data/oval'

describe('oval 시드', () => {
  it('피치 크기와 구역 수가 설계와 같다', () => {
    expect(oval.id).toBe('oval')
    expect(oval.field).toEqual({ length: 105, width: 68 })
    expect(oval.stands.sections).toBe(16)
    expect(oval.defaultFov).toBe(60)
  })

  it('관중석 치수가 설계와 같다', () => {
    expect(oval.stands).toEqual({
      radiusX: 80,
      radiusZ: 54,
      sections: 16,
      rows: 8,
      seatsPerRow: 11,
      rowDepth: 0.85,
      baseHeight: 1,
      rise: 0.4,
      eyeHeight: 1.2,
    })
  })

  it('기둥 P1과 난간 R1의 중심과 크기가 설계와 같다', () => {
    expect(oval.obstacles).toEqual([
      { id: 'P1', kind: 'pillar', center: [0, 3, 50], size: [0.6, 6, 0.6] },
      { id: 'R1', kind: 'rail', center: [0, 2.1, 52], size: [16, 0.08, 0.08] },
    ])
  })
})
