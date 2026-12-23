import { computed, shallowRef, watchEffect } from 'vue'
import { useMediaQuery, usePreferredReducedMotion, useStorage } from '@vueuse/core'

export const compact = useMediaQuery('(pointer: coarse), (max-width: 760px)')
export const moving = shallowRef(false)
const preference = usePreferredReducedMotion()
const paused = useStorage<boolean | null>('ssp-motion-paused', null, undefined, {
  serializer: { read: (value) => value === 'true', write: (value) => String(value) },
})
export const calm = computed(() => paused.value ?? preference.value === 'reduce')
export function toggleMotion() {
  paused.value = !calm.value
}
watchEffect(() => document.documentElement.toggleAttribute('data-calm', calm.value))
