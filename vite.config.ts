import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import ViteRestart from 'vite-plugin-restart';

import ConfigurationManager from './src/configuration/configuration-manager';
import applyTheme from './vite-plugin-apply-theme';

const configuration = JSON.stringify(
  new ConfigurationManager().getConfiguration(),
  null,
  2
);
console.log('🛠️ Configuration:', configuration);

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    ViteRestart({
      restart: ['**/*.yaml'],
    }),
    applyTheme({ theme: JSON.parse(configuration).theme || {} }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  define: {
    __APP_CONFIG__: configuration,
  },
});
