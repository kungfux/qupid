/// <reference types="vitest/config" />
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import path from 'path';
import { defineConfig } from 'vite';
import ViteRestart from 'vite-plugin-restart';
import Sitemap from 'vite-plugin-sitemap';

import { generateMetaTags } from './head';
import ConfigurationManager from './src/configuration/configuration-manager';
import applyTheme from './vite-plugin-apply-theme';

const dirname =
  typeof __dirname !== 'undefined'
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url));

const configuration = new ConfigurationManager().getConfiguration();

export default defineConfig({
  base: configuration.site?.base_url || '',
  plugins: [
    react(),
    tailwindcss(),
    ViteRestart({
      restart: ['**/*.yaml'],
    }),
    applyTheme({
      theme: configuration.theme || {},
    }),
    {
      name: 'transform-index-html',
      transformIndexHtml(html) {
        return {
          html,
          tags: generateMetaTags(configuration.site || {}),
        };
      },
    },
    Sitemap({
      hostname: configuration.site?.url || 'http://localhost:5173',
      basePath: configuration.site?.base_url || '',
      changefreq: 'monthly',
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  define: {
    __APP_CONFIG__: configuration,
  },
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(dirname, '.storybook'),
          }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: 'playwright',
            instances: [
              {
                browser: 'chromium',
              },
            ],
          },
          setupFiles: ['.storybook/vitest.setup.ts'],
        },
      },
    ],
  },
});
