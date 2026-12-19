import {
  BufferGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Mesh,
  MeshLambertMaterial,
} from 'three'
import type { StadiumSpec } from '../domain/types'

const SEGMENTS = 256

/** 열마다 한 단씩 올라가는 단면을 타원을 따라 돌려 관중석을 만든다. */
export function createStands({ stands }: StadiumSpec): Mesh {
  const { radiusX, radiusZ, rows, rowDepth, baseHeight, rise } = stands

  // 단면: [첫 열 반지름에서 바깥으로 떨어진 거리, 높이]
  const profile: Array<[number, number]> = [[-rowDepth / 2, 0]]
  for (let row = 0; row < rows; row++) {
    const floor = baseHeight + row * rise
    profile.push([(row - 0.5) * rowDepth, floor], [(row + 0.5) * rowDepth, floor])
  }
  profile.push([(rows - 0.5) * rowDepth, 0])

  const positions: number[] = []
  const indices: number[] = []
  for (let segment = 0; segment <= SEGMENTS; segment++) {
    const theta = (2 * Math.PI * segment) / SEGMENTS
    for (const [offset, y] of profile) {
      positions.push((radiusX + offset) * Math.sin(theta), y, (radiusZ + offset) * Math.cos(theta))
    }
  }
  for (let segment = 0; segment < SEGMENTS; segment++) {
    for (let i = 0; i < profile.length - 1; i++) {
      const a = segment * profile.length + i
      const b = a + profile.length
      indices.push(a, b, a + 1, b, b + 1, a + 1)
    }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()

  const mesh = new Mesh(
    geometry,
    new MeshLambertMaterial({ color: 0xb4bcc4, flatShading: true, side: DoubleSide }),
  )
  mesh.name = 'stands'
  return mesh
}
