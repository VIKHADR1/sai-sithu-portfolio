<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { profile } from '@/data/portfolio'
</script>
<template>
  <section id="about" class="panel section" aria-label="About me">
    <div class="container">
      <figure data-orbit="left">
        <div class="frame">
          <img
            :src="profile.avatar"
            :alt="profile.name"
            width="1086"
            height="1448"
            loading="lazy"
          />
        </div>
      </figure>
      <div class="intro">
        <p class="label" data-orbit="right">05 &nbsp;/&nbsp; About me</p>
        <h2 data-orbit="right">{{ profile.name }}<span>.</span></h2>
        <p class="role" data-orbit="right">{{ profile.title }}</p>
      </div>
      <div class="bio">
        <p data-orbit="right" v-for="text in profile.summary" :key="text">{{ text }}</p>
        <a data-orbit="right" href="#education" class="text-link"
          >Education & interests <ArrowRight :size="19"
        /></a>
      </div>
    </div>
  </section>
</template>
<style scoped>
.container {
  display: grid;
  grid-template-columns: 40% 53%;
  justify-content: space-between;
}
figure {
  grid-row: 1/3;
  align-self: center;
  position: relative;
  perspective: 1100px;
  width: min(95%, 48svh);
  margin-inline: auto;
  --radius: 54vw;
  --follow: 0.7;
  --depth-factor: 0.82;
  --yaw: 49deg;
  transform: rotate(-2deg);
}
.frame {
  position: relative;
  transform: rotateY(8deg);
  background: #191919;
  animation: float-photo 7s ease-in-out infinite;
  transition: transform 0.45s;
  overflow: hidden;
}
@keyframes float-photo {
  0%,
  100% {
    translate: 0 0;
    rotate: 0deg;
  }
  50% {
    translate: 0 -1.45svh;
    rotate: 2deg;
  }
}
img {
  width: 100%;
  height: auto;
  transform: scale(1.035);
  translate: calc(var(--travel) * 4%) 0;
  transition: transform 0.8s cubic-bezier(0.18, 0.74, 0.22, 1);
}
figure:hover .frame {
  transform: rotateY(0);
}
figure:hover img {
  transform: scale(1.095);
}
.intro {
  align-self: end;
  --radius: 69vw;
}
.intro h2 {
  --radius: 57vw;
  --depth-factor: 0.75;
  --yaw: 24deg;
}
.role {
  --radius: 64vw;
}
.label,
h2 span,
.text-link svg {
  color: var(--accent);
}
h2 {
  margin: clamp(10px, 2svh, 23px) 0 0.17em;
  font-size: clamp(40px, min(5.9vw, 9svh), 110px);
  letter-spacing: -0.012em;
}
.role {
  font-size: clamp(16px, 1.45vw, 25px);
  letter-spacing: -0.012em;
  font-weight: 400;
}
.bio {
  --radius: 72vw;
  color: #c4c4c4;
  max-width: 42em;
  font-size: clamp(15px, min(1.32vw, 2.25svh), 23px);
}
.bio p:nth-child(1) {
  --radius: 58vw;
  --yaw: 28deg;
  --follow: 0.06;
}
.bio p:nth-child(2) {
  --radius: 63vw;
  --depth-factor: 1.24;
}
.bio p:nth-child(3) {
  --radius: 68vw;
  --depth-factor: 1.45;
  --follow: 0.53;
}
.bio p {
  margin-top: clamp(12px, 2svh, 24px);
}
.text-link {
  --anchor: -6vw;
  margin-top: clamp(17px, 3.5svh, 42px);
  gap: 12px;
  color: var(--text);
}
.text-link:hover {
  color: var(--accent);
}
.text-link:hover svg {
  transform: translateX(5px);
}
@media (orientation: portrait) and (max-width: 850px) {
  .container figure {
    --anchor: 31vw;
  }
  .intro [data-orbit] {
    --anchor: -17vw;
  }
  .bio .text-link {
    --anchor: 24vw;
  }
  .container {
    grid-template-columns: 31% 62%;
    align-items: center;
    row-gap: clamp(15px, 3.6svh, 46px);
  }
  figure {
    grid-row: auto;
    width: 100%;
  }
  .intro {
    align-self: center;
  }
  h2 {
    font-size: clamp(29px, 8.9vw, 68px);
    margin-block: 10px;
  }
  .role {
    font-size: clamp(13px, 3.4vw, 21px);
    line-height: 1.35;
  }
  .bio {
    grid-column: 1/-1;
    font-size: clamp(14px, min(2.04svh, 4.1vw), 21px);
  }
  .bio p {
    line-height: 1.48;
  }
  .bio p:first-child {
    margin-top: 0;
  }
}
@media (max-height: 700px) {
  .bio {
    font-size: clamp(13px, 2.2svh, 15px);
  }
  .bio p {
    line-height: 1.4;
    margin-top: 10px;
  }
  .text-link {
    font-size: 14px;
    margin-top: 14px;
  }
}
@media (orientation: landscape) and (max-height: 560px) {
  .container {
    grid-template-columns: 28% 68%;
  }
  .label {
    font-size: 10px;
  }
  h2 {
    font-size: clamp(23px, 6.5svh, 34px);
    margin: 4px 0;
  }
  .role {
    font-size: 13px;
  }
  .bio {
    font-size: clamp(11.5px, 2.85svh, 14px);
    max-width: unset;
  }
  .bio p {
    margin-top: 6px;
    line-height: 1.3;
  }
  .text-link {
    font-size: 12px;
    margin-top: 10px;
  }
}
@media (orientation: portrait) and (max-height: 610px) {
  .container {
    row-gap: 10px;
  }
  .bio p {
    margin-top: 7px;
    line-height: 1.32;
  }
  .text-link {
    margin-top: 10px;
  }
}
@media (orientation: landscape) and (max-height: 355px) {
  .container {
    grid-template-columns: 24% 73%;
  }
  .bio p {
    line-height: 1.2;
    margin-top: 4px;
  }
  .text-link {
    margin-top: 5px;
  }
}
</style>
