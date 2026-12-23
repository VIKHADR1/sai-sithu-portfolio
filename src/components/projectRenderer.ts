import type { ProjectId } from '@/data/portfolio'

export interface FrameRequest {
  id: ProjectId
  size: number
  x: number
  y: number
}

type Present = (bitmap: ImageBitmap | null) => void
const waiting = new Map<ProjectId, Present>()
let studio: Worker | undefined
let available = typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined'

function stop() {
  available = false
  studio?.terminate()
  for (const present of waiting.values()) present(null)
  waiting.clear()
}

function start() {
  const worker = new Worker(new URL('./projectStudio.ts', import.meta.url), { type: 'module' })
  worker.onmessage = ({ data }: MessageEvent<{ id: ProjectId; bitmap: ImageBitmap | null }>) => {
    if (!data.bitmap) return stop()
    const present = waiting.get(data.id)
    waiting.delete(data.id)
    present?.(data.bitmap)
    data.bitmap.close()
  }
  worker.onerror = stop
  return worker
}

// Keep at most one outstanding frame per model, even on slow GPUs.
export function requestFrame(input: FrameRequest, present: Present) {
  if (!available) return present(null)
  if (waiting.has(input.id)) return
  waiting.set(input.id, present)
  try {
    studio ??= start()
    studio.postMessage(input)
  } catch {
    stop()
  }
}

if (import.meta.hot) import.meta.hot.dispose(stop)
