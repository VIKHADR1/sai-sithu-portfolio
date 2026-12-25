<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useResizeObserver } from '@vueuse/core'
import { calm,compact,moving } from '@/motion'
import type { Project } from '@/data/portfolio'
import { requestFrame } from './projectRenderer'

const props = defineProps<{ project: Project }>()
const canvas = ref<HTMLCanvasElement>()
const ready = ref(false)
let panel: HTMLElement | null
let observer: MutationObserver | IntersectionObserver | undefined
let visible = false
let frame = 0
let last = 0
let size = 700
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0
let failed = false

function present(bitmap: ImageBitmap | null) {
  const el = canvas.value
  if (!el || !visible || calm.value) return
  const output = el.getContext('2d')
  if (!bitmap || !output) {
    failed = true
    ready.value = false
    return
  }
  if (el.width !== bitmap.width) el.width = el.height = bitmap.width
  output.clearRect(0, 0, el.width, el.height)
  output.drawImage(bitmap, 0, 0)
  ready.value = true
}

function point(e: PointerEvent) {
  if (calm.value || e.pointerType === 'touch') return
  const rect = canvas.value!.getBoundingClientRect()
  mx = (e.clientX - rect.left) / rect.width - 0.5
  my = (e.clientY - rect.top) / rect.height - 0.5
}

function draw(now: number) {
  frame = 0
  if (!visible || failed || calm.value) return
  frame = requestAnimationFrame(draw)
  if (now - last < (compact.value ? 40 : 31)) return
  last = now
  const travel = Number(panel?.dataset.travel || 0)
  rx += (my * 0.68 - rx) * 0.14
  ry += (mx * 1.1 - ry) * 0.14
  const x = rx + Math.sin(now * 0.0008) * 0.066
  const y = ry + Math.sin(now * 0.00061) * 0.23 + travel * 1.65
  requestFrame({ id: props.project.id, size, x, y }, present)
}

function redraw() {
  cancelAnimationFrame(frame)
  // Keep the last frame (or its matching poster) on the moving layer.
  // Once the swipe ends, only the closest model needs to run on a phone.
  if (compact.value && panel) {
    const travel = Number(panel.dataset.travel)
    if (moving.value || Math.abs(travel) > .5) return
    // Avoid starting the 3D renderer during a pause halfway out of the hero.
    if (travel > .08 && panel.querySelector('#projects')) return
  }
  if (visible && !calm.value) frame = requestAnimationFrame(draw)
}

function show(active: boolean) {
  visible = active
  if (!active || calm.value) ready.value = false
  redraw()
}

onMounted(() => {
  panel = canvas.value!.closest('.panel')
  if (panel) {
    const host = panel
    const changed = () => void show(host.classList.contains('in-view'))
    observer = new MutationObserver(changed)
    observer.observe(host, { attributes: true, attributeFilter: ['class'] })
    changed()
  } else {
    observer = new IntersectionObserver((entries) => void show(entries[0]!.isIntersecting))
    observer.observe(canvas.value!)
  }
})
function resize() {
  if(!canvas.value)return
  const ratio=Math.min(devicePixelRatio,compact.value?1.2:1.75)
  size = Math.max(
    256,
    Math.min(compact.value?420:960, Math.round(canvas.value.clientWidth * ratio)),
  )
  redraw()
}
useResizeObserver(canvas,resize)
watch(compact,resize)
watch(moving,()=>{if(compact.value&&panel)redraw()})
watch(calm, () => show(visible))
onUnmounted(() => {
  visible = false
  observer?.disconnect()
  cancelAnimationFrame(frame)
})
</script>
<template>
  <div class="sculpture" aria-hidden="true" @pointermove="point" @pointerleave="mx = my = 0">
    <span class="orbit"></span>
    <div class="float">
      <img :class="{ hidden: ready }" :src="project.poster" alt="" />
      <canvas ref="canvas" :class="{ ready }"></canvas>
    </div>
  </div>
</template>
<style scoped>
.sculpture {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  isolation: isolate;
}
.sculpture::before,
.orbit {
  content: '';
  position: absolute;
  inset: 7%;
  border-radius: 50%;
  border: 1px solid #ffffff28;
}
.sculpture::before {
  inset: 2%;
  border-style: dashed;
  opacity: 0.58;
  animation: spin 125s linear infinite;
}
.orbit {
  animation: spin 19s linear infinite;
}
.orbit::after,
.orbit::before {
  position: absolute;
  content: '';
  width: 8px;
  aspect-ratio: 1;
  background: var(--accent);
  left: 50%;
  top: 0;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}
.orbit::before {
  top: 100%;
  width: 5px;
  background: #fff;
}
.float,
img,
canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.float {
  animation: float 5.5s ease-in-out infinite;
  transition: scale 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
  filter: drop-shadow(0 22px 18px #0009);
}
@media (pointer:coarse), (max-width:760px) {
  .float {filter:none}
}
.sculpture:hover .float {
  scale: 1.07;
}
img,
canvas {
  transition: opacity 0.24s ease;
}
img.hidden,
canvas {
  opacity: 0;
}
canvas.ready {
  opacity: 1;
}
@keyframes spin {
  to {
    transform: rotate(1turn);
  }
}
@keyframes float {
  0%,
  100% {
    transform: translateY(1.3%) rotate(-1deg);
  }
  50% {
    transform: translateY(-1.3%) rotate(1deg);
  }
}
</style>
