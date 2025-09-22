import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import FullReload from 'vite-plugin-full-reload';

import GetContent from './src/app-content.ts';
import replaceSourceCode from './vite-plugin-replace-source-code.ts';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    FullReload(['**/*.yaml'], { delay: 100 }),
    replaceSourceCode({
      path: '/src/App.tsx',
      sourceCode: GetContent(),
    }),
  ],
  server: {
    watch: {
      usePolling: true,
    },
    hmr: {
      host: 'localhost',
    },
  },
});
