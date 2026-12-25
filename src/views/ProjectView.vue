<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, ArrowUpRight, ArrowRight, Pause, Play } from '@lucide/vue'
import { projects, numberLabel } from '@/data/portfolio'
import { caseStudies } from '@/data/caseStudies'
import { calm, toggleMotion } from '@/motion'
import ProjectObject from '@/components/ProjectObject.vue'

const route = useRoute()
const index = computed(() => projects.findIndex((p) => p.id === route.params.id))
const project = computed(() => projects[index.value]!)
const study = computed(() => caseStudies[project.value.id])
const next = computed(() => projects[(index.value + 1) % projects.length]!)
const page = ref<HTMLElement>()
watch(
  index,
  () => {
    if (page.value) page.value.scrollTop = 0
  },
  { flush: 'post' },
)

// Observe individual rows so long mobile chapters unfold as they are read.
watch(
  [page, index, calm],
  ([root, , paused], _, cleanup) => {
    if (!root || paused || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue
          observer.unobserve(target)
          target.classList.add('revealed')
        }
      },
      { root, rootMargin: '0px 0px -4% 0px' },
    )
    root.querySelectorAll('.chapter, .chapter p, li, dl > div, .next').forEach((el) => {
      if (!el.classList.contains('revealed')) observer.observe(el)
    })
    cleanup(() => observer.disconnect())
  },
  { flush: 'post' },
)
</script>
<template>
  <main ref="page" class="case-page" v-if="project" tabindex="-1">
    <header>
      <RouterLink class="text-link" :to="'/#' + project.id"
        ><ArrowLeft :size="19" /> Back to projects</RouterLink
      >
      <button @click="toggleMotion" :aria-label="calm ? 'Enable animations' : 'Pause animations'">
        <Play v-if="calm" :size="17" /><Pause v-else :size="17" />
      </button>
    </header>
    <article class="container" :key="project.id">
      <section class="lead">
        <div>
          <div class="label">
            Project {{ numberLabel(index + 1) }} &nbsp; / &nbsp; {{ project.type }}
          </div>
          <h1>{{ project.title }}<span>.</span></h1>
          <p>{{ project.description }}</p>
          <div class="actions">
            <a class="button primary" :href="project.site" target="_blank" rel="noopener noreferrer"
              >Live site <ArrowUpRight :size="19"
            /></a>
            <a class="text-link" :href="project.repo" target="_blank" rel="noopener noreferrer"
              >GitHub repository <ArrowUpRight :size="18"
            /></a>
          </div>
        </div>
        <ProjectObject class="art" :project="project" />
      </section>
      <section class="chapter">
        <h2>System design</h2>
        <div>
          <h3>{{ study.decision }}</h3>
          <p>{{ study.design }}</p>
        </div>
      </section>
      <section class="chapter pipeline">
        <h2>Architecture</h2>
        <ol>
          <li v-for="([stage, desc], i) in study.architecture" :key="stage">
            <div class="label">
              {{ numberLabel(i + 1)
              }}<ArrowRight v-if="i < study.architecture.length - 1" :size="19" />
            </div>
            <h3>{{ stage }}</h3>
            <p>{{ desc }}</p>
          </li>
        </ol>
      </section>
      <section class="chapter">
        <h2>{{ project.id === 'posture-pal' ? 'Data & privacy' : 'Database design' }}</h2>
        <div>
          <p>{{ study.storage }}</p>
          <dl>
            <div v-for="[entity, desc] in study.records" :key="entity">
              <dt>{{ entity }}</dt>
              <dd>{{ desc }}</dd>
            </div>
          </dl>
        </div>
      </section>
      <section class="chapter">
        <h2>Tech stack</h2>
        <dl>
          <div v-for="[layer, tools] in study.stack" :key="layer">
            <dt>{{ layer }}</dt>
            <dd>{{ tools }}</dd>
          </div>
        </dl>
      </section>
      <RouterLink class="next" :to="'/projects/' + next.id"
        ><span class="label">Next project</span>{{ next.title }}<ArrowRight
      /></RouterLink>
    </article>
  </main>
</template>
<style scoped>
.case-page {
  height: 100dvh;
  overflow-y: auto;
  overflow-x: hidden;
  background: radial-gradient(ellipse at 75% 20%, #1b1918, transparent 54%) fixed;
}
header {
  position: sticky;
  top: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(#090909 5%, #090909e8 70%, transparent);
  padding: 1.5rem var(--edge) 2rem;
}
header .text-link,
.actions .text-link {
  font-size: 1.12rem;
}
button {
  padding: 10px;
  transition: color 0.25s;
}
button:hover {
  color: var(--accent);
}
.container {
  max-width: 1320px;
  font-size: clamp(18px, 1.5vw, 24px);
  --ease: cubic-bezier(0.18, 0.82, 0.24, 1);
}
.lead {
  display: grid;
  grid-template-columns: 50% 47%;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6svh;
  min-height: 63svh;
}
.art {
  max-width: 70svh;
  justify-self: center;
}
.label,
h1 span {
  color: var(--accent);
}
h1 {
  font-size: clamp(76px, 10vw, 154px);
  margin: 0.05em 0 0.2em;
}
p,
dd {
  color: #c5c3c0;
  max-width: 64ch;
}
.lead p {
  max-width: 28em;
}
.actions {
  display: flex;
  gap: 1.4em;
  align-items: center;
  margin-top: 1.65em;
}
.button {
  font-size: 1.1rem;
  font-weight: 500;
}
.chapter,
.next {
  border-top: 1px solid var(--line);
  padding: clamp(36px, 8svh, 110px) 0;
}
.chapter {
  display: grid;
  grid-template-columns: 30% 66%;
  justify-content: space-between;
  align-items: start;
}
h2 {
  font-size: clamp(40px, 4vw, 68px);
}
h3 {
  font-size: clamp(29px, 3vw, 52px);
  margin-bottom: 0.5em;
}
.pipeline {
  display: block;
}
ol {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5vw;
  margin: 2em 0 0;
  list-style: none;
  padding: 0;
}
li .label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.25em;
  align-items: center;
  min-height: 20px;
}
li {
  transition: translate 0.35s;
}
li:hover {
  translate: 0 -5px;
}
dl,
dd {
  margin: 0;
}
p + dl {
  margin-top: 1em;
}
dl div {
  display: grid;
  grid-template-columns: 31% 65%;
  align-items: baseline;
  gap: 4%;
  line-height: 1.5;
  padding: 0.9em 0;
}
dl div + div {
  border-top: 1px solid #ffffff1c;
}
dt {
  color: var(--text);
}
.next {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.35em;
  font: 300 clamp(48px, 7vw, 108px)/1.12 var(--display);
}
.next .label {
  width: 100%;
}
.next svg {
  width: 0.8em;
  height: auto;
  stroke-width: 1;
  transition:
    transform 0.35s,
    color 0.35s;
}
.next:hover svg {
  transform: translateX(20%);
  color: var(--accent);
}
/* The sculpture and headline arrive from opposite sides of the same orbit. */
.lead .label,
.lead p,
.actions > * {
  animation: arrive 0.62s var(--ease) backwards;
}
.lead h1 {
  animation: unfold 0.85s var(--ease) 0.08s backwards;
  transform-origin: left bottom;
}
h1 span {
  display: inline-block;
  animation: land 0.58s 0.56s backwards;
}
.lead p {
  animation-delay: 0.21s;
}
.actions > :first-child {
  animation-delay: 0.31s;
}
.actions > :last-child {
  animation-delay: 0.4s;
}
.art {
  animation: orbit-in 1.05s var(--ease) backwards;
}
.chapter,
.next {
  position: relative;
}
.chapter::before,
.next::before {
  content: '';
  position: absolute;
  inset: -1px 0 auto;
  height: 1px;
  background: linear-gradient(90deg, var(--accent), #ff592933);
  transform-origin: left;
  opacity: 0;
}
.revealed::before {
  animation: trace 1.25s var(--ease);
}
.revealed > h2,
.revealed > div > h3,
.next.revealed {
  animation: unfold 0.75s var(--ease) backwards;
  transform-origin: left bottom;
}
p.revealed,
dl > .revealed,
li.revealed {
  animation: arrive 0.62s var(--ease) 0.08s backwards;
}
li.revealed:nth-child(2) {
  animation-delay: 0.19s;
}
li.revealed:nth-child(3) {
  animation-delay: 0.3s;
}
li.revealed svg {
  animation: send 0.9s var(--ease) 0.4s 2;
}
li.revealed:nth-child(2) svg {
  animation-delay: 0.65s;
}
dt,
li h3,
.next .label,
button svg,
header a svg {
  transition:
    color 0.3s,
    translate 0.35s,
    rotate 0.4s;
}
dl div:hover dt,
li:hover h3 {
  color: var(--accent);
  translate: 5px 0;
}
header a:hover svg {
  translate: -5px 0;
}
button:hover svg {
  rotate: 12deg;
}
.next:hover .label {
  translate: 12px 0;
}
.next:active svg {
  transform: translateX(45%) scale(0.85);
}
@supports (animation-timeline: scroll()) {
  html:not([data-calm]) header::before {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    height: 2px;
    background: var(--accent);
    transform-origin: left;
    animation: read-progress linear both;
    animation-timeline: scroll(nearest block);
  }
}
@keyframes read-progress {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}
@keyframes send {
  45% {
    transform: translateX(8px);
    opacity: 0.3;
  }
  46% {
    transform: translateX(-8px);
    opacity: 0;
  }
}
@keyframes trace {
  from {
    transform: scaleX(0);
    opacity: 1;
  }
  60% {
    transform: scaleX(1);
    opacity: 0.75;
  }
  to {
    opacity: 0;
  }
}
@keyframes orbit-in {
  from {
    opacity: 0;
    transform: translateX(12%) scale(0.72) rotate(14deg);
  }
  70% {
    opacity: 1;
    transform: scale(1.025) rotate(-2deg);
  }
}
@keyframes unfold {
  from {
    opacity: 0;
    transform: perspective(850px) translateX(-18px) rotateX(42deg);
  }
}
@keyframes land {
  from {
    opacity: 0;
    transform: translateY(-0.6em);
  }
  55% {
    transform: translateY(0);
  }
  75% {
    transform: translateY(-0.12em);
  }
}
@keyframes arrive {
  from {
    opacity: 0;
    transform: translateY(1.5em);
  }
}
@media (max-width: 760px) {
  header {
    padding-block: 12px 20px;
  }
  .lead {
    display: flex;
    flex-direction: column-reverse;
    gap: 20px;
    align-items: start;
  }
  .art {
    width: min(74vw, 38svh);
    align-self: center;
  }
  .chapter,
  ol,
  dl div {
    grid-template-columns: 1fr;
    gap: 22px;
  }
  dl div {
    gap: 6px;
  }
  h1 {
    font-size: 18vw;
  }
  .actions {
    gap: 1em;
  }
  .actions .text-link,
  .actions .button {
    font-size: 16px;
  }
  .actions .button {
    padding-inline: 16px;
    gap: 8px;
  }
  li .label {
    margin-bottom: 10px;
    justify-content: start;
    gap: 10px;
  }
  li svg {
    rotate: 90deg;
  }
  ol {
    gap: 28px;
  }
}
</style>
