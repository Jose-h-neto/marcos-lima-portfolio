import { descricoes } from './descricoes'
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

export function fotosDoEnsaio(ensaio: NomeEnsaio): Foto[] {
  const textos = descricoes[ensaio]
  if (textos.length !== lista[ensaio].length)
    throw new Error(`Faltam ou sobram descrições em ${ensaio} (src/content/descricoes.ts)`)
  return lista[ensaio].map(({ nome, largura, altura }, i) => ({
    src: url(`${nome}-p`),
    srcset: [
      `${url(`${nome}-mini`)} 480w`,
      `${url(`${nome}-p`)} 800w`,
      ...(largura > 1200 ? [`${url(`${nome}-m`)} 1200w`] : []),
      `${url(`${nome}-g`)} ${largura}w`,
    ].join(', '),
    grande: url(`${nome}-g`),
    largura,
    altura,
    alt: textos[i] ?? '',
  }))
}

/** `numero` é o do arquivo: 1 para `-01`. */
export function foto(ensaio: NomeEnsaio, numero: number): Foto {
  const achada = fotosDoEnsaio(ensaio)[numero - 1]
  if (!achada) throw new Error(`Foto ${numero} não existe em ${ensaio}`)
  return achada
}
