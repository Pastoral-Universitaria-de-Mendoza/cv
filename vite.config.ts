import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['manosAzulSinTexto.png', 'icon.svg'],
      manifest: {
        name: 'Generador CV - Manos a la Obra',
        short_name: 'Manos a la Obra',
        description:
          'Creá tu Currículum Vitae gratis, sin internet y listo para enviar por WhatsApp. Pastoral Universitaria de Mendoza.',
        theme_color: '#27348A',
        background_color: '#FFFFFF',
        display: 'standalone',
        orientation: 'portrait',
        lang: 'es-AR',
        icons: [
          {
            src: 'manosAzulSinTexto.png',
            sizes: '400x400',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
});
