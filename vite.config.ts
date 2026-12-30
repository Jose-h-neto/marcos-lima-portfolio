import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import type {} from 'vite-ssg'

import { escreverArquivosPublicos } from './scripts/arquivos-publicos'
import { paginas } from './src/content/paginas'
import { base } from './src/content/publicacao'

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? base : '/',
  plugins: [vue(), vueDevTools(), tailwindcss()],
  ssgOptions: {
    // O GitHub Pages mostra o 404.html em qualquer endereço que não existe.
    includedRoutes: () => [...paginas.map((p) => p.rota), '/404'],
    onFinished: () => escreverArquivosPublicos(),
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
