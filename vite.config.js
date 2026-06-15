import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Basic Vite setup with the React plugin. No PostCSS, no Tailwind.
export default defineConfig({
  plugins: [react()],
})
