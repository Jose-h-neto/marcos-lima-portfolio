import { nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { naoEncontrada, paginas } from '@/content/paginas'

/*
 * Trocar de página sem recarregar não avisa o leitor de tela nem move o foco. Aqui o foco vai para o
 * começo do conteúdo (ou para a seção da âncora) e o nome da página é anunciado.
 */
export function useNavegacao() {
  const rota = useRoute()
  const anuncio = ref('')

  watch(
    () => rota.fullPath,
    async (_, antes) => {
      await nextTick()
      const alvo = document.querySelector<HTMLElement>(rota.hash || 'main')
      if (!alvo) return
      alvo.tabIndex = -1
      alvo.focus({ preventScroll: true })
      if (antes.split('#')[0] !== rota.path)
        anuncio.value = (paginas.find((p) => p.rota === rota.path) ?? naoEncontrada).titulo
    },
  )

  return { anuncio }
}
