import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The site is served from https://<user>.github.io/mal3abak/ in production,
// so assets need that base path. Locally we keep the root path.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/mal3abak/' : '/',
  plugins: [react()],
}))
