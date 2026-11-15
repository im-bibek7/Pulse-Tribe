import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 5173,
    strictPort: true,
    proxy: {
      '/v1': 'http://localhost:4000',
      '/session': 'http://localhost:4000',
    },
    watch: {
      usePolling: true,
      interval: 500,
    },
  },
});
