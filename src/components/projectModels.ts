import {
  Group,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  TorusGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Shape,
  Path,
  IcosahedronGeometry,
  type BufferGeometry,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { ProjectId } from '@/data/portfolio'

const pi = Math.PI
const material = (color: number, metalness = 0.3, roughness = 0.42) =>
  new MeshStandardMaterial({ color, metalness, roughness })
const graphite = material(0x292929, 0.76, 0.31)
const titanium = material(0xb7b6b3, 0.9, 0.26)
const steel = material(0x646363, 0.86, 0.3)
const rubber = material(0x151414, 0.11, 0.63)
const porcelain = material(0xfff7e9, 0.23, 0.3)
const orange = material(0xff4508, 0.36, 0.29)
const amber = material(0xff681d, 0.23, 0.4)
const light = material(0xff7943, 0.1, 0.22)
light.emissive.setHex(0xff3900)
light.emissiveIntensity = 1.4

type Paint = MeshStandardMaterial
function shape(group: Group, geometry: BufferGeometry, paint: Paint, x = 0, y = 0, z = 0) {
  const mesh = new Mesh(geometry, paint)
  mesh.position.set(x, y, z)
  group.add(mesh)
  return mesh
}
function box(
  group: Group,
  paint: Paint,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  r = 0.04,
) {
  return shape(group, new RoundedBoxGeometry(w, h, d, 3, r), paint, x, y, z)
}
function ring(group: Group, paint: Paint, r: number, t: number, x: number, y: number, z: number) {
  return shape(group, new TorusGeometry(r, t, 16, 96), paint, x, y, z)
}
function ball(group: Group, paint: Paint, r: number, x: number, y: number, z: number) {
  return shape(group, new SphereGeometry(r, 36, 24), paint, x, y, z)
}
function extrude(
  group: Group,
  paint: Paint,
  profile: Shape,
  depth: number,
  bevel: number,
  x: number,
  y: number,
  z: number,
) {
  return shape(
    group,
    new ExtrudeGeometry(profile, {
      depth,
      curveSegments: 48,
      bevelSegments: 5,
      bevelSize: bevel,
      bevelThickness: bevel,
    }),
    paint,
    x,
    y,
    z - depth / 2,
  )
}

function headphones() {
  const model = new Group()
  function band(paint: Paint, r: number, thickness: number, width: number, angle: number) {
    const arc = new Shape()
    arc.absarc(0, 0, r, angle, pi - angle, false)
    arc.absarc(0, 0, r - thickness, pi - angle, angle, true)
    arc.closePath()
    extrude(model, paint, arc, width, 0.028, 0, 0.23, 0)
  }
  band(titanium, 1.58, 0.04, 0.34, -0.072)
  band(graphite, 1.635, 0.12, 0.52, 0.26)
  band(rubber, 1.46, 0.13, 0.51, 0.5)
  for (const side of [-1, 1]) {
    const cup = new Group()
    model.add(cup)
    cup.position.set(1.415 * side, -0.83, 0)
    cup.rotation.z = -side * 0.17
    cup.rotation.y = (side * pi) / 2
    function disc(paint: Paint, r: number, d: number, z: number) {
      const disc = shape(cup, new CylinderGeometry(r, r, d, 96), paint, 0, 0, z)
      disc.rotation.x = pi / 2
    }
    box(cup, graphite, 0.4, 1.1, 0.22, 0, 0.89, -0.018, 0.095)
    box(cup, orange, 0.405, 0.095, 0.235, 0, 1.28, -0.015)
    box(cup, titanium, 0.22, 0.74, 0.14, 0, 0.8, 0.105)
    disc(graphite, 0.78, 0.4, -0.015)
    disc(rubber, 0.71, 0.36, -0.34)
    ring(cup, rubber, 0.584, 0.207, 0, 0, -0.46)
    ring(cup, steel, 0.76, 0.034, 0, 0, -0.16)
    ring(cup, orange, 0.766, 0.039, 0, 0, 0.12)
    disc(steel, 0.717, 0.14, 0.23)
    ring(cup, titanium, 0.697, 0.02, 0, 0, 0.293)
    disc(graphite, 0.666, 0.1, 0.31)
    ring(cup, light, 0.572, 0.014, 0, 0, 0.368)
    disc(rubber, 0.522, 0.027, 0.36)
    for (let i = 0; i < 5; i++) {
      box(
        cup,
        i === 2 ? light : porcelain,
        0.045,
        [0.14, 0.36, 0.56, 0.27, 0.17][i]!,
        0.034,
        (i - 2) * 0.11,
        0,
        0.39,
        0.02,
      )
    }
    for (let i = 0; i < 32; i++) {
      const a = (i * pi) / 16
      ball(cup, rubber, 0.018, 0.618 * Math.sin(a), 0.618 * Math.cos(a), 0.361)
    }
  }
  model.rotation.set(0.19, -0.69, -0.21)
  return model
}

function calendar() {
  const model = new Group()
  box(model, graphite, 3.56, 3.13, 0.48, 0, -0.06, -0.14, 0.21)
  box(model, titanium, 3.46, 3, 0.1, 0, -0.06, 0.114)
  box(model, graphite, 3.48, 3, 0.19, 0, -0.06, 0.24, 0.09)
  box(model, orange, 3.51, 0.77, 0.23, 0, 1.075, 0.27, 0.115)
  for (const x of [-1.13, -0.4, 0.4, 1.13]) {
    ring(model, rubber, 0.123, 0.026, x, 1.125, 0.385)
    ring(model, titanium, 0.416, 0.079, x, 1.45, 0.01).rotation.y = pi / 2
  }
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 5; i++) {
      if ((i === 4 && j > 0) || (i === 3 && j === 1)) continue
      const paint = i === 1 && j === 1 ? orange : j === 2 && i > 1 ? steel : porcelain
      box(model, paint, 0.4, 0.36, 0.097, (i - 2) * 0.61, 0.245 - j * 0.63, 0.36, 0.048)
    }
  }
  const pin = new Shape()
  pin.moveTo(0, -1.06)
  pin.bezierCurveTo(-0.14, -0.9, -0.73, -0.22, -0.73, 0.09)
  pin.absarc(0, 0.09, 0.73, pi, 0, true)
  pin.bezierCurveTo(0.73, -0.22, 0.14, -0.9, 0, -1.06)
  const hole = new Path()
  hole.absarc(0, 0.09, 0.356, 0, 2 * pi, false)
  pin.holes.push(hole)
  extrude(model, orange, pin, 0.28, 0.063, 1.012, -0.57, 0.724).rotation.z = -0.18
  ring(model, amber, 0.34, 0.017, 1.029, -0.48, 0.928)
  model.rotation.set(0.21, -0.49, 0.145)
  return model
}

function shipment() {
  const model = new Group()
  box(model, graphite, 2.92, 2.54, 2.42, 0, 0, 0, 0.13)
  for (const side of [-1, 1]) {
    box(model, steel, 3.005, 0.28, 2.53, 0, side * 1.12, 0, 0.065)
    box(model, graphite, 3.025, 0.19, 2.55, 0, side * 1.13, 0, 0.05)
    for (let i = -2; i <= 2; i++) {
      box(model, steel, 0.075, 1.86, 0.118, side * 1.458, 0, i * 0.39)
    }
    for (const y of [-1.16, 1.16]) {
      for (const z of [-1.134, 1.134]) {
        box(model, titanium, 0.32, 0.255, 0.32, side * 1.37, y, z, 0.055)
      }
    }
    const x = 0.947 * side
    box(model, orange, 0.25, 2.618, 2.63, x, 0, 0, 0.085)
    box(model, graphite, 0.327, 0.45, 0.115, x, 0.42, 1.36, 0.05)
    box(model, titanium, 0.255, 0.235, 0.12, x, 0.42, 1.374)
  }
  box(model, rubber, 1.43, 1.318, 0.1, 0, 0, 1.226, 0.05)
  box(model, porcelain, 1.31, 1.195, 0.08, 0, 0, 1.276)
  const arrow = new Shape()
  arrow.moveTo(0, 0.3)
  for (const [x, y] of [
    [0.32, 0],
    [0.115, 0],
    [0.115, -0.22],
    [-0.115, -0.22],
    [-0.115, 0],
    [-0.32, 0],
  ] as const)
    arrow.lineTo(x, y)
  arrow.closePath()
  extrude(model, rubber, arrow, 0.012, 0.004, 0, 0.18, 1.32)
  for (let i = 0; i < 18; i++) {
    box(
      model,
      rubber,
      i % 4 === 1 ? 0.043 : 0.019,
      0.224,
      0.02,
      (i - 8.5) * 0.057,
      -0.339,
      1.319,
      0.004,
    )
  }
  for (let i = -2; i <= 2; i++) box(model, steel, 0.18, 0.06, 2.1, i * 0.3, 1.277, 0)
  model.rotation.set(0.34, -0.56, 0.08)
  model.scale.setScalar(0.958)
  return model
}

function fox() {
  const model = new Group()
  const fur = (color: number) =>
    new MeshStandardMaterial({ color, flatShading: true, roughness: 0.56 })
  const coat = fur(0xff5010),
    chest = fur(0xfff3df),
    paws = fur(0x242122)
  function facet(paint: Paint, x: number, y: number, z: number, w: number, h: number, d: number) {
    const f = shape(model, new IcosahedronGeometry(1, 1), paint, x, y, z)
    f.scale.set(w, h, d)
    return f
  }
  facet(coat, 0, -0.805, -0.24, 0.777, 1, 0.76)
  facet(chest, 0, -0.73, 0.31, 0.523, 0.718, 0.42)
  const tail = facet(coat, 1.08, -1, -0.56, 0.56, 1.036, 0.576)
  tail.rotation.z = -0.99
  facet(chest, 1.753, -0.479, -0.54, 0.343, 0.535, 0.377).rotation.z = -0.64
  for (const s of [-1, 1]) {
    facet(coat, s * 0.317, -1.223, 0.344, 0.235, 0.52, 0.244)
    facet(paws, s * 0.329, -1.61, 0.481, 0.239, 0.192, 0.326)
    facet(paws, s * 0.69, -1.594, -0.09, 0.275, 0.178, 0.317)
    const ear = new Shape()
    ear.moveTo(-0.51, 0)
    ear.lineTo(0, 1.104)
    ear.lineTo(0.51, 0)
    ear.closePath()
    extrude(model, coat, ear, 0.38, 0.072, s * 0.778, 0.84, -0.061).rotation.z = -s * 0.36
    extrude(model, paws, ear, 0.025, 0.026, s * 0.826, 0.999, 0.213).scale.set(0.64, 0.66, 1)
    model.children.at(-1)!.rotation.z = -s * 0.36
  }
  facet(coat, 0, 0.51, 0, 1.291, 0.984, 1)
  for (const side of [-1, 1]) {
    facet(chest, side * 0.55, 0.087, 0.565, 0.683, 0.415, 0.413).rotation.z = side * 0.282
    ball(model, rubber, 0.119, side * 0.481, 0.511, 0.932)
    ball(model, porcelain, 0.031, side * 0.481 - 0.028, 0.564, 1.037)
    facet(paws, side * 0.477, 0.784, 0.83, 0.146, 0.028, 0.039).rotation.z = -side * 0.19
  }
  facet(chest, 0, 0.185, 1, 0.437, 0.302, 0.379)
  facet(rubber, 0, 0.316, 1.339, 0.162, 0.119, 0.103)
  model.rotation.set(0.07, -0.41, -0.067)
  return model
}

export const sculptures: Record<ProjectId, () => Group> = {
  aural: headphones,
  campuspulse: calendar,
  stockflow: shipment,
  'posture-pal': fox,
}
