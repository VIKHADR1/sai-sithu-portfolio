import { computed, onMounted, onUnmounted, ref, watch, type Ref } from 'vue'
import { useEventListener, useResizeObserver } from '@vueuse/core'
import { useRoute, useRouter, onBeforeRouteLeave } from 'vue-router'
import { navLinks } from '@/data/portfolio'
import { calm } from '@/motion'

const clamp = (value: number, max: number) => Math.max(0, Math.min(value, max))

export function usePanorama(strip: Ref<HTMLElement | undefined>) {
  const route = useRoute()
  const router = useRouter()
  const chapter = ref(0)
  const panels = ref<HTMLElement[]>([])
  const position = ref(0)
  const first = computed(() => position.value < 0.002)
  const last = computed(() => position.value > panels.value.length - 1.002)
  let starts: number[] = []
  let width = 0
  let target = 0
  let request = 0
  let lastTime = 0
  let interpolated = 0
  let trail = 0
  let trailFrame = 0
  let trailTime = 0

  // Layers coast independently without moving the scroll position.
  function settle(now: number) {
    trail *= Math.exp(-Math.max(0, now - trailTime) / 145)
    trailTime = now
    if (Math.abs(trail) < 0.0001) trail = 0
    strip.value?.style.setProperty('--trail', String(trail))
    trailFrame = trail ? requestAnimationFrame(settle) : 0
  }

  function update(instant = false) {
    const el = strip.value
    if (!el || !width) return
    if (el.scrollTop) el.scrollTop = 0
    const at = clamp(el.scrollLeft / width, panels.value.length - 1)
    const delta = at - position.value
    position.value = at
    if (instant || calm.value) {
      cancelAnimationFrame(trailFrame)
      trailFrame = trail = 0
      el.style.removeProperty('--trail')
    } else if (delta) {
      trail = Math.max(-0.095, Math.min(0.095, trail + delta))
      if (!trailFrame) {
        trailTime = performance.now()
        trailFrame = requestAnimationFrame(settle)
      }
    }
    chapter.value = starts.filter((n) => n <= Math.round(at)).length - 1
    const segment = starts.filter((n) => n <= at).length - 1
    const start = starts[segment]!
    const end = starts[segment + 1] ?? start + 1
    const progress = (segment + (at - start) / (end - start)) / (navLinks.length - 1)
    const css = document.documentElement.style
    css.setProperty('--progress', progress * 100 + '%')
    css.setProperty('--depth', String(calm.value ? 0.55 : 1 - 0.74 * Math.min(1, at)))
    css.setProperty('--drift', calm.value ? '0vw' : -Math.sin(at * 0.8) * 2 + 'vw')

    // An orbit in X/Z around the vertical axis. Each item uses its own
    // radius, depth and pivot. Fade the far side before it changes visibility.
    panels.value.forEach((panel, i) => {
      const t = i - at
      const visible = Math.abs(t) < (calm.value ? 1 : 0.8)
      panel.classList.toggle('in-view', visible)
      if (!visible) return
      const angle = (t * Math.PI) / 2
      panel.style.setProperty('--travel', String(t))
      panel.style.setProperty('--distance', String(Math.abs(t)))
      panel.style.setProperty(
        '--sweep',
        String(0.61 * Math.sin(angle) - 0.025 * Math.sin(4 * angle)),
      )
      panel.style.setProperty('--recession', String(1 - Math.cos(angle)))
    })
  }
  function stop() {
    cancelAnimationFrame(request)
    request = 0
  }
  function animate(now: number) {
    const dt = clamp(now - lastTime, 70)
    lastTime = now
    interpolated += (target - interpolated) * (1 - Math.exp(-dt / 115))
    const done = Math.abs(target - interpolated) * width < 0.65
    strip.value!.scrollLeft = (done ? target : interpolated) * width
    update()
    request = done ? 0 : requestAnimationFrame(animate)
  }
  function go(index: number, instant = false) {
    target = clamp(index, panels.value.length - 1)
    if (instant || calm.value) {
      stop()
      strip.value!.scrollLeft = target * width
      update(true)
    } else if (!request) {
      lastTime = performance.now()
      interpolated = strip.value!.scrollLeft / width
      request = requestAnimationFrame(animate)
    }
  }
  function step(direction: number) {
    const at = request ? target : position.value
    go(direction > 0 ? Math.floor(at + 0.015) + 1 : Math.ceil(at - 0.015) - 1)
  }

  function wheel(event: WheelEvent) {
    if (event.ctrlKey || event.metaKey || event.defaultPrevented) return
    event.preventDefault()
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
    const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? innerHeight : 1
    const travel = (delta * unit) / Math.min(1100, Math.max(740, innerHeight))
    go((request ? target : position.value) + Math.max(-0.4, Math.min(0.4, travel)))
  }
  let touchY = 0,
    touchX = 0,
    origin = 0
  function startTouch(e: TouchEvent) {
    stop()
    touchY = e.touches[0]!.clientY
    touchX = e.touches[0]!.clientX
    origin = position.value
  }
  function moveTouch(e: TouchEvent) {
    if (e.touches.length !== 1) return
    const dy = touchY - e.touches[0]!.clientY
    if (Math.abs(dy) > Math.abs(touchX - e.touches[0]!.clientX))
      go(origin + dy / (innerHeight * 0.65))
  }
  function keyboard(e: KeyboardEvent) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return
    if (
      e.target instanceof HTMLElement &&
      (e.target.isContentEditable ||
        e.target.closest('input,textarea,select') ||
        (e.key === ' ' && e.target.closest('button,summary')))
    )
      return
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
      case 'PageDown':
        step(1)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
      case 'PageUp':
        step(-1)
        break
      case ' ':
        step(e.shiftKey ? -1 : 1)
        break
      case 'Home':
        go(0)
        break
      case 'End':
        go(panels.value.length - 1)
        break
      default:
        return
    }
    e.preventDefault()
  }
  function panelIndex(id: string) {
    const panel = document.getElementById(id)?.closest('.panel')
    return panels.value.findIndex((item) => item === panel)
  }
  function navigate(e: MouseEvent) {
    if (
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.shiftKey ||
      e.defaultPrevented ||
      !(e.target instanceof Element)
    )
      return
    const anchor = e.target.closest<HTMLAnchorElement>('a[href^="#"]')
    if (!anchor) return
    const index = panelIndex(anchor.hash.slice(1))
    if (index < 0) return
    e.preventDefault()
    if (route.hash === anchor.hash) go(index)
    else void router.push({ hash: anchor.hash })
  }
  watch(
    () => route.hash,
    (hash) => {
      if (route.name === 'home') go(panelIndex(hash.slice(1)))
    },
  )
  onBeforeRouteLeave((_, from) => {
    if (history.state?.current === from.fullPath)
      history.replaceState({ ...history.state, portfolioPosition: position.value }, '')
  })
  onMounted(() => {
    const el = strip.value!
    width = el.clientWidth
    panels.value = Array.from(el.querySelectorAll('.panel'))
    starts = navLinks.map((link) => panelIndex(link.id))
    const initial = history.state?.portfolioPosition ?? panelIndex(route.hash.slice(1))
    go(initial, true)
    // Fragment navigation may scroll the DOM after mounting. Reapply our exact
    // saved position before the first paint, even when two projects are visible.
    requestAnimationFrame(() => {
      if (strip.value && !request) go(initial, true)
    })
  })
  useResizeObserver(strip, () => {
    width = strip.value!.clientWidth
    go(position.value, true)
  })
  useEventListener(
    strip,
    'scroll',
    () => {
      if (!request) update()
    },
    { passive: true },
  )
  useEventListener(strip, 'touchstart', startTouch, { passive: true })
  useEventListener(strip, 'touchmove', moveTouch, { passive: true })
  useEventListener('wheel', wheel, { passive: false })
  useEventListener('keydown', keyboard)
  useEventListener('click', navigate)
  watch(calm, () => go(position.value, true))
  onUnmounted(() => {
    stop()
    cancelAnimationFrame(trailFrame)
  })
  return { chapter, step, first, last }
}
