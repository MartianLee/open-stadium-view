import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative paths, so the build also works under a subpath such as GitHub Pages.
  base: './',
  plugins: [react()],
})
