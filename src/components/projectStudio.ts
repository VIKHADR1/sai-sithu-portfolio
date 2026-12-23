import {
  DirectionalLight,
  Group,
  OrthographicCamera,
  Scene,
  WebGLRenderer,
  PMREMGenerator,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import type { ProjectId } from '@/data/portfolio'
import type { FrameRequest } from './projectRenderer'
import { sculptures } from './projectModels'

// All four sculptures share one WebGL context, including while two are in view.
function createStudio() {
  const surface = new OffscreenCanvas(1, 1)
  const context = surface.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return null
  const renderer = new WebGLRenderer({ canvas: surface, context, alpha: true, antialias: true })
  const camera = new OrthographicCamera(-2.48, 2.48, 2.48, -2.48, 0.1, 30)
  camera.position.z = 8
  const scene = new Scene()
  const pivot = new Group()
  scene.add(pivot)
  const room = new RoomEnvironment()
  const generator = new PMREMGenerator(renderer)
  const studioLight = generator.fromScene(room, 0.02)
  generator.dispose()
  room.dispose()
  scene.environment = studioLight.texture
  scene.environmentIntensity = 0.84

  function illuminate(color: number, intensity: number, x: number, y: number, z: number) {
    const light = new DirectionalLight(color, intensity)
    light.position.set(x, y, z)
    scene.add(light)
  }
  illuminate(0xfffaf2, 2.15, -3, 5, 4)
  illuminate(0xff5a23, 3.6, 3, 1, -3)
  illuminate(0xd8e1ff, 2, -4, -1, -3)

  const models = new Map<ProjectId, Group>()
  return ({ id, size, x, y }: FrameRequest) => {
    if (context.isContextLost()) return null
    if (surface.width !== size) renderer.setSize(size, size, false)
    let model = models.get(id)
    if (!model) {
      model = sculptures[id]()
      models.set(id, model)
    }
    if (pivot.children[0] !== model) {
      pivot.clear()
      pivot.add(model)
    }
    pivot.rotation.set(x, y, 0)
    renderer.render(scene, camera)

    return surface.transferToImageBitmap()
  }
}

const render = createStudio()
self.onmessage = ({ data }: MessageEvent<FrameRequest>) => {
  const bitmap = render?.(data) ?? null
  self.postMessage({ id: data.id, bitmap }, { transfer: bitmap ? [bitmap] : [] })
}
