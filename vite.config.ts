import { copyFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// GitHub Pages publica em /<nome-do-repositório>/. Com domínio próprio, trocar por '/'.
const BASE_PUBLICACAO = '/marcos-lima-portfolio/'

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? BASE_PUBLICACAO : '/',
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
    {
      // O Pages não conhece as rotas do Vue: o 404.html devolve o app em links diretos.
      name: 'github-pages-404',
      apply: 'build',
      writeBundle({ dir }) {
        if (dir) copyFileSync(`${dir}/index.html`, `${dir}/404.html`)
      },
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
