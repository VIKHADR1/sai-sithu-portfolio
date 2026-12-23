import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), process.env.VUE_DEVTOOLS === 'true' && vueDevTools()],
  base: '/',
  worker: {
    format: 'es',
    rolldownOptions: {
      output: {
        // Keep the shared geometry library cacheable separately from the 3D renderer.
        codeSplitting: {
          groups: [{ name: 'three-core', test: /three[\\/]build[\\/]three\.core\.js$/ }],
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
