<script setup lang="ts">
import { Gamepad2, Guitar, Waves, Headphones, ArrowLeft } from '@lucide/vue'
import { education, activities } from '@/data/portfolio'
const interests = [
  { icon: Gamepad2, name: 'Gaming' },
  { icon: Guitar, name: 'Playing guitar' },
  { icon: Waves, name: 'Swimming' },
  { icon: Headphones, name: 'Music' },
]
</script>
<template>
  <section class="panel section" id="education" aria-label="Education, activities and interests">
    <div class="container">
      <a data-orbit="left" href="#about" class="text-link"><ArrowLeft :size="17" />About me</a>
      <div class="background">
        <div>
          <h2 data-orbit="left">Education<span>.</span></h2>
          <div data-orbit="left" v-for="item in education" :key="item.degree">
            <h3>{{ item.degree }}</h3>
            <p>{{ item.school }} · {{ item.period }}</p>
          </div>
        </div>
        <div>
          <h2 data-orbit="right">Activities<span>.</span></h2>
          <div data-orbit="right" v-for="item in activities" :key="item.title">
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
        </div>
      </div>
      <div class="interests" data-orbit>
        <h3 class="label">Off the clock</h3>
        <div v-for="interest in interests" :key="interest.name" class="interest">
          <component :is="interest.icon" :size="35" />{{ interest.name }}
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.text-link {
  gap: 10px;
  color: var(--muted);
  margin-bottom: 5svh;
}
.text-link:hover svg {
  transform: translateX(-5px);
}
.background {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7%;
}
.background h2 {
  --radius: 55vw;
  --depth-factor: 0.9;
}
.background > div > div:last-child {
  --radius: 67vw;
  --depth-factor: 1.35;
}
.text-link {
  --radius: 72vw;
  --anchor: min(41vw, 660px);
}
h2 {
  font-size: clamp(38px, min(5.5vw, 8.4svh), 96px);
}
h2 span,
.label,
.text-link svg {
  color: var(--accent);
}
.background h3 {
  font-size: clamp(17px, 1.45vw, 26px);
  margin: clamp(20px, 3.8svh, 44px) 0 7px;
  letter-spacing: -0.012em;
  line-height: 1.3;
}
p {
  color: var(--muted);
  font-size: clamp(15px, 1.2vw, 22px);
  max-width: 34em;
}
.interests {
  --radius: 70vw;
  --yaw: 26deg;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 7svh;
  padding: 4.5svh 0;
  border-block: 1px solid var(--line);
}
.interest {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: clamp(15px, 1.45vw, 25px);
  font-weight: 400;
  letter-spacing: -0.012em;
}
.interest svg {
  color: #bbb;
}
.interest:hover svg,
.interest:active svg {
  color: var(--accent);
  animation: steps 0.72s steps(4) infinite;
}
@keyframes steps {
  25% {
    transform: rotate(-14deg) translateX(-5px);
  }
  75% {
    transform: rotate(12deg) translateX(4px);
  }
}
@media (max-width: 760px) and (orientation: portrait) {
  .background {
    grid-template-columns: 1fr;
    gap: 3.5svh;
  }
  .text-link {
    margin-bottom: 2.5svh;
    font-size: 13px;
  }
  h2 {
    font-size: clamp(28px, 5svh, 46px);
  }
  .background h3 {
    font-size: clamp(14px, 2.05svh, 19px);
    margin: 1.65svh 0 3px;
  }
  p {
    font-size: clamp(13px, 1.7svh, 16px);
    line-height: 1.35;
  }
  .interests {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5svh 8px;
    margin-top: 3.5svh;
    padding-block: 2.5svh;
  }
  .interests h3 {
    grid-column: span 2;
  }
  .interest {
    font-size: 14px;
    gap: 8px;
  }
  .interest svg {
    width: 23px;
    height: 23px;
  }
}
@media (max-height: 680px) {
  .text-link {
    margin-bottom: 2svh;
  }
  .background h3 {
    margin: 1.6svh 0 3px;
    font-size: 14px;
  }
  p {
    font-size: 12px;
    line-height: 1.3;
  }
  h2 {
    font-size: 26px;
  }
  .interests {
    margin-top: 3svh;
    padding-block: 2svh;
  }
  .interest {
    font-size: 13px;
  }
  .interest svg {
    width: 22px;
    height: 22px;
  }
}
@media (max-height: 600px) and (orientation: portrait) {
  .background {
    gap: 14px;
  }
  .background h3 {
    margin-top: 6px;
  }
  .interests {
    margin-top: 12px;
    padding-block: 10px;
    gap: 6px;
  }
  .text-link {
    margin-bottom: 7px;
  }
}
</style>
