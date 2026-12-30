import { ref } from 'vue'

// O index.html marca `data-intro` antes da primeira pintura, a cada carregamento da página.
// Enquanto ela dura, as animações de entrada do site esperam.
export const introAtiva = ref(
  !import.meta.env.SSR && document.documentElement.hasAttribute('data-intro'),
)

export function liberarSite() {
  document.documentElement.removeAttribute('data-intro')
  introAtiva.value = false
}
