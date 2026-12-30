import type { RouterOptions } from 'vite-ssg'
import HomeView from '@/views/HomeView.vue'

const emConstrucao = () => import('@/views/EmConstrucaoView.vue')

export const opcoesDoRouter: RouterOptions = {
  base: import.meta.env.BASE_URL,
  scrollBehavior(para, de, posicaoSalva) {
    if (posicaoSalva) return posicaoSalva
    // Desliza só dentro da mesma página. O desconto é a altura da navbar encolhida.
    const deslizar =
      de.path === para.path &&
      de.matched.length > 0 &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = deslizar ? 'smooth' : 'auto'
    return para.hash ? { el: para.hash, top: 40, behavior } : { top: 0, behavior }
  },
  routes: [
    { path: '/', component: HomeView },
    {
      path: '/portfolio',
      component: () => import('@/views/PortfolioView.vue'),
    },
    {
      path: '/sobre',
      component: () => import('@/views/SobreView.vue'),
    },
    {
      path: '/contato',
      component: () => import('@/views/ContatoView.vue'),
    },
    {
      path: '/privacidade',
      component: () => import('@/views/PrivacidadeView.vue'),
    },
    {
      path: '/:resto(.*)*',
      component: emConstrucao,
      props: { titulo: 'Não encontrada', texto: 'Esta página não existe.' },
    },
  ],
}
