import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import ViteRestart from 'vite-plugin-restart';

import GetContent from './src/app-content.ts';
import replaceSourceCode from './vite-plugin-replace-source-code.ts';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    ViteRestart({
      restart: ['**/*.yaml'],
    }),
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
});
