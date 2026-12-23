<script setup lang="ts">
import { ref, watch } from 'vue'
import { useEventListener } from '@vueuse/core'
import { calm } from '@/motion'

const ring = ref<HTMLDivElement>()
const pulse = ref<HTMLDivElement>()
function hide() {
  if (ring.value) ring.value.style.opacity = '0'
}
watch(calm, hide)
useEventListener(document, 'pointerleave', hide)
useEventListener('pointermove', (event: PointerEvent) => {
  if (calm.value || !ring.value || event.pointerType !== 'mouse') return
  const el = ring.value
  el.style.opacity = '1'
  el.style.transform = 'translate3d(' + event.clientX + 'px,' + event.clientY + 'px,0)'
  el.classList.toggle('target', !!(event.target as Element).closest('button,a,summary'))
})
useEventListener('pointerdown', (event: PointerEvent) => {
  if (calm.value || !pulse.value || !event.isPrimary) return
  const el = pulse.value
  el.style.left = event.clientX + 'px'
  el.style.top = event.clientY + 'px'
  el.animate(
    [
      { opacity: 1, transform: 'scale(.4)' },
      { opacity: 0, transform: 'scale(4)' },
    ],
    { duration: 470, easing: 'ease-out' },
  )
})
</script>
<template>
  <div ref="ring" class="reticle" aria-hidden="true" />
  <div ref="pulse" class="pulse" aria-hidden="true" />
</template>
<style scoped>
.reticle,
.pulse {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 20;
  pointer-events: none;
  opacity: 0;
}
.reticle {
  transition:
    transform 0.11s ease-out,
    opacity 0.2s;
}
.reticle::before {
  content: '';
  display: block;
  margin: -16px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid #ff6e3e99;
  transition:
    transform 0.25s,
    border-color 0.25s;
}
.target::before {
  transform: scale(1.45);
  border-color: #ff9f6d;
}
.pulse {
  width: 25px;
  height: 25px;
  margin: -12.5px;
  border-radius: 50%;
  border: 1px solid var(--accent);
}
[data-calm] .reticle,
[data-calm] .pulse {
  display: none;
}
</style>
