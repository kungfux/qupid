import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import FullReload from 'vite-plugin-full-reload';

import GetContent from './src/app-content.ts';
import replaceSourceCode from './vite-plugin-replace-source-code.ts';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    FullReload(['**/*.yaml'], { delay: 100 }),
    replaceSourceCode({
      path: path.resolve(__dirname, './src/app.tsx'),
      sourceCode: GetContent(),
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    watch: {
      usePolling: true,
    },
    hmr: {
      host: 'localhost',
    },
  },
});
