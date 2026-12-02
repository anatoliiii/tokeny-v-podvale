import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' — сборка одинаково открывается и с корня домена,
// и с подпути GitHub Pages (anatoliiii.github.io/tokeny-v-podvale/)
export default defineConfig({
  plugins: [react()],
  base: './',
})
