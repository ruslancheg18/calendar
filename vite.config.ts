import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'logo-50.png', 'logo-100.png'],
      manifest: {
        name: '\u041a\u0430\u043b\u0435\u043d\u0434\u0430\u0440\u044c \u043c\u0435\u0440\u043e\u043f\u0440\u0438\u044f\u0442\u0438\u0439 \u041a\u0418\u0420 \u00ab\u041c\u0435\u0434\u0432\u0435\u0436\u0438\u0439 \u0434\u0432\u043e\u0440\u00bb',
        short_name: '\u041a\u0430\u043b\u0435\u043d\u0434\u0430\u0440\u044c \u041c\u0414',
        description:
          '\u041a\u0430\u043b\u0435\u043d\u0434\u0430\u0440\u044c \u043c\u0435\u0440\u043e\u043f\u0440\u0438\u044f\u0442\u0438\u0439 \u041a\u0418\u0420 \u00ab\u041c\u0435\u0434\u0432\u0435\u0436\u0438\u0439 \u0434\u0432\u043e\u0440\u00bb (\u0432\u044b\u0435\u0437\u0434\u044b, \u043b\u0435\u043a\u0446\u0438\u0438, \u043c\u0435\u0440\u043e\u043f\u0440\u0438\u044f\u0442\u0438\u044f, \u043c\u0430\u0441\u0442\u0435\u0440-\u043a\u043b\u0430\u0441\u0441\u044b)',
        theme_color: '#000000',
        background_color: '#ffffff',
        display: 'standalone',
        lang: 'ru',
        start_url: '/',
        icons: [
          {
            src: 'logo-100.png',
            sizes: '100x100',
            type: 'image/png',
          },
          {
            src: 'logo-100.png',
            sizes: '100x100',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: 'favicon.ico',
            sizes: '64x64 32x32 24x24 16x16',
            type: 'image/x-icon',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/script\.google\.com\/macros\/s\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'calendar-api',
              expiration: {
                maxEntries: 16,
                maxAgeSeconds: 60 * 60 * 24,
              },
              networkTimeoutSeconds: 8,
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
  resolve: {
    alias: {
      components: path.resolve(__dirname, 'src/components'),
      data: path.resolve(__dirname, 'src/data'),
      models: path.resolve(__dirname, 'src/models'),
      utils: path.resolve(__dirname, 'src/utils'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
