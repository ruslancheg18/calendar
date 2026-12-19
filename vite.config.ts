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
        name: 'Календарь мероприятий КИР «Медвежий двор»',
        short_name: 'Календарь МД',
        description:
          'Календарь мероприятий КИР «Медвежий двор» (выезды, лекции, мероприятия, мастер-классы)',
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
