import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import FullReload from 'vite-plugin-full-reload';
import generateFile from 'vite-plugin-generate-file';

import ConfigurationManager from './src/configuration/configuration-manager.ts';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    generateFile([
      {
        type: 'json',
        output: 'configuration.json',
        data: new ConfigurationManager().getConfiguration(),
      },
    ]),
    FullReload(['**/*.yaml'], { delay: 100 }),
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
