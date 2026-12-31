import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { linkWhatsapp, mensagens } from '@/content/site'

/** Link do WhatsApp com a mensagem da página atual. Para o que aparece em todas: rodapé e barra fixa. */
export function useConversa() {
  const rota = useRoute()
  return computed(() =>
    linkWhatsapp(
      { '/portfolio': mensagens.portfolio, '/sobre': mensagens.sobre }[rota.path] ?? mensagens.site,
    ),
  )
}
