import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The day the site was built (San Francisco time), shown as "last updated" in the footer.
// Every deploy rebuilds the site, so it changes on its own each time the site is updated.
const BUILD_DATE = new Date()
  .toLocaleDateString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric', year: 'numeric' })
  .toLowerCase();

// Two pages: the home page and the walkable playground.
export default defineConfig({
  plugins: [react()],
  define: { __BUILD_DATE__: JSON.stringify(BUILD_DATE) },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        playground: resolve(import.meta.dirname, 'playground.html')
      }
    }
  }
});
