<script setup lang="ts">
import AppFooter from './AppFooter.vue'
import { profile } from '@/data/portfolio'
import { Mail, Phone } from '@lucide/vue'
</script>
<template>
  <section id="contact" class="section panel">
    <div class="container">
      <div class="section-head" data-orbit="left">
        <span class="label">06 /</span>
        <h2>Contact</h2>
      </div>
      <p data-orbit="left" class="label status">Open to web developer opportunities</p>
      <h3 data-orbit>Let’s work together<span>.</span></h3>
      <div class="links">
        <a data-orbit="left" :href="'mailto:' + profile.email" aria-label="Send an email"
          ><Mail
        /></a>
        <a data-orbit="left" :href="'tel:' + profile.phone" aria-label="Call by phone"><Phone /></a>
        <a
          data-orbit="left"
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.41-4.04-1.41-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.43 11.43 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"
            />
          </svg>
        </a>
        <span data-orbit="right">{{ profile.location }}</span>
      </div>
      <AppFooter data-orbit />
    </div>
  </section>
</template>
<style scoped>
.status {
  color: var(--muted);
  margin-top: 4svh;
}
h3 {
  font-size: clamp(62px, min(12vw, 19svh), 196px);
  margin: 0.125em 0 0.35em;
  --radius: 55vw;
  --depth-factor: 0.85;
  --yaw: 32deg;
}
h3 span {
  color: var(--accent);
}
.links {
  display: flex;
  align-items: center;
  gap: clamp(20px, 3.3vw, 75px);
  --radius: 62vw;
}
.links a:first-child {
  --radius: 66vw;
  --anchor: min(41vw, 655px);
}
.links a:nth-child(2) {
  --radius: 64vw;
  --anchor: min(32vw, 514px);
}
.links a:nth-child(3) {
  --anchor: min(22vw, 365px);
}
footer {
  --radius: 70vw;
  --depth-factor: 1.5;
}
.links span {
  --anchor: max(-40vw, -635px);
  margin-left: auto;
  color: var(--muted);
  font-size: clamp(16px, 1.6vw, 24px);
}
.links a {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(54px, 6.2vw, 110px);
  aspect-ratio: 1;
  transition:
    transform 0.4s,
    color 0.35s;
}
.links a::before {
  content: '';
  inset: 0;
  position: absolute;
  border: 1px solid var(--line);
  border-radius: 50%;
  transition:
    transform 0.5s,
    background 0.35s;
  z-index: -1;
}
.links svg {
  width: 47%;
  height: auto;
  stroke-width: 1.4;
  animation: lift 3.6s ease-in-out infinite;
}
.links a:nth-child(2) svg {
  animation-delay: -1.2s;
}
.links a:nth-child(3) svg {
  animation-delay: -2.4s;
}
.links a:hover {
  transform: translateY(-6px) rotate(-9deg);
  color: #090909;
}
.links a:hover::before {
  transform: scale(1.13);
  background: var(--accent);
}
.links a:active {
  transform: scale(0.88);
}
@keyframes lift {
  50% {
    translate: 0 -10%;
  }
}
@media (max-width: 650px) {
  h3 {
    font-size: min(20vw, 13svh);
    max-width: 7em;
    margin: 0.3em 0 0.5em;
  }
  .links {
    flex-wrap: wrap;
  }
  .links span {
    flex-basis: 100%;
  }
  .status {
    margin-top: 1svh;
    font-size: 11px;
  }
}
@media (orientation: landscape) and (max-height: 520px) {
  h3 {
    font-size: 14svh;
    max-width: 100%;
    margin: 0.1em 0 0.22em;
  }
  .links a {
    width: 12svh;
  }
  .links span {
    flex-basis: auto;
  }
  .status {
    margin: 0;
  }
  footer {
    margin-top: 3svh;
  }
}
@media (max-width: 650px) {
  .links a:first-child {
    --anchor: 37vw;
  }
  .links a:nth-child(2) {
    --anchor: 18vw;
  }
  .links a:nth-child(3) {
    --anchor: 0vw;
  }
  .links span {
    --anchor: 0vw;
  }
}
</style>
