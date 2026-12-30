import { createRouter, createWebHistory } from 'vue-router'
import { site } from '@/content/site'
import HomeView from '@/views/HomeView.vue'

const emConstrucao = () => import('@/views/EmConstrucaoView.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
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
      meta: { titulo: 'Portfólio' },
    },
    {
      path: '/sobre',
      component: () => import('@/views/SobreView.vue'),
      meta: { titulo: 'Sobre' },
    },
    {
      path: '/contato',
      component: () => import('@/views/ContatoView.vue'),
      meta: { titulo: 'Contato' },
    },
    {
      path: '/:resto(.*)*',
      component: emConstrucao,
      props: { titulo: 'Não encontrada', texto: 'Esta página não existe.' },
      meta: { titulo: 'Página não encontrada' },
    },
  ],
})

router.afterEach((para) => {
  const base = `${site.nome} · ${site.profissao}`
  document.title = para.meta.titulo ? `${para.meta.titulo} · ${site.nome}` : base
})

export default router
