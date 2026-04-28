import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

const basePath = process.env.VITE_BASE_PATH?.trim() || '/'

export default defineConfig({
  base: basePath,
  plugins: [svelte()],
})
