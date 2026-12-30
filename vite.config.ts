import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    allowedHosts: true,
    fs: {
      strict: false,
    },
  },
  preview: {
    port: 5173,
    host: true,
    allowedHosts: true,
  },
});
