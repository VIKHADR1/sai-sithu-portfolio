<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import { useEventListener, useElementVisibility, useNow, useRafFn, useResizeObserver } from '@vueuse/core'
import { ArrowRight, RotateCcw } from '@lucide/vue'
import scan from '@/assets/sai-scan.webp'
import OrbitLines from './OrbitLines.vue'
import HeroName from './HeroName.vue'
import { createPortrait } from './portrait'
import { calm,compact,moving } from '@/motion'

const hero = ref<HTMLElement>()
const scene = ref<HTMLElement>()
const image = ref<HTMLImageElement>()
const canvas = ref<HTMLCanvasElement>()
const visible = useElementVisibility(hero)
const replay = ref(0)
const now = useNow({ interval: 1000 })
const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Bangkok',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})
const time = computed(() => format.format(now.value))
let cloud: ReturnType<typeof createPortrait>
let initialized=false
let worker: Worker|undefined
let start = 0
let pendingTap=false

// On phones, reserve WebGL for an explicit portrait interaction.
async function preparePortrait(){
  const el=canvas.value
  const img=image.value
  if(initialized||!el||!img?.naturalWidth||!visible.value||calm.value)return
  initialized=true
  if(!compact.value){
    cloud=createPortrait(el,img)
    return
  }
  if(!el.transferControlToOffscreen || typeof createImageBitmap==='undefined' || typeof Worker==='undefined')return
  try{
    const bitmap=await createImageBitmap(img,{resizeWidth:480,resizeHeight:480})
    if(!canvas.value){bitmap.close();return}
    const renderer=new Worker(new URL('./portrait.worker.ts', import.meta.url),{type:'module'})
    worker=renderer
    const surface=el.transferControlToOffscreen()
    let pending=false
    renderer.onerror=stopWorker
    renderer.onmessage=({data})=>{
      if(data==='unavailable')return stopWorker()
      if(data==='painted'){pending=false;return}
      cloud={
        render(...args){
          if(pending)return
          pending=true
          renderer.postMessage(args)
        },
        dispose:stopWorker,
      }
      if(pendingTap) scatterPortrait()
    }
    renderer.postMessage({surface,image:bitmap},[surface,bitmap])
  }catch{
    stopWorker()
  }
}
function stopWorker(){
  worker?.terminate()
  worker=undefined
  cloud=undefined
}
let previousPose = ''
let pixels = 480
let lastDraw=0
function measure(){
  if(!canvas.value)return
  const limit=compact.value?480:1460
  pixels=Math.max(1,Math.min(limit,Math.round(canvas.value.clientWidth*devicePixelRatio)))
}
useResizeObserver(canvas,measure)
let burstAt = -Infinity
let px = 0,
  py = 0,
  x = 0,
  y = 0,
  drag = 0,
  angle = 0
let pointer: { id: number; x: number; y:number } | undefined

function intro() {
  if (calm.value) return
  replay.value++
  if(compact.value){
    image.value?.animate([{transform:'scale(.86)',opacity:0},{transform:'none',opacity:1}],{duration:650,easing:'ease-out'})
    return
  }
  start = performance.now()
  resume()
}
function begin(event: PointerEvent) {
  if (calm.value || !event.isPrimary || event.button !== 0) return
  pointer = { id: event.pointerId, x: event.clientX,y:event.clientY }
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
}
function scatterPortrait(){
  if(calm.value || !visible.value || (compact.value && moving.value))return
  if(compact.value && !cloud){
    pendingTap=true
    image.value?.animate([{transform:'none'},{transform:'scale(.94)'},{transform:'none'}],250)
    void preparePortrait()
    return
  }
  pendingTap=false
  burstAt=performance.now()
  resume()
}
watch(moving, active=>{if(active)pendingTap=false})
function activate(event: MouseEvent) {
  if (event.detail === 0) {
    scatterPortrait()
  }
}
function finish(event: PointerEvent) {
  if (event.type === 'pointerup' && pointer && Math.hypot(pointer.x - event.clientX,pointer.y-event.clientY) < 5){
    scatterPortrait()
  }
  drag = 0
  pointer = undefined
}
useEventListener(hero, 'pointermove', (event: PointerEvent) => {
  if (event.pointerType === 'touch') return
  if (pointer?.id === event.pointerId)
    drag = Math.max(-1, Math.min(1, (event.clientX - pointer.x) / 170))
  px = (2 * event.clientX) / innerWidth - 1
  py = (2 * event.clientY) / innerHeight - 1
})
useEventListener(hero, 'pointerleave', () => {
  px = py = 0
})
function frame() {
  if (!scene.value || !image.value || !canvas.value) return
  const t = performance.now()
  const mobile=compact.value
  if(mobile && moving.value){
    start=0
    burstAt=-Infinity
  }
  if(mobile && t-lastDraw<32)return
  lastDraw=t
  const scroll=mobile?0:Math.max(0,-Number(hero.value?.dataset.travel||0))
  const entry = start ? Math.max(0, 1 - (t - start) / 1550) : 0
  const burst = Math.max(0, 1 - Math.abs(t - burstAt - 320) / 520)
  const scatter = Math.max(entry, burst * 0.84, Math.max(0, scroll - 0.15) * 0.8)
  x += (px - x) * 0.065
  y += (py - y) * 0.065
  angle += (drag - angle) * 0.12
  if(!mobile){
  const style = scene.value.style
  style.setProperty('--x', x.toFixed(3))
  style.setProperty('--y', y.toFixed(3))
  style.setProperty('--turn', angle.toFixed(3))
  style.setProperty('--scroll', scroll.toFixed(3))
  style.setProperty('--scatter', scatter.toFixed(3))
  }
  const amount = Math.min(1, scatter * 3 + Math.abs(angle) * 5)
  const pose = [scatter.toFixed(3), angle.toFixed(3), y.toFixed(3), pixels].join(
    ',',
  )
  const particles=cloud
  if (particles && cloud && amount > 0.006 && pose !== previousPose)
    cloud.render(scatter, angle * 0.6 + scatter * 0.5, y * 0.11 * amount,pixels,mobile)
  previousPose = pose
  canvas.value.style.opacity = particles ? String(amount) : '0'
  image.value.style.opacity = String(1 - (particles ? amount : scatter))
  if(mobile && entry===0 && burst===0 && amount<.006)pause()
}
const { pause, resume } = useRafFn(frame, { immediate: false })
watch(
  [visible, calm,compact],
  () => {
    measure()
    if (visible.value && !calm.value && !compact.value) {
      resume()
      void preparePortrait()
    } else pause()
    if ((compact.value || calm.value) && scene.value) {
      pendingTap=false
      scene.value.removeAttribute('style')
      image.value!.style.opacity = '1'
      canvas.value!.style.opacity = '0'
      start = 0
      burstAt = -Infinity
    }
  },
  { immediate: true },
)
onMounted(async () => {
  if(compact.value)return
  const img = image.value!
  if (!calm.value && (!location.hash || location.hash === '#home')) {
    start = performance.now()
    img.style.opacity = '0'
  }
  await img.decode().catch(() => undefined)
  if(!compact.value)void preparePortrait()
})
onUnmounted(() => {
  if(worker)stopWorker()
  else cloud?.dispose()
})
</script>
<template>
  <section id="home" class="panel" ref="hero" aria-label="Introduction">
    <div class="home-plane">
      <div ref="scene" class="scene">
        <div class="hero-track face-track" data-orbit>
          <div class="art">
            <div class="dial" />
            <div class="orbit" :key="'far' + replay"><OrbitLines /></div>
            <div class="portrait">
              <img
                ref="image"
                :src="scan"
                alt=""
                draggable="false"
                width="1254"
                height="1254"
                fetchpriority="high"
              />
              <canvas ref="canvas" aria-hidden="true" @webglcontextlost="cloud = undefined" />
            </div>
            <div class="orbit" :key="'near' + replay"><OrbitLines front /></div>
            <button
              v-if="!calm"
              class="interaction"
              aria-label="Scatter portrait particles"
              @pointerdown="begin"
              @pointerup="finish"
              @pointercancel="finish"
              @click="activate"
            >
              <span class="drag-hint label">Drag to turn</span>
            </button>
          </div>
        </div>
        <div class="hero-track name-track" data-orbit>
          <div class="name"><HeroName :key="replay" /></div>
        </div>
      </div>

      <div class="pitch">
        <p class="status label" data-orbit="left">Available for work</p>
        <p class="role" data-orbit="left">
          Software<br />
          <span class="engineer">Engineer</span><span class="period">.</span>
        </p>
        <p class="summary" data-orbit="left">
          I build full-stack applications, AI tools, and the systems behind them.
        </p>
        <a href="#projects" class="button primary" data-orbit="left"
          >View projects <ArrowRight :size="19"
        /></a>
      </div>

      <div class="location" data-orbit>
        <svg
          viewBox="-24 -24 48 48"
          width="45"
          height="45"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <g transform="rotate(22)">
            <circle r="22" />
            <path d="M-22 0h44 M-19 -11 Q0 -6 19 -11 M-19 11 Q0 6 19 11 M0 -22v44" />
            <ellipse rx="11" ry="22" />
            <ellipse rx="18" ry="22" />
          </g>
        </svg>
        <p>Chiang Rai, TH</p>
        <time>{{ time }} <span>GMT+7</span></time>
      </div>

      <a class="scroll label" data-orbit href="#projects"
        ><span class="wheel" aria-hidden="true" /><b>Scroll to explore</b
        ><b class="swipe">Scroll to explore</b><ArrowRight :size="17"
      /></a>
      <button
        v-if="!calm"
        class="replay"
        data-orbit
        aria-label="Replay intro"
        title="Replay intro"
        @click="intro"
      >
        <RotateCcw :size="16" />
      </button>
    </div>
  </section>
</template>
<style scoped>
#home {
  height: 100%;
  position: relative;
  mix-blend-mode: screen;
  --size: min(44vw, 69svh);
  --center: 44%;
}
.home-plane {
  width: 100%;
  height: 100%;
  position: relative;
}
.hero-track {
  position: absolute;
  inset: 0;
  pointer-events: none !important;
}
.face-track {
  --radius: 48vw;
  --follow: 0.62;
  --depth-factor: 0.74;
  --yaw: 24deg;
}
.name-track {
  --radius: 61vw;
  --follow: 0.12;
  --depth-factor: 1.3;
  --yaw: 38deg;
}
.pitch .role {
  --radius: 51vw;
  --depth-factor: 0.87;
  --yaw: 29deg;
}
.pitch .status {
  --radius: 56vw;
  --fade-end: 0.57;
}
.pitch .button {
  --radius: 52vw;
  --follow: 0.48;
  --fade-end: 0.57;
}
.pitch [data-orbit] {
  --anchor: 35vw;
}
.location,
.replay {
  --anchor: -43vw;
  --fade-end: 0.5;
  --radius: 62vw;
}
.scroll {
  --radius: 67vw;
  --fade-end: 0.46;
}
@media (max-width: 900px) and (min-height: 561px), (max-width: 560px) {
  .pitch [data-orbit] {
    --anchor: 0px;
  }
}
.scene {
  --x: 0;
  --y: 0;
  --scroll: 0;
  --turn: 0;
  position: absolute;
  inset: 0;
  user-select: none;
  pointer-events: none;
}

.art {
  width: var(--size);
  aspect-ratio: 1;
  position: absolute;
  left: 50%;
  top: var(--center);
  transform: translate(-50%, -50%) translate(calc(var(--x) * 9px), calc(var(--y) * 6px))
    scale(calc(1 + var(--scroll) * 0.25));
}
.portrait,
.portrait img,
.dial,
.interaction,
.orbit {
  position: absolute;
  inset: 0;
}
.art {
  mix-blend-mode: screen;
}
/* Occlude the rear half of the orbit along the silhouette of the head. */
.portrait::before {
  content: '';
  position: absolute;
  inset: 0;
  background: #000;
  clip-path: polygon(
    29% 23%,
    34% 28%,
    32.5% 32%,
    34% 39%,
    36% 41%,
    38% 47%,
    40% 49%,
    39% 54%,
    32% 55%,
    29% 66%,
    76% 66%,
    68% 54%,
    62% 51%,
    64% 42%,
    69% 39%,
    71% 30%,
    68% 22%,
    53% 9%,
    36% 13%
  );
  opacity: calc(1 - var(--scatter, 0));
}
.portrait img,
.portrait canvas {
  mix-blend-mode: screen;
}


.portrait img {
  width: 100%;
  height: 100%;
  animation: focus 1.3s ease-out both;
}
.portrait canvas {
  width: 165%;
  height: 165%;
  position: absolute;
  left: -32.5%;
  top: -32.5%;
  opacity: 0;
}
.interaction {
  inset: 3% 19% 26%;
  border-radius: 50%;
  pointer-events: auto;
  touch-action: pan-x pinch-zoom;
  cursor: grab;
}
.interaction:active {
  cursor: grabbing;
}
.drag-hint {
  position: absolute;
  top: 38%;
  left: 100%;
  white-space: nowrap;
  color: var(--text);
  font-size: 11px;
  opacity: 0;
  transform: translateX(-10px);
  transition:
    opacity 0.35s,
    transform 0.35s;
}
.drag-hint::before {
  content: '↔';
  display: block;
  color: var(--accent);
  font-size: 24px;
}
@media (hover: hover) and (min-width: 1161px) {
  .interaction:hover:not(:active) .drag-hint,
  .interaction:focus-visible .drag-hint {
    opacity: 1;
    transform: none;
  }
}
[data-calm] .interaction {
  pointer-events: none;
}
.orbit {
  transform: translateY(6%)
    rotate(calc(-14deg + var(--y) * 4deg + var(--turn) * 18deg - var(--scroll) * 50deg))
    scaleY(calc(1 + var(--x) * 0.14));
}
.dial {
  inset: -1% 10% 21%;
  background: repeating-conic-gradient(#efefef80 0deg 0.25deg, transparent 0.25deg 2deg);
  mask: radial-gradient(closest-side, transparent 97.5%, #000 98% 99%, transparent 99.5%);
  animation: rotate 95s linear infinite;
}
.name {
  position: absolute;
  top: calc(var(--center) + var(--size) * 0.362);
  left: 50%;
  width: min(60vw, 108svh);
  transform: translateX(-50%) perspective(1000px)
    translate3d(calc(var(--x) * -10px), calc(var(--y) * -6px), calc(var(--scroll) * 140px))
    rotateY(calc(var(--x) * -4deg + var(--turn) * -13deg));
}
.pitch,
.location {
  position: absolute;
  top: 41%;
  transform: translateY(-50%);
}
.pitch {
  left: var(--edge);
  width: 22.5vw;
}
.pitch > * {
  animation: slide 0.85s cubic-bezier(0.23, 0.78, 0.2, 1) 0.45s both;
}
.status {
  color: #d7d7d5;
  padding-left: 4px;
  font-size: clamp(10px, 0.78vw, 14px);
}
.pitch .role {
  font-family: var(--display);
  margin: 0.34em 0 0.32em;
  font-weight: 300;
  font-size: clamp(53px, 5.2vw, 115px);
  line-height: 0.99;
  letter-spacing: -0.012em;
  animation-delay: 0.56s;
}
.role .period {
  color: var(--accent);
}
.pitch .summary {
  font-size: clamp(17px, 1.4vw, 24px);
  max-width: 17em;
  color: #b9b9b9;
  line-height: 1.48;
  letter-spacing: -0.017em;
  animation-delay: 0.66s;
}
.pitch .button {
  margin-top: clamp(21px, 3.4svh, 38px);
  animation-delay: 0.74s;
  animation-fill-mode: backwards;
}
.pitch .button:hover svg {
  transform: translateX(4px);
}
.location {
  right: var(--edge);
  text-align: right;
  font: 400 clamp(15px, 1.17vw, 21px) var(--body);
  animation: appear 1.4s backwards;
}
.location svg {
  margin: 0 0 13px auto;
  color: #dadad9;
  animation: spin 9s ease-in-out infinite;
}
.location time {
  display: block;
  color: #aaa;
  font-size: 0.92em;
  margin-top: 3px;
}
.location time span {
  color: #868686;
}
.scroll,
.replay {
  position: absolute;
  bottom: calc(var(--bottom) + 2.5svh);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #c7c7c7;
  animation: appear 2s backwards;
}
.scroll {
  left: 50%;
  transform: translateX(-50%);
  gap: 11px;
  font-size: 11px;
}
.scroll b {
  font-weight: 500;
}
.scroll .swipe {
  display: none;
}
.scroll svg {
  color: var(--accent);
  animation: point 1.5s ease-in-out alternate infinite;
}
@keyframes point {
  to {
    transform: translateX(8px);
  }
}
@media (hover: none) {
  .scroll .swipe {
    display: inline;
  }
  .scroll b,
  .scroll .wheel {
    display: none;
  }
}
.scroll span {
  width: 17px;
  height: 26px;
  border: 1.5px solid #d2d2d2;
  border-radius: 12px;
}
.scroll span::after {
  content: '';
  display: block;
  width: 3px;
  height: 7px;
  background: var(--accent);
  margin: 4px auto;
  border-radius: 3px;
  animation: scroll 1.85s infinite;
}
.scroll:hover,
.replay:hover {
  color: var(--accent);
}
.replay {
  right: var(--edge);
  border-radius: 50%;
  width: 36px;
  height: 36px;
  border: 1px solid var(--line);
}
.replay svg {
  transition: transform 0.5s;
}
.replay:hover svg {
  transform: rotate(-90deg);
}
@keyframes rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes spin {
  50% {
    transform: rotate(-26deg);
  }
}
@keyframes focus {
  from {
    filter: blur(12px);
    transform: scale(0.84);
  }
}
@keyframes appear {
  0%,
  30% {
    opacity: 0;
  }
}
@keyframes slide {
  from {
    opacity: 0;
    transform: translateX(-46px);
  }
}
@keyframes scroll {
  70% {
    transform: translateY(10px);
    opacity: 0;
  }
  71% {
    transform: translateY(0);
    opacity: 0;
  }
}

@media (min-width: 901px) and (max-aspect-ratio: 1.29) {
  #home {
    --size: 49vw;
    --center: 44%;
  }
  .pitch {
    width: 24vw;
    top: 34%;
  }
  .pitch .role {
    font-size: 4.7vw;
  }
  .pitch .summary {
    max-width: 95%;
  }
  .name {
    width: 75vw;
    top: calc(43% + var(--size) * 0.39);
  }
  .location {
    top: 34%;
  }
}
@media (max-width: 1160px) and (min-width: 901px) {
  .pitch {
    top: 36%;
    width: 24%;
  }
  .pitch .button {
    min-height: 46px;
    padding: 0 18px;
    gap: 14px;
    margin-top: 18px;
  }
  .pitch .role {
    font-size: 4.5vw;
  }
  .pitch .summary {
    font-size: 14px;
  }
}
@media (max-width: 900px) and (min-height: 561px), (max-width: 560px) {
  #home {
    --size: min(78vw, 48svh, (100svh - 390px) * 0.91);
    --center: calc(var(--top) + var(--size) * 0.5);
  }
  .name {
    width: min(95vw, calc(var(--size) * 1.45));
    top: calc(var(--center) + var(--size) * 0.36);
  }
  .pitch {
    left: 50%;
    top: calc(var(--top) + var(--size) * 1.09);
    transform: translateX(-50%);
    width: 90%;
    text-align: center;
  }
  .pitch .role {
    font-size: clamp(32px, 6.9vw, 48px);
    margin: 10px 0;
  }
  .role br {
    display: none;
  }
  .role .engineer {
    margin-left: 0.18em;
  }
  .pitch .summary {
    font-size: 15px;
    max-width: 22em;
    margin: 0 auto;
  }
  .pitch .button {
    margin-top: 22px;
  }
  .scroll,
  .location {
    display: none;
  }
}
@media (max-width: 760px) and (min-height: 561px), (max-width: 560px) {
  #home {
    --size: min(85vw, max(250px, (100svh - 384px) * 0.87));
    --center: calc(var(--top) + var(--size) * 0.5 + clamp(0px, 100svh - 720px, 3svh));
  }
  .pitch {
    top: calc(var(--center) + var(--size) * 0.65);
  }
  .pitch .role {
    font-size: clamp(31px, 8.6vw, 42px);
  }
  .pitch .summary {
    max-width: 20em;
  }
  .replay {
    bottom: calc(var(--bottom) + 14px);
    width: 32px;
    height: 32px;
  }
}
@media (max-width: 900px) and (min-height: 800px) {
  .scroll {
    display: flex;
    font-size: 10px;
    bottom: calc(var(--bottom) + 2svh);
  }
}
@media (max-width: 900px) and (min-width: 761px) and (min-height: 561px) {
  #home {
    --size: min(50svh, max(246px, (100svh - 380px) * 0.86));
  }
  .pitch .role {
    font-size: clamp(34px, 5.3svh, 48px);
  }
}
@media (max-height: 730px) and (max-width: 900px) {
  .replay {
    bottom: calc(var(--bottom) + 5px);
  }
  .pitch .button {
    margin-top: 16px;
  }
  .pitch .summary {
    font-size: 14px;
  }
}
@media (max-width: 900px) and (max-height: 635px) {
  #home {
    --size: clamp(198px, 38svh, 237px);
    --center: calc(var(--top) + var(--size) * 0.5);
  }
  .pitch {
    top: calc(var(--center) + var(--size) * 0.62);
  }
  .pitch .role {
    font-size: 29px;
    margin: 8px 0;
  }
  .pitch .button {
    margin-top: 12px;
    min-height: 42px;
  }
  .pitch .summary {
    font-size: 13px;
  }
}
@media (max-height: 680px) and (min-height: 561px) and (min-width: 901px) {
  #home {
    --center: 43%;
  }
  .scroll {
    display: none;
  }
  .pitch {
    top: 40%;
  }
  .pitch .role {
    font-size: clamp(40px, 7svh, 52px);
  }
  .pitch .summary {
    font-size: 14px;
  }
  .pitch .button {
    margin-top: 16px;
    min-height: 44px;
  }
}
@media (max-height: 560px) and (min-width: 561px) {
  #home {
    --size: min(46vw, 66svh);
    --center: 44%;
  }
  .replay {
    bottom: calc(var(--bottom) + 8px);
    width: 29px;
    height: 29px;
  }
  .pitch {
    width: 27%;
    top: 46%;
  }
  .pitch .role {
    font-size: clamp(28px, 4.6vw, 46px);
  }
  .pitch .summary {
    font-size: 13px;
  }
  .pitch .button {
    font-size: 13px;
    min-height: 38px;
    padding: 0 14px;
    gap: 8px;
    margin-top: 13px;
  }
  .status {
    font-size: 9px;
  }
  .location {
    font-size: 10px;
  }
  .location svg {
    width: 32px;
    margin-bottom: 5px;
  }
  .name {
    width: min(53vw, 110svh);
    top: 68%;
  }
  .scroll {
    display: none;
  }
}
@media (orientation: landscape) and (max-height: 355px) {
  .pitch {
    top: 50%;
  }
  .pitch .summary {
    line-height: 1.3;
  }
  .pitch .button {
    min-height: 34px;
    margin-top: 9px;
  }
  .name {
    width: 47vw;
  }
}
@media (pointer:coarse),(max-width:760px) {
  #home,.art,.portrait img {mix-blend-mode:normal}
  .portrait::before {display:none}
  .portrait img {
    animation:arrive .65s ease-out backwards;
    mask-image:radial-gradient(ellipse 50% 55% at 50% 48%,black 61%,transparent 98%);
  }
  #home .pitch > * {animation-duration:.5s;animation-delay:.12s}

  .dial {animation:none}
}
@keyframes arrive { from { opacity:0; transform:scale(.86) } }
</style>
