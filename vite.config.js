import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/Building/',
  server: {
    port: 5175,
    strictPort: true,
  },
  preview: {
    port: 4173,
  },
});