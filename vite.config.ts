import path from 'node:path';
import { defineConfig, loadEnv, type PreviewServer, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

import { createEventsHandler } from './api/events.ts';

function serveEvents(server: ViteDevServer | PreviewServer) {
  const env = loadEnv(server.config.mode, server.config.envDir, ['VITE_EXCEL_APP_KEY', 'EXCEL_APP_KEY']);
  server.middlewares.use('/api/events', createEventsHandler(env.VITE_EXCEL_APP_KEY || env.EXCEL_APP_KEY));
}

export default defineConfig({
  plugins: [
    react(),
    { name: 'events-api', configureServer: serveEvents, configurePreviewServer: serveEvents },
    VitePWA({
      registerType: 'autoUpdate',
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
          { src: '/pwa-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/pwa-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: '/pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        navigateFallbackDenylist: [/^\/api\//],
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
  resolve: {
    alias: {
      components: path.resolve(import.meta.dirname, 'src/components'),
      data: path.resolve(import.meta.dirname, 'src/data'),
      models: path.resolve(import.meta.dirname, 'src/models'),
      utils: path.resolve(import.meta.dirname, 'src/utils'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
