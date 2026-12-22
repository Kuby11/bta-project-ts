import { defineConfig } from 'vite';

// base: './' keeps built asset URLs relative, so dist/ can be served from any folder.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
  },
});
