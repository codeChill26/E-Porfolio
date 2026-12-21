import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    {
      name: 'social-preview-origin',
      transformIndexHtml: {
        order: 'post',
        handler(html) {
          const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
          if (!host) return html;
          return html.replace('property="og:image" content="/', 'property="og:image" content="https://' + host + '/');
        },
      },
    },
  ],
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
