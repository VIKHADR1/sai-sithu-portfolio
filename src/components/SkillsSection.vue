<script setup lang="ts">
import { ref } from 'vue'
import { ArrowDownRight } from '@lucide/vue'
import { skills, stack, numberLabel } from '@/data/portfolio'
const selected = ref(0)
</script>
<template>
  <section id="skills" class="panel section">
    <div class="container">
      <div class="section-head" data-orbit="left">
        <span class="label">04 /</span>
        <h2>Skills</h2>
      </div>
      <div class="skill-set">
        <div class="diagram" aria-hidden="true" data-orbit="left">
          <div class="layers">
            <div
              v-for="(skill, i) in skills"
              :key="skill.title"
              class="sheet"
              :class="{ highlight: i === selected }"
              :style="{ '--z': (2 - i) * 50 + 'px' }"
            >
              <span class="label">{{ numberLabel(i + 1) }}</span>
            </div>
          </div>
        </div>
        <div class="list">
          <div
            v-for="(skill, i) in skills"
            :key="skill.title"
            class="skill"
            data-orbit="right"
            :style="{ '--radius': 53 + i * 4 + 'vw', '--follow': i * 0.13 }"
          >
            <button
              :aria-expanded="selected === i"
              :aria-controls="'skill-' + i"
              @click="selected = selected === i ? -1 : i"
            >
              <span class="label">{{ numberLabel(i + 1) }}</span
              >{{ skill.title }}<ArrowDownRight :size="24" />
            </button>
            <div
              class="details"
              :id="'skill-' + i"
              :aria-hidden="selected !== i"
              :class="{ open: i === selected }"
            >
              <div>
                <p>{{ skill.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="stack" data-orbit>
        <h3 class="label">Tech stack</h3>
        <ul>
          <li v-for="tech in stack" :key="tech">{{ tech }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
<style scoped>
.skill-set {
  display: grid;
  grid-template-columns: 40% 56%;
  justify-content: space-between;
  align-items: center;
}
.skill {
  border-bottom: 1px solid var(--line);
}
.skill:first-child {
  border-top: 1px solid var(--line);
}
button {
  width: 100%;
  display: flex;
  align-items: center;
  text-align: left;
  font-family: var(--display);
  font-size: clamp(21px, min(2.3vw, 3.65svh), 42px);
  line-height: 1.1;
  letter-spacing: -0.012em;
  font-weight: 400;
  gap: 24px;
  padding-block: min(1.9svh, 22px);
  transition: color 0.25s;
}
button .label {
  color: #858585;
  letter-spacing: 0;
}
button:hover,
button[aria-expanded='true'] .label {
  color: var(--accent);
}
button svg {
  margin-left: auto;
  transition: transform 0.4s;
}
button[aria-expanded='true'] svg {
  transform: rotate(-90deg);
  color: var(--accent);
}
.details {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 0.35s,
    opacity 0.45s;
}
.details > div {
  overflow: hidden;
}
.open {
  grid-template-rows: 1fr;
  opacity: 1;
}
.details p {
  padding: 0 6% 1.8svh 40px;
  color: var(--muted);
  max-width: 42em;
  font-size: clamp(16px, 1.15vw, 20px);
}
.diagram {
  display: grid;
  place-items: center;
  perspective: 1100px;
  height: 40svh;
}
.layers {
  position: relative;
  width: min(21vw, 30svh, 315px);
  aspect-ratio: 1;
  transform: rotateX(61deg) rotateZ(42deg);
  transform-style: preserve-3d;
  animation: drift 10s ease-in-out infinite;
}
.sheet {
  position: absolute;
  inset: 0;
  border: 1px solid #aaa;
  border-radius: 10px;
  background:
    linear-gradient(#ffffff18 1px, transparent 1px),
    linear-gradient(90deg, #ffffff18 1px, transparent 1px), #101010de;
  background-size: 10% 10%;
  transform: translateZ(var(--z));
  transition:
    transform 0.5s,
    border-color 0.4s,
    box-shadow 0.45s;
}
.sheet span {
  position: absolute;
  bottom: 6%;
  left: 6%;
}
.highlight {
  transform: translateZ(var(--z)) translate(-8%, 8%);
  background-color: #ff5627da;
  border-color: #ffc9a9;
  box-shadow:
    0 0 42px #ff592938,
    inset 0 0 35px #ffcca366;
}
@keyframes drift {
  50% {
    transform: translateX(-14px) rotateX(56deg) rotateZ(55deg);
  }
}
.stack {
  display: flex;
  margin-top: 4svh;
  gap: 4vw;
}
.stack h3 {
  flex: none;
  color: var(--accent);
  padding-top: 4px;
}
ul {
  display: flex;
  gap: 12px 26px;
  flex-wrap: wrap;
  list-style: none;
  color: var(--muted);
  font: 14px/1.6 var(--body);
}
li {
  transition:
    color 0.3s,
    transform 0.3s;
}
li:hover {
  color: var(--accent);
  transform: translateY(-3px);
}
@media (max-width: 800px) {
  .skill-set,
  .stack {
    display: block;
  }
  .stack {
    margin-top: 3svh;
  }
  .stack h3 {
    margin-bottom: 14px;
  }
  .diagram {
    display: none;
  }
  button {
    gap: 14px;
    padding-block: 1.9svh;
  }
  .details p {
    padding-left: 29px;
  }
}

.diagram {
  --radius: 54vw;
  --follow: 0.6;
  --depth-factor: 0.7;
  --yaw: 27deg;
}
.stack {
  --radius: 73vw;
  --depth-factor: 1.5;
}
@media (max-height: 800px), (max-width: 900px) {
  ul {
    gap: 6px 15px;
    font-size: 12px;
  }
  .section-head {
    margin-bottom: 3svh;
  }
  .details p {
    font-size: 14px;
    line-height: 1.4;
  }
}
@media (max-width: 760px) {
  button {
    font-size: clamp(18px, 5.2vw, 25px);
  }
  .skill button {
    gap: 12px;
  }
  .stack h3 {
    margin-bottom: 10px;
  }
  ul {
    gap: 5px 12px;
  }
}
@media (max-height: 675px) {
  button {
    padding-block: 1.35svh;
    font-size: clamp(16px, 3.4svh, 21px);
  }
  button svg {
    width: 18px;
    height: 18px;
  }
  .details p {
    font-size: 13px;
  }
  .stack ul {
    font-size: 11px;
    gap: 4px 10px;
  }
}
@media (orientation: landscape) and (max-height: 560px) {
  .container {
    display: grid;
    grid-template-columns: 38% 57%;
    gap: 4.5%;
    align-items: center;
  }
  .section-head {
    grid-area: 1/1;
    align-self: start;
  }
  .stack {
    display: block;
    grid-area: 1/1;
    margin-top: 11svh;
  }
  .stack h3 {
    margin: 0 0 8px;
  }
  .skill-set {
    display: block;
    grid-area: 1/2;
  }
  .diagram {
    display: none;
  }
  .details p {
    font-size: 12px;
    padding-left: 22px;
  }
  button {
    gap: 9px;
  }
}
@media (max-height: 605px) {
  .skill button {
    padding-block: 1svh;
  }
  .stack {
    margin-top: 1.5svh;
  }
  .stack h3 {
    margin-bottom: 4px;
  }
  .details p {
    padding-bottom: 1svh;
  }
}
@media (orientation: landscape) and (max-height: 510px) {
  .stack {
    margin-top: 10svh;
  }
  .details p {
    font-size: 11px;
  }
}
</style>
