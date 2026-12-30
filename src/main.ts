import './assets/main.css'

import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { opcoesDoRouter } from './router'

// No build, cada página vira um HTML completo; no navegador, o Vue assume esse mesmo HTML.
export const createApp = ViteSSG(
  App,
  opcoesDoRouter,
  ({ app }) => {
    // Sem isto, um erro ao gerar a página só aparece no log e o HTML sai incompleto.
    if (import.meta.env.SSR)
      app.config.errorHandler = (erro) => {
        throw erro
      }
  },
  { hydration: import.meta.env.PROD },
)
