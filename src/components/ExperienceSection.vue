<script setup lang="ts">
import { ref } from 'vue'
import { experience } from '@/data/portfolio'
const selected = ref(0)
</script>
<template>
  <section id="experience" class="panel section">
    <div class="container">
      <div class="section-head" data-orbit="left">
        <span class="label">03 /</span>
        <h2>Experience</h2>
      </div>
      <div class="jobs">
        <div class="timeline">
          <button
            v-for="(job, i) in experience"
            data-orbit="left"
            :key="job.company"
            :aria-pressed="selected === i"
            @click="selected = i"
          >
            <span class="label">{{ job.period }}</span
            ><strong>{{ job.company }}</strong>
            <span class="role">{{ job.role }}</span>
          </button>
        </div>
        <div class="highlights" aria-live="polite">
          <ul :key="selected">
            <li
              data-orbit="right"
              v-for="(point, i) in experience[selected]?.highlights"
              :key="point"
              :style="{
                '--radius': 56 + i * 4 + 'vw',
                '--follow': i * 0.14,
                animationDelay: i * 0.055 + 's',
              }"
            >
              {{ point }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.jobs {
  display: grid;
  grid-template-columns: 42% 51%;
  justify-content: space-between;
  align-items: center;

  padding-top: 4svh;
}
.timeline {
  display: grid;
  gap: 2.8svh;
}
button {
  text-align: left;
  color: var(--muted);
  border-left: 2px solid var(--line);
  padding: 1.6svh 2vw;
  transition:
    color 0.25s,
    border-color 0.3s,
    transform 0.4s;
}
button:hover,
button[aria-pressed='true'] {
  color: white;
  border-color: var(--accent);
  transform: translateX(6px);
}
button[aria-pressed='true'] .label {
  color: var(--accent);
}
strong {
  font-family: var(--display);
  font-weight: 300;
  display: block;
  font-size: clamp(32px, min(4.4vw, 6.5svh), 80px);
  line-height: 1.1;
  margin: 0.26em 0 0.19em;
  letter-spacing: -0.012em;
}
.role {
  font-size: clamp(16px, 1.41vw, 24px);
  letter-spacing: -0.012em;
}
button:first-child {
  --radius: 54vw;
  --depth-factor: 0.82;
}
button:last-child {
  --radius: 63vw;
  --depth-factor: 1.3;
}
ul {
  list-style: none;
  display: grid;
  gap: clamp(12px, 2svh, 28px);
  font-size: clamp(15px, 1.2vw, 22px);
  line-height: 1.52;
  color: #dadada;
}
li {
  display: flex;
  gap: 14px;
  animation: slide 0.45s ease-out backwards;
}
li::before {
  content: '↳';
  color: var(--accent);
  font-family: var(--body);
}
@keyframes slide {
  from {
    transform: translateX(45px);
    opacity: 0;
  }
}
@media (max-width: 800px) and (orientation: portrait) {
  .jobs {
    display: block;
    border: 0;
    padding: 0;
  }
  .timeline button:first-child {
    --anchor: 24vw;
  }
  .timeline button:last-child {
    --anchor: -24vw;
  }
  .timeline {
    grid-template-columns: 1fr 1fr;
    align-items: start;
    gap: 3vw;
  }
  button {
    padding: 14px 0;
    border-left: none;
    border-top: 2px solid var(--line);
  }
  button:hover,
  button[aria-pressed='true'] {
    transform: none;
  }
  strong {
    font-size: clamp(19px, 5.45vw, 36px);
    margin: 10px 0 5px;
  }
  button .label {
    font-size: clamp(9px, 2.44vw, 14px);
    letter-spacing: 0;
  }
  .role {
    font-size: clamp(13px, 3.4vw, 17px);
  }
  .highlights {
    margin-top: 3svh;
    min-height: 38svh;
  }
  ul {
    font-size: clamp(14px, 3.7vw, 18px);
    line-height: 1.42;
  }
}
@media (max-height: 665px) {
  .section-head {
    margin-bottom: 2.5svh;
  }
  .jobs {
    padding-top: 2svh;
  }
  ul {
    font-size: 13px;
    gap: 1.3svh;
    line-height: 1.32;
  }
  li {
    gap: 9px;
  }
  .highlights {
    margin-top: 1.5svh;
  }
  button {
    padding-block: 6px;
  }
}
@media (orientation: landscape) and (max-height: 510px) {
  .jobs {
    grid-template-columns: 37% 60%;
  }
  strong {
    font-size: clamp(21px, 3.4vw, 32px);
  }
  .role {
    font-size: 13px;
  }
  .label {
    font-size: 10px;
  }
  ul {
    font-size: 12px;
    line-height: 1.24;
  }
}
</style>
