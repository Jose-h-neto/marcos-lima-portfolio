import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { naoEncontrada, paginas } from '@/content/paginas'
import { enderecoDe, publicacao } from '@/content/publicacao'
import { servicos } from '@/content/servicos'
import { site } from '@/content/site'

const NOME_COMPLETO = `${site.nome} Beauty`
const PREVIA = enderecoDe('previa.jpg')

// Só entra o que já foi confirmado.
const dadosEstruturados = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': enderecoDe('#site'),
      url: enderecoDe(''),
      name: NOME_COMPLETO,
      inLanguage: 'pt-BR',
      about: { '@id': enderecoDe('#negocio') },
    },
    {
      '@type': 'Person',
      '@id': enderecoDe('#marcos'),
      name: site.nome,
      alternateName: NOME_COMPLETO,
      jobTitle: site.profissaoCompleta,
      url: enderecoDe('sobre'),
      sameAs: [site.instagram.url],
      worksFor: { '@id': enderecoDe('#negocio') },
    },
    {
      // Negócio local. Faltam rua, número e horário: entram quando o Marcos confirmar.
      '@type': 'HealthAndBeautyBusiness',
      '@id': enderecoDe('#negocio'),
      name: NOME_COMPLETO,
      description: `${site.profissaoCompleta} em ${site.cidade}. Atendimento no ${site.salao}.`,
      url: enderecoDe(''),
      image: PREVIA,
      telephone: site.whatsapp.telefone,
      founder: { '@id': enderecoDe('#marcos') },
      sameAs: [site.instagram.url],
      address: {
        '@type': 'PostalAddress',
        addressLocality: site.cidade,
        addressRegion: 'MG',
        addressCountry: 'BR',
      },
      makesOffer: servicos.map(({ completo, frase }) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: completo, description: frase },
      })),
    },
  ],
})

/** Título, descrição, prévia de link e dados estruturados da página atual. */
export function useCabecalho() {
  const rota = useRoute()
  const pagina = () => paginas.find((p) => p.rota === (rota.path.replace(/\/$/, '') || '/'))
  const texto = () => pagina() ?? naoEncontrada
  const endereco = () => enderecoDe(pagina()?.rota ?? '')

  useHead({
    htmlAttrs: { lang: 'pt-BR' }, // sem isto, a biblioteca escreve "en"
    title: () => texto().titulo,
    link: () => (pagina() ? [{ rel: 'canonical', href: endereco() }] : []),
    meta: () => [
      { name: 'description', content: texto().descricao },
      ...(publicacao.provisorio || !pagina() ? [{ name: 'robots', content: 'noindex' }] : []),
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'pt_BR' },
      { property: 'og:site_name', content: NOME_COMPLETO },
      { property: 'og:title', content: texto().titulo },
      { property: 'og:description', content: texto().descricao },
      { property: 'og:url', content: endereco() },
      { property: 'og:image', content: PREVIA },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Maquiagem feita por Marcos Lima' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    script: () => (pagina() ? [{ type: 'application/ld+json', innerHTML: dadosEstruturados }] : []),
  })
}
