import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    modulePreload: {
      resolveDependencies: (_filename, _deps, _context) => {
        // Return an empty array to disable automatic aggressive preloading of all lazy-loaded chunks
        return [];
      },
    },
  },
})