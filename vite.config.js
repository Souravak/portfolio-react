import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages serves the site from /portfolio-react/
  base: '/portfolio-react/',
  plugins: [react()],
  build: { outDir: 'build' },
});
