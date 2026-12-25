<script setup lang="ts">
defineProps<{ front?: boolean }>()
</script>

<template>
  <svg aria-hidden="true" viewBox="-500 -500 1000 1000">
    <defs>
      <clipPath :id="front ? 'near' : 'far'">
        <rect x="-780" :y="front ? 0 : -300" width="1560" height="300" />
      </clipPath>
    </defs>
    <g :clip-path="front ? 'url(#near)' : 'url(#far)'">
      <ellipse rx="672" ry="172" class="trace" />
      <ellipse rx="642" ry="149" class="glow" />
      <ellipse rx="642" ry="149" class="beam" />
      <ellipse rx="626" ry="143" class="thread" />
      <ellipse rx="590" ry="126" class="inner" />
      <g class="lights">
        <circle
          v-for="n in 3"
          :key="n"
          cx="0"
          cy="0"
          r="6"
          class="ember"
          :style="{ animationDelay: -n * 6.5 + 's' }"
        />
      </g>
      <circle class="satellite" r="3.8" />
    </g>
  </svg>
</template>
<style scoped>
svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  fill: none;
}
ellipse {
  animation: draw 1.75s cubic-bezier(0.21, 0.69, 0.23, 1) both;
  stroke-dasharray: 3100;
}
.trace {
  stroke: #ffffff5e;
  stroke-width: 1.2;
  stroke-dasharray: 2 7;
  animation: none;
}
.beam {
  stroke: #ff672e;
  stroke-width: 2.1;
}
.glow {
  stroke: #ff4d00;
  stroke-width: 6;
  filter: blur(5px);
  opacity: 0.62;
}
.thread {
  stroke: #ff59298c;
  stroke-width: 1;
}
.inner {
  stroke: #ffffff4d;
  stroke-width: 1;
}
.ember,
.satellite {
  fill: #fff9dd;
  stroke: #ff8e42;
  stroke-width: 1.5;
  filter: drop-shadow(0 0 4px #ff5e20) drop-shadow(0 0 10px #ff4e00);
  offset-path: path('M642 0a642 149 0 1 1-1284 0a642 149 0 1 1 1284 0');
  animation: orbit 21s linear infinite;
}
.satellite {
  offset-path: path('M672 0a672 172 0 1 1-1344 0a672 172 0 1 1 1344 0');
  animation: orbit 13s -1.6s linear infinite reverse;
  stroke: white;
  filter: drop-shadow(0 0 5px white);
}
@keyframes orbit {
  to {
    offset-distance: 100%;
  }
}
@keyframes draw {
  from {
    stroke-dashoffset: 3100;
  }
  to {
    stroke-dashoffset: 0;
  }
}
@media (pointer:coarse), (max-width:760px) {
  .glow,.ember,.satellite {filter:none}
  .glow {stroke-width:9;opacity:.16}
  .ember {r:7px}
  .ember,.satellite {animation-play-state:paused}
  ellipse {animation:none}
  svg {animation:open-ring .65s ease-out backwards}
}
@keyframes open-ring {
  from {opacity:0;transform:scaleX(.5)}
}
</style>
