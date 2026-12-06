import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        aiEngineer: fileURLToPath(new URL('./ai-engineer/index.html', import.meta.url)),
        strategicMarketer: fileURLToPath(new URL('./strategic-marketer/index.html', import.meta.url)),
      },
    },
  },
});
