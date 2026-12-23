<script setup lang="ts">
import { ArrowUpRight, ArrowRight } from '@lucide/vue'
import { numberLabel, projects } from '@/data/portfolio'
import ProjectObject from './ProjectObject.vue'
</script>
<template>
  <section class="projects" aria-label="Projects">
    <article
      v-for="(project, i) in projects"
      :key="project.id"
      :id="project.id"
      class="panel section"
      :aria-label="project.title"
    >
      <span v-if="i === 0" id="projects" aria-hidden="true"></span>
      <div class="container">
        <div class="section-head" data-orbit>
          <span class="label">02 /</span>
          <h2>Projects</h2>
          <nav aria-label="Jump to a project">
            <a
              v-for="(entry, index) in projects"
              :key="entry.id"
              :href="'#' + entry.id"
              :aria-label="entry.title"
              :aria-current="index === i ? 'true' : undefined"
            >
              {{ numberLabel(index + 1) }} <span>{{ entry.title }}</span>
            </a>
          </nav>
        </div>
        <div class="case">
          <RouterLink
            class="stage"
            data-orbit="right"
            :to="'/projects/' + project.id"
            :aria-label="'Explore ' + project.title + ' case study'"
          >
            <ProjectObject :project="project" />
          </RouterLink>
          <div class="copy">
            <RouterLink class="overview" :to="'/projects/' + project.id">
              <div class="label type" data-orbit="left">
                {{ numberLabel(i + 1) }} &nbsp;/&nbsp; {{ project.type }}
              </div>
              <h3 data-orbit="left">{{ project.title }}</h3>
              <p data-orbit="left">{{ project.description }}</p>
              <div class="tech" data-orbit="left">{{ project.technologies.join(' · ') }}</div>
            </RouterLink>
            <div class="actions" data-orbit="left">
              <RouterLink class="button primary" :to="'/projects/' + project.id"
                >Case study <ArrowRight :size="18"
              /></RouterLink>
              <a class="text-link" :href="project.site" target="_blank" rel="noopener noreferrer"
                >Live site <ArrowUpRight :size="17"
              /></a>
              <a class="text-link" :href="project.repo" target="_blank" rel="noopener noreferrer"
                >GitHub <ArrowUpRight :size="17"
              /></a>
            </div>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>
<style scoped>
.projects {
  display: contents;
}
#projects {
  position: absolute;
  top: 0;
  left: 0;
}
.section-head {
  --fade-end: 0.51;
  align-items: center;
  margin-bottom: clamp(16px, 2.2svh, 36px);
}
.section-head h2 {
  font-size: clamp(36px, min(4.8vw, 7svh), 88px);
}
nav {
  margin-left: auto;
  display: flex;
  gap: clamp(8px, 2.15vw, 38px);
}
nav a {
  color: var(--muted);
  padding: 0.65em 0;
  transition:
    color 0.25s,
    translate 0.25s;
  font-size: clamp(14px, 1.25vw, 22px);
}
nav a:hover {
  translate: 0 -3px;
  color: var(--text);
}
nav span {
  margin-left: 0.25em;
}
nav [aria-current],
.type {
  color: var(--accent);
}
.case {
  display: grid;
  align-items: center;
  grid-template-columns: 47% 50%;
  justify-content: space-between;
}
.copy {
  grid-area: 1/1;
}
.overview {
  display: block;
}
.type {
  --radius: 68vw;
  --depth-factor: 1.8;
}
h3 {
  --radius: 56vw;
  --yaw: 31deg;
  --depth-factor: 0.84;
}
p {
  --radius: 62vw;
  --yaw: 36deg;
}
.tech {
  --radius: 67vw;
  --depth-factor: 1.35;
}
.actions {
  --follow: 0.48;
  --radius: 64vw;
  --depth-factor: 1.6;
}
h3 {
  font-size: clamp(64px, min(9.15vw, 14svh), 164px);
  margin: 0.11em 0 0.22em;
  transition:
    color 0.34s,
    transform 0.5s;
}
.overview:hover h3,
.case:has(.stage:hover) h3 {
  color: var(--accent);
  transform: translateX(1%);
}
p {
  color: #d5d3d0;
  max-width: 26em;
  font-size: clamp(16px, min(1.6vw, 2.75svh), 27px);
  line-height: 1.45;
}
.tech {
  color: var(--muted);
  font-size: clamp(15px, 1.2vw, 21px);
  margin-top: 1.25em;
}
.actions {
  display: flex;
  gap: clamp(14px, 2.1vw, 42px);
  align-items: center;
  margin-top: clamp(20px, 4svh, 54px);
}
.stage {
  grid-area: 1/2;
  width: min(100%, 64svh);
  justify-self: center;
  --radius: 61vw;
  --follow: 0.64;
  --depth-factor: 0.86;
  --yaw: 12deg;
  transition: transform 0.3s;
}
.stage:active {
  transform: scale(0.93);
}
.stage:focus-visible {
  border-radius: 50%;
}
@media (max-width: 900px) {
  nav span {
    display: none;
  }
  nav a {
    padding: 10px 0.35em;
  }
  .actions {
    gap: 16px;
  }
  .actions .button {
    font-size: 16px;
    padding: 0 16px;
    gap: 10px;
    min-height: 44px;
  }
  .actions .text-link {
    font-size: 15px;
    gap: 4px;
  }
}
@media (orientation: portrait) and (max-width: 1000px) {
  .case {
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }
  .stage {
    align-self: center;
    width: min(82vw, 36svh);
  }
  .section-head {
    margin-bottom: 1svh;
  }
  h3 {
    font-size: min(16vw, 8svh);
    margin: 0.04em 0 0.13em;
  }
  p {
    max-width: 36em;
    font-size: clamp(14px, min(4.32vw, 2.1svh), 22px);
    line-height: 1.35;
  }
  .tech {
    margin-top: 0.72em;
  }
  .actions {
    margin-top: 2.45svh;
  }
}
@media (max-height: 670px) {
  .type {
    font-size: 11px;
  }
  .section-head {
    margin-bottom: 0;
  }
  .section-head h2 {
    font-size: 30px;
  }
  .stage {
    max-width: 58svh;
  }
  h3 {
    font-size: min(10vw, 12svh);
    margin: 0.06em 0 0.1em;
  }
  p {
    line-height: 1.3;
    font-size: clamp(12px, 3.2svh, 15px);
  }
  .tech {
    font-size: 13px;
    margin-top: 7px;
  }
  .actions {
    margin-top: 13px;
    gap: 13px;
  }
  .actions .button {
    min-height: 36px;
    padding-inline: 13px;
    gap: 7px;
    font-size: 14px;
  }
  .actions .text-link {
    font-size: 14px;
    gap: 2px;
  }
}
@media (orientation: portrait) and (max-height: 735px) {
  .stage {
    width: 29svh;
  }
  h3 {
    font-size: 8svh;
  }
  p {
    font-size: clamp(13px, 2.25svh, 16px);
  }
  nav {
    gap: 3px;
  }
}
@media (orientation: landscape) and (max-height: 500px) {
  .case {
    grid-template-columns: 56% 42%;
  }
  .stage {
    width: min(100%, 52svh);
  }
  .section-head h2 {
    font-size: 24px;
  }
  .tech {
    margin-top: 4px;
    font-size: 12px;
  }
  .actions {
    margin-top: 9px;
  }
  h3 {
    font-size: 10svh;
  }
  p {
    max-width: 32em;
  }
}
</style>
