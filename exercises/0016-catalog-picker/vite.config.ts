import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // File-system change events don't reach Vite on this machine, so hot reload never fired.
  // Polling checks files for changes instead.
  server: { watch: { usePolling: true, interval: 300 } },
})
