import lista from './ensaios.json'

export interface Foto {
  src: string
  srcset: string
  /** Arquivo maior, para ampliar. */
  grande: string
  largura: number
  altura: number
  alt: string
}

export type NomeEnsaio = keyof typeof lista

const arquivos = import.meta.glob<string>('@/assets/ensaios/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const url = (nome: string) => arquivos[`/src/assets/ensaios/${nome}.webp`] ?? ''

// Descrevem o que se vê. O site não mostra nomes nem categorias: o Marcos prefere não segmentar.
const descricoes: Record<NomeEnsaio, string> = {
  'batom-escuro-fundo-dourado': 'Maquiagem com batom escuro e fundo dourado',
  'blush-rosa-fundo-azul': 'Maquiagem com sombra e blush rosa em fundo azul',
  'casaco-pelucia': 'Maquiagem com sombra clara e casaco de pelúcia',
  'coque-olho-esfumado': 'Olhos esfumados, pele iluminada e cabelo em coque',
  'delineado-artistico-amarelo': 'Delineado artístico branco com sombra amarela e laranja',
  'delineado-branco-lilas': 'Delineado branco com sombra lilás',
  'delineado-fundo-vermelho': 'Delineado clássico em fundo vermelho',
  'delineado-grafico-batom-preto': 'Delineado gráfico com batom preto',
  'delineado-jardim': 'Delineado e pele natural em um jardim',
  'editorial-cobra': 'Ensaio editorial com uma cobra e luz vermelha',
  'noiva-lirios': 'Maquiagem de noiva com pele natural',
  'ondas-camiseta-branca': 'Pele iluminada e cabelo em ondas, com camiseta branca',
  'ondas-fundo-marrom': 'Batom rosado e cabelo em ondas',
  'ondas-vestido-preto': 'Maquiagem em tons quentes, cabelo em ondas e vestido preto',
  'pele-iluminada-fundo-lavanda': 'Pele iluminada em fundo lavanda',
  'retrato-marcos':
    'Marcos Lima com sombra roxa, batom vinho e óculos de lente âmbar, em fundo vermelho',
  'sombra-cobre-batom-vinho': 'Sombra cobre e batom vinho em fundo vermelho',
  'sombra-verde-dupla': 'Sombra verde em duas modelos',
  'vestido-paete': 'Maquiagem marcada com vestido de paetê',
}

export function fotosDoEnsaio(ensaio: NomeEnsaio): Foto[] {
  return lista[ensaio].map(({ nome, largura, altura }, i) => ({
    src: url(`${nome}-p`),
    srcset: `${url(`${nome}-p`)} 800w, ${url(`${nome}-g`)} ${largura}w`,
    grande: url(`${nome}-g`),
    largura,
    altura,
    alt: `${descricoes[ensaio]}, foto ${i + 1}`,
  }))
}

/** `numero` é o do arquivo: 1 para `-01`. */
export function foto(ensaio: NomeEnsaio, numero: number): Foto {
  const achada = fotosDoEnsaio(ensaio)[numero - 1]
  if (!achada) throw new Error(`Foto ${numero} não existe em ${ensaio}`)
  return achada
}
