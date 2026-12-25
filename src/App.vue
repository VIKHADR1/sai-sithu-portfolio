<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useStorage, useTimeoutFn } from '@vueuse/core'
import { Monitor, X } from '@lucide/vue'
import PointerEffects from '@/components/PointerEffects.vue'
import { compact } from '@/motion'

const seen = useStorage('ssp-desktop-tip-seen', false, undefined, { writeDefaults: false })
const showTip = ref(false)
const { start } = useTimeoutFn(() => (showTip.value = false), 6000, { immediate: false })

onMounted(() => {
  if (!compact.value || seen.value) return
  showTip.value = true
  seen.value = true
  start()
})
</script>
<template>
  <RouterView />
  <PointerEffects />
  <Transition name="tip">
    <aside v-if="showTip && compact" class="desktop-tip">
      <Monitor :size="18" color="var(--accent)" aria-hidden="true" />
      <p role="status">For the best experience, open this site on a PC.</p>
      <button aria-label="Dismiss tip" @click="showTip = false"><X :size="16" /></button>
    </aside>
  </Transition>
</template>
<style scoped>
.desktop-tip {
  position: fixed;
  z-index: 100;
  bottom: calc(var(--bottom) + env(safe-area-inset-bottom) + 6px);
  left: 50%;
  translate: -50% 0;
  display: flex;
  align-items: center;
  gap: 10px;
  width: max-content;
  max-width: calc(100vw - 28px);
  padding-left: 15px;
  border-radius: 14px;
  background: #21201f;
  font-size: 14px;
  pointer-events: none;
}
.desktop-tip button {
  display: grid;
  place-items: center;
  flex: 0 0 44px;
  min-height: 44px;
  color: var(--muted);
  pointer-events: auto;
}
html:not([data-calm]) .tip-leave-active {
  transition: opacity 180ms ease;
}
.tip-leave-to {
  opacity: 0;
}
</style>
