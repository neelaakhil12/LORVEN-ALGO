import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { dhanApiPlugin } from './server/dhanMiddleware.js';

export default defineConfig({
  plugins: [react(), dhanApiPlugin()],
  server: {
    port: 5173,
    host: true,
  },
});
