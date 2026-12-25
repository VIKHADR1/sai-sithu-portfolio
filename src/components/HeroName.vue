<script setup lang="ts">
import { profile } from '@/data/portfolio'
import { compact } from '@/motion'

// Advance widths for Barlow Condensed Light at 125px. Place the letters along the front of a shallow arc.
const advances = [51, 49, 26, 25, 51, 26, 51, 59, 59, 25, 55, 59, 51, 56]
const tracking = 4
const width = advances.reduce((sum, n) => sum + n + tracking, 0)
let pen = -width / 2
const letters = [...profile.name.toUpperCase()]
  .map((letter, i) => {
    const step = advances[i]! + tracking
    const x = pen + step / 2
    pen += step
    const t = x / (width / 2)
    return { letter, x, y: 15 - 30 * t * t, tilt: -11 * t, t, delay: Math.abs(t) * 0.33 }
  })
  .filter((item) => item.letter !== ' ')
</script>
<template>
  <h1 :aria-label="profile.name">
    <svg viewBox="-360 -75 720 150" aria-hidden="true">
      <defs>
        <linearGradient id="alloy" x2="0" y2="1">
          <stop stop-color="#fff" />
          <stop offset=".34" stop-color="#f8f8f5" />
          <stop offset=".72" stop-color="#e6e5e1" />
          <stop offset="1" stop-color="#a8a7a5" />
        </linearGradient>
        <linearGradient id="metal" x2=".06" y2="1">
          <stop stop-color="#c1bfba" />
          <stop offset=".18" stop-color="#636260" />
          <stop offset=".55" stop-color="#343332" />
          <stop offset=".88" stop-color="#171616" />
          <stop offset="1" stop-color="#843a21" />
        </linearGradient>
      </defs>
      <g
        v-for="(item, i) in letters"
        :key="i"
        :transform="'translate(' + item.x + ' ' + item.y + ') skewY(' + item.tilt + ')'"
      >
        <g class="rise" :style="{ '--delay': item.delay + 's' }">
          <g class="glyph">
            <text
              v-for="z in compact ? [2,5,8] : [1,2,3,4,5,6,7,8]"
              :key="z"
              fill="url(#metal)"
              :x="-(9 - z) * item.t * 0.9"
              :y="43 - (9 - z) * 0.74"
              stroke-width=".5"
              stroke="url(#metal)"
            >
              {{ item.letter }}
            </text>
            <text y="43" fill="url(#alloy)" stroke="#fff" stroke-width=".6">{{ item.letter }}</text>
          </g>
        </g>
      </g>
    </svg>
  </h1>
</template>
<style scoped>
h1 {
  position: absolute;
  width: 100%;
  top: 50%;
  transform: translateY(-50%);
  filter: drop-shadow(0 13px 12px #000c);
}
svg {
  overflow: visible;
  font: 300 125px var(--display);
  width: 100%;
  letter-spacing: 0;
  text-anchor: middle;
}
.rise {
  animation: lock 1s cubic-bezier(0.2, 0.85, 0.22, 1) calc(0.44s + var(--delay)) both;
}
@media (pointer:coarse), (max-width:760px) {
  h1 {filter:none}
  .rise {animation:none}
  svg {animation:lock .6s ease-out .1s backwards}
}
.glyph {
  pointer-events: visiblePainted;
  transition: transform 0.4s cubic-bezier(0.2, 1.6, 0.4, 1);
}
.glyph:hover {
  transform: translateY(-7px);
}
@keyframes lock {
  0% {
    transform: translateY(95px) scaleY(0.1);
    opacity: 0;
  }
  34% {
    opacity: 1;
  }
  75% {
    transform: translateY(-3px);
  }
  100% {
    transform: none;
  }
}
</style>
