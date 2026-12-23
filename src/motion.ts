import { computed, watchEffect } from 'vue'
import { usePreferredReducedMotion, useStorage } from '@vueuse/core'

const preference = usePreferredReducedMotion()
const paused = useStorage<boolean | null>('ssp-motion-paused', null, undefined, {
  serializer: { read: (value) => value === 'true', write: (value) => String(value) },
})
export const calm = computed(() => paused.value ?? preference.value === 'reduce')
export function toggleMotion() {
  paused.value = !calm.value
}
watchEffect(() => document.documentElement.toggleAttribute('data-calm', calm.value))
