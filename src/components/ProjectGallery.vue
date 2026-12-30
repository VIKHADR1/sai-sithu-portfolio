<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { createReusableTemplate, useSwipe } from '@vueuse/core'
import { ArrowLeft, ArrowRight, Maximize2, X, ZoomIn, ZoomOut } from '@lucide/vue'
import type { Screenshot } from '@/data/caseStudies'
import { numberLabel } from '@/data/portfolio'

const props = defineProps<{ projectName: string; screenshots: Screenshot[] }>()
const gallery = ref<HTMLElement>()
const dialog = ref<HTMLDialogElement>()
const viewport = ref<HTMLElement>()
const selected = ref(0)
const current = computed(() => props.screenshots[selected.value]!)
const zoomed = ref(false)
const [DefineControls, GalleryControls] = createReusableTemplate<{ expanded: boolean }>()

function move(step: number) {
  zoomed.value = false
  const count = props.screenshots.length
  selected.value = (selected.value + step + count) % count
}

async function toggleZoom(event: MouseEvent) {
  zoomed.value = !zoomed.value
  if (!zoomed.value) return

  // Keep the detail the visitor tapped in view when the screenshot grows.
  const image = event.target instanceof HTMLImageElement ? event.target : null
  const x = image ? event.offsetX / image.width : 0.5
  const y = image ? event.offsetY / image.height : 0.5
  await nextTick()
  const panel = viewport.value
  if (panel) {
    panel.scrollLeft = x * panel.scrollWidth - panel.clientWidth / 2
    panel.scrollTop = y * panel.scrollHeight - panel.clientHeight / 2
  }
}

useSwipe(gallery, {
  onSwipeEnd(event, direction) {
    if (zoomed.value || event.type === 'touchcancel') return
    if (direction === 'left') move(1)
    if (direction === 'right') move(-1)
  },
})
</script>

<template>
  <DefineControls v-slot="{ expanded }">
    <div class="controls">
      <div class="caption" aria-live="polite" aria-atomic="true">
        <span class="label">
          <strong>{{ numberLabel(selected + 1) }}</strong> / {{ numberLabel(screenshots.length) }}
        </span>
        {{ current.title }}
      </div>
      <button aria-label="Previous screenshot" @click="move(-1)"><ArrowLeft :size="20" /></button>
      <button aria-label="Next screenshot" @click="move(1)"><ArrowRight :size="20" /></button>
      <template v-if="expanded">
        <button :aria-label="zoomed ? 'Zoom out' : 'Zoom in'" @click="toggleZoom">
          <ZoomOut v-if="zoomed" :size="19" />
          <ZoomIn v-else :size="19" />
        </button>
        <button aria-label="Close viewer" @click="dialog?.close()"><X :size="20" /></button>
      </template>
      <button
        v-else
        aria-label="Expand screenshot"
        aria-haspopup="dialog"
        @click="dialog?.showModal()"
      >
        <Maximize2 :size="17" />
      </button>
    </div>
  </DefineControls>

  <section
    ref="gallery"
    class="gallery"
    :aria-label="projectName + ' screenshots'"
    @keydown.left.prevent="move(-1)"
    @keydown.right.prevent="move(1)"
  >
    <button class="preview" aria-haspopup="dialog" @click="dialog?.showModal()">
      <img :key="current.src" :src="current.src" :alt="current.alt" />
    </button>
    <GalleryControls :expanded="false" />
    <div class="thumbnails" @keydown.left.stop @keydown.right.stop>
      <label v-for="(shot, i) in screenshots" :key="shot.src">
        <input
          v-model="selected"
          type="radio"
          :name="projectName + '-screenshots'"
          :value="i"
          :aria-label="shot.title"
        />
        <img :src="shot.src" alt="" fetchpriority="low" />
      </label>
    </div>

    <dialog ref="dialog" :aria-label="projectName + ' screenshots'" @close="zoomed = false">
      <GalleryControls :expanded="true" />
      <div ref="viewport" class="viewport">
        <button class="enlarged" :class="{ zoomed }" @click="toggleZoom">
          <img :src="current.src" :alt="current.alt" />
        </button>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.gallery {
  width: 100%;
  min-width: 0;
  font-size: clamp(16px, 1.35vw, 21px);
}
.preview,
img {
  display: block;
  width: 100%;
}
.preview img,
label img {
  aspect-ratio: auto 16 / 10;
}
.preview {
  overflow: hidden;
  border-radius: 10px;
  cursor: zoom-in;
  box-shadow: 0 16px 46px #0004;
}
.preview img {
  animation: reveal 0.3s ease-out;
}
@keyframes reveal {
  from {
    opacity: 0.65;
    scale: 1.01;
  }
}
.controls,
.caption {
  display: flex;
  align-items: center;
}
.controls {
  gap: 8px;
  padding-block: 14px;
}
.caption {
  gap: 0.9em;
  margin-right: auto;
  line-height: 1.2;
}
.label {
  color: var(--muted);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
strong {
  color: var(--accent);
  font-weight: 500;
}
.controls button {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px solid var(--line);
  transition:
    color 0.2s,
    border-color 0.2s;
}
.controls button:hover {
  color: var(--accent);
  border-color: currentColor;
}
.thumbnails {
  display: flex;
  gap: 12px;
}
label {
  position: relative;
  flex: 1;
  min-width: 0;
}
input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
label img {
  border-radius: 5px;
  opacity: 0.54;
  pointer-events: none;
  transition: opacity 0.2s;
}
label:hover img,
input:checked + img {
  opacity: 1;
}
input:checked + img {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
input:focus-visible + img {
  box-shadow: 0 0 0 3px var(--text);
}
dialog {
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  padding: 0 var(--edge) 3dvh;
  border: 0;
  background: var(--black);
  color: var(--text);
  overscroll-behavior: contain;
}
dialog[open] {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
}
.viewport {
  overflow: auto;
}
.enlarged {
  display: block;
  width: 100%;
  height: 100%;
  outline-offset: -2px;
}
.enlarged img {
  width: auto;
  max-width: 100%;
  max-height: 100%;
  margin: auto;
  cursor: zoom-in;
}
.zoomed {
  width: max-content;
  min-width: 150%;
  height: auto;
  min-height: 100%;
}
.zoomed img {
  width: 100%;
  cursor: zoom-out;
}
@media (max-width: 960px) {
  .controls {
    gap: 4px;
    padding-block: 10px;
  }
  .caption {
    gap: 6px;
    flex-wrap: wrap;
  }
  .thumbnails {
    gap: 9px;
  }
  dialog {
    padding-inline: 0;
  }
  dialog .controls {
    padding-inline: 12px;
  }
}
</style>
