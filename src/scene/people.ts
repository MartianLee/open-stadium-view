import { Color, MeshLambertMaterial } from 'three'
import { arrivals, hashId, OCCUPANCIES } from '../domain/crowd'
import type { Seat, Vec3 } from '../domain/types'
import { createProbe, figureReach, hiddenPoints } from './crowdSight'
import { createFigureMeshes } from './figureMeshes'
import { createSpectator } from './spectators'

const NEAR = 15 // Within this distance people are drawn as detailed figures.
const MAX_NEAR = 6000 // Room for them. Anyone beyond it stays a simple figure.

const CLOTHES = [0x3a4a63, 0x7d8590, 0x7c3f45, 0x6b6f4e, 0xb8a98c, 0xd5d3cb, 0x33373d, 0x4b6f73]
const SKIN = [0xf0c8a8, 0xdca57f, 0xb97f5a, 0x8a5a3c, 0x5f3d2a]
const HAIR = [0x1c1917, 0x1c1917, 0x241d19, 0x2b211b, 0x2b211b, 0x3d2c20, 0x3d2c20, 0x553d2a, 0x77592f, 0x6e6863]

/**
 * Everyone who sits at one eye height. They are sorted by the occupancy they arrive at, so changing it
 * only changes how many instances are drawn. People near the seat move from the simple meshes to the
 * detailed ones.
 */
export function createPeople(seats: Seat[], eyeHeight: number) {
  const arrival = arrivals(seats)
  const order: number[] = []
  // How many people there are at each occupancy.
  const totals = OCCUPANCIES.map((_, level) => {
    arrival.forEach((own, index) => own === level && order.push(index))
    return order.length
  })

  const material = new MeshLambertMaterial({ vertexColors: true })
  const simple = createFigureMeshes('simple', createSpectator(false, eyeHeight), material, seats.length)
  const room = Math.min(MAX_NEAR, seats.length)
  const detailed = createFigureMeshes('detailed', createSpectator(true, eyeHeight), material, room)

  const clothes = CLOTHES.map((color) => new Color(color))
  const skin = SKIN.map((color) => new Color(color))
  const hair = HAIR.map((color) => new Color(color))
  order.forEach((seatIndex, index) => {
    const { id, position, yaw } = seats[seatIndex]
    const [sin, cos] = [Math.sin(yaw), Math.cos(yaw)]
    simple.matrices.array.set([cos, 0, -sin, 0, 0, 1, 0, 0, sin, 0, cos, 0, ...position, 1], index * 16)
    const lot = hashId(`${id} color`) * clothes.length
    clothes[Math.floor(lot)].toArray(simple.clothes.array, index * 3)
    skin[Math.floor((lot % 1) * skin.length)].toArray(simple.skin.array, index * 3)
  })
  // The meshes change with the viewer's seat, so keep everyone's own place here.
  const places = Float32Array.from(simple.matrices.array)

  const probes = [simple, detailed].map(({ geometries }) => createProbe(geometries))
  const reach = Math.max(...probes.map(figureReach))
  const isNear = new Uint8Array(seats.length)
  let near: number[] = [] // People drawn as detailed figures, in the order of arrival
  let own = -1
  let seatId: string | null = null
  let count = 0

  /** Takes someone out of the simple meshes by shrinking them to a point. */
  const shrink = (index: number) => simple.matrices.array.fill(0, index * 16, index * 16 + 12)
  const restore = (index: number) =>
    simple.matrices.array.set(places.subarray(index * 16, index * 16 + 16), index * 16)

  const sitAt = ({ id, position: [x, y, z] }: Seat) => {
    if (id === seatId) return
    seatId = id
    if (own >= 0) restore(own)
    for (const index of near) {
      restore(index)
      isNear[index] = 0
    }
    own = order.findIndex((seatIndex) => seats[seatIndex].id === id)
    if (own >= 0) shrink(own)

    near = []
    for (let index = 0; index < seats.length && near.length < room; index++) {
      const dx = places[index * 16 + 12] - x
      const dy = places[index * 16 + 13] - y
      const dz = places[index * 16 + 14] - z
      if (index !== own && dx * dx + dy * dy + dz * dz < NEAR * NEAR) near.push(index)
    }
    near.forEach((index, slot) => {
      isNear[index] = 1
      shrink(index)
      detailed.matrices.array.set(places.subarray(index * 16, index * 16 + 16), slot * 16)
      detailed.clothes.copyAt(slot, simple.clothes, index)
      detailed.skin.copyAt(slot, simple.skin, index)
      const lot = hashId(`${seats[order[index]].id} hair`)
      hair[Math.floor(lot * hair.length)].toArray(detailed.hair!.array, slot * 3)
    })
    simple.matrices.needsUpdate = true
    for (const list of [detailed.matrices, detailed.clothes, detailed.skin, detailed.hair!]) list.needsUpdate = true
  }

  return {
    meshes: [...simple.meshes, ...detailed.meshes],
    /** level is the index of the occupancy. */
    show(seat: Seat, level: number) {
      sitAt(seat)
      count = totals[level]
      simple.setCount(count)
      detailed.setCount(near.filter((index) => index < count).length)
    },
    hides: (eye: Vec3, points: Vec3[]) =>
      hiddenPoints(eye, points, {
        matrices: places,
        count,
        own,
        eyeHeight,
        reach,
        probeOf: (index) => probes[isNear[index]],
      }),
    dispose() {
      simple.dispose()
      detailed.dispose()
      material.dispose()
    },
  }
}
