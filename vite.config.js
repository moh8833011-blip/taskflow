import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The app is a single page application, so every unknown path falls back to
// index.html and React Router takes over from there.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  preview: { port: 4173 },
})
