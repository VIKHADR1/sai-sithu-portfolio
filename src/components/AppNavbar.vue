<script setup lang="ts">
import { ArrowUpRight, ArrowRight, ArrowLeft, Pause, Play } from '@lucide/vue'
import { navLinks, numberLabel, profile } from '@/data/portfolio'
import { calm, toggleMotion } from '@/motion'

defineProps<{ active: number; first: boolean; last: boolean }>()
defineEmits<{ step: [direction: number] }>()
</script>

<template>
  <header>
    <a class="signature" href="#home"
      ><img src="/mark.svg" alt="" width="37" height="32" />{{ profile.name }}</a
    >
    <div class="controls">
      <a class="text-link github" :href="profile.github" target="_blank" rel="noopener noreferrer"
        >GitHub <ArrowUpRight :size="16"
      /></a>
      <a class="text-link" href="#contact">Let's talk <ArrowUpRight :size="17" /></a>
    </div>
  </header>

  <nav aria-label="Page sections">
    <div class="track">
      <span class="progress" aria-hidden="true" />
      <a
        v-for="(link, i) in navLinks"
        :key="link.id"
        :href="'#' + link.id"
        :class="{ visited: i < active }"
        :aria-current="active === i ? 'location' : undefined"
      >
        <span class="dot" />
        <span class="caption"
          ><span class="number">{{ numberLabel(i + 1) }}</span> {{ link.label }}</span
        >
      </a>
    </div>
    <div class="transport">
      <button class="move" aria-label="Previous panel" :disabled="first" @click="$emit('step', -1)">
        <ArrowLeft :size="18" />
      </button>
      <button
        type="button"
        class="motion"
        :title="calm ? 'Enable animations' : 'Pause animations'"
        :aria-label="calm ? 'Enable animations' : 'Pause animations'"
        @click="toggleMotion"
      >
        <Play v-if="calm" :size="14" fill="currentColor" /><Pause
          v-else
          :size="14"
          fill="currentColor"
        />
      </button>
      <button class="move" aria-label="Next panel" :disabled="last" @click="$emit('step', 1)">
        <ArrowRight :size="18" />
      </button>
    </div>
  </nav>
</template>
<style scoped>
header,
nav {
  position: fixed;
  z-index: 12;
  inset-inline: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--edge);
}
header {
  top: 0;
  height: var(--top);
}
header {
  background: linear-gradient(#08080888, transparent);
}
nav {
  background: linear-gradient(transparent, #080808bb);
}
.signature {
  font-family: var(--display);
}
.signature,
.controls {
  display: flex;
  align-items: center;
}
.signature {
  font-size: clamp(22px, 1.8vw, 32px);
  letter-spacing: -0.012em;
  font-weight: 400;
  gap: 13px;
}
.signature img {
  transition: transform 0.5s;
}
.signature:hover img {
  transform: rotateY(180deg) rotateZ(-12deg);
}
.controls {
  gap: clamp(24px, 2.6vw, 48px);
}
.controls .text-link {
  min-height: 42px;
  gap: 9px;
}
nav {
  bottom: 0;
  height: var(--bottom);
  gap: 3.3vw;
}
.track {
  position: relative;
  flex: 1;
  display: flex;
  justify-content: space-between;
  margin: 0 4px;
}
.track::before,
.progress {
  content: '';
  position: absolute;
  top: 12px;
  height: 1px;
  background: #ffffff42;
  width: 100%;
}
.progress {
  background: var(--accent);
  transform-origin: left;
  transform: scaleX(0);
}
.track a {
  position: relative;
  z-index: 1;
  display: flex;
  height: 45px;
  width: 44px;
  margin-inline: -22px;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  color: #aaa;
  transition: color 0.25s;
}
.dot {
  position: relative;
  width: 7px;
  height: 7px;
  margin-top: 9px;
  flex: none;
  background: #888;
  border-radius: 50%;
  transition:
    background 0.3s,
    box-shadow 0.3s,
    transform 0.3s;
}
.dot::after {
  content: '';
  position: absolute;
  inset: -12px -40px -28px;
}
.track a:last-of-type .dot::after {
  right: -10px;
}
.track a:first-of-type .dot::after {
  left: -10px;
}
.caption {
  display: flex;
  gap: 0.65em;
  align-items: baseline;
  font: 400 clamp(0.92rem, 1.17vw, 1.28rem) var(--body);
  white-space: nowrap;
  transition: transform 0.3s;
}
.number {
  font-size: 0.8em;
  color: #858585;
}
.track a:first-of-type .caption {
  align-self: start;
  margin-left: 18px;
}
.track a:last-of-type .caption {
  align-self: end;
  margin-right: 18px;
}
.track a:hover,
.track [aria-current] {
  color: white;
}
.track a:hover .caption {
  transform: translateY(-3px);
}
.track a:hover .number,
.track [aria-current] .number {
  color: var(--accent);
}
.track a:hover .dot,
.visited .dot,
.track [aria-current] .dot {
  background: var(--accent);
}
.track [aria-current] .dot {
  transform: scale(1.45);
  box-shadow:
    0 0 0 3px #ff59292b,
    0 0 10px #ff592966;
}
.track a:focus-visible {
  outline: none;
}
.track a:focus-visible .caption {
  outline: 1px solid var(--accent);
  outline-offset: 4px;
}
.transport {
  display: flex;
  align-items: center;
  gap: 10px;
}
.move {
  display: grid;
  place-items: center;
  width: 32px;
  height: 36px;
  transition:
    transform 0.25s,
    color 0.25s;
}
.move:hover:enabled {
  color: var(--accent);
  transform: translateX(3px);
}
.move:first-child:hover:enabled {
  transform: translateX(-3px);
}
.move:disabled {
  opacity: 0.26;
  cursor: default;
}
.motion {
  display: grid;
  place-items: center;
  border: 1px solid #ffffff45;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  transition:
    background 0.2s,
    color 0.2s;
}
.motion:hover {
  background: var(--text);
  color: black;
}
@media (max-width: 830px) {
  .transport {
    gap: 4px;
  }
  .move {
    width: 24px;
  }
}
@media (max-width: 760px) {
  .move {
    display: none;
  }
  .signature {
    font-size: 20px;
    gap: 8px;
  }
  .signature img {
    width: 28px;
  }
  .controls .github,
  .number {
    display: none;
  }
  .controls {
    gap: 18px;
  }
  .controls .text-link {
    font-size: 15px;
    min-height: 36px;
    gap: 6px;
  }
  .track {
    margin: 0;
    display: grid;
    grid-template-columns: 0.7fr 1.05fr 1.3fr 0.72fr 0.75fr 0.88fr;
    align-items: center;
  }
  .track::before,
  .progress {
    display: none;
  }
  .track a {
    width: auto;
    margin: 0;
    justify-content: center;
    gap: 7px;
  }
  .track a:first-of-type .caption,
  .track a:last-of-type .caption {
    align-self: auto;
    margin: 0;
  }
  .dot {
    margin: 0;
    width: 5px;
    height: 5px;
  }
  .dot::after {
    display: none;
  }
  .caption {
    font-size: clamp(11px, 3.1vw, 15px);
    letter-spacing: -0.012em;
  }
  .motion {
    width: 28px;
    height: 28px;
  }
  nav {
    padding: 0 3vw;
    gap: 1.6vw;
  }
}
@media (max-height: 560px) {
  .track a {
    height: 36px;
  }
  .controls .text-link {
    min-height: 36px;
  }
  .motion {
    width: 28px;
    height: 28px;
  }
}
@media (max-width: 355px) {
  .controls {
    gap: 10px;
  }
  .signature {
    font-size: 19px;
  }
}
</style>
