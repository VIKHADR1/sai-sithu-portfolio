<script setup lang="ts">
import { compact } from '@/motion'
// Parallel grid lines projected towards the center of the room.
const depth = [0.32, 0.37, 0.435, 0.52, 0.65, 0.88, 1.35, 2.1]
const dust = Array.from({ length: compact.value ? 105 : 490 }, (_, i) => ({
  x: Math.random() * 1600,
  y: Math.random() * 900,
  radius: i % 7 === 0 ? 1.6 : 0.8,
  opacity: Math.random() * 0.65 + 0.15,
}))
</script>
<template>
  <svg viewBox="-800 -450 1600 900" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <radialGradient id="fade" r=".61">
        <stop stop-color="black" offset=".16" />
        <stop stop-color="white" offset=".64" />
        <stop stop-color="#222" offset="1" />
      </radialGradient>
      <mask id="walls"><rect x="-800" y="-450" width="1600" height="900" fill="url(#fade)" /></mask>
    </defs>
    <g class="room" mask="url(#walls)">
      <g v-for="n in 11" :key="n">
        <path
          :d="
            'M' +
            (n - 6) * 72 +
            ',-180v360 M' +
            (n - 6) * 72 +
            ',180l' +
            (n - 6) * 320 +
            ',800 M' +
            (n - 6) * 72 +
            ',-180l' +
            (n - 6) * 320 +
            ',-800'
          "
        />
      </g>
      <g v-for="n in 7" :key="n">
        <path
          :d="
            'M-360,' +
            (n - 4) * 60 +
            'h720 M-360,' +
            (n - 4) * 60 +
            'l-1600,' +
            (n - 4) * 267 +
            ' M360,' +
            (n - 4) * 60 +
            'l1600,' +
            (n - 4) * 267
          "
        />
      </g>
      <rect
        v-for="d in depth"
        :key="d"
        :x="-1125 * d"
        :y="-562.5 * d"
        :width="2250 * d"
        :height="1125 * d"
      />
    </g>
    <g transform="translate(-800 -450)">
      <circle
        v-for="(star, i) in dust"
        :key="i"
        :cx="star.x"
        :cy="star.y"
        :opacity="star.opacity"
        :r="star.radius"
        :fill="i % 6 === 1 ? '#ff682f' : '#a6a6a6'"
      />
    </g>
    <path
      stroke="#bbb"
      stroke-width="1.2"
      fill="none"
      d="M-707 -289h14m-7 -7v14M693 -289h14m-7 -7v14M-707 258h14m-7 -7v14M693 258h14m-7 -7v14"
    />
  </svg>
</template>
<style scoped>
svg {
  position: absolute;
  inset: -2%;
  width: 104%;
  height: 104%;
  pointer-events: none;
  animation: room-entry 1.65s cubic-bezier(0.14, 0.7, 0.23, 1) backwards;
}
.room {
  stroke: #fff;
  opacity: 0.14;
  stroke-width: 1;
  fill: none;
}
@keyframes room-entry {
  from {
    opacity: 0;
    transform: scale(2.3);
  }
}
@media (pointer:coarse), (max-width:760px) {
  svg {animation:none;will-change:opacity}
}
</style>
