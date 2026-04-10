import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'KÄLM',
        short_name: 'KÄLM',
        icons: [/* tus iconos */],
        theme_color: '#306067',
        background_color: '#ffffff'
      }
    })
  ]
});