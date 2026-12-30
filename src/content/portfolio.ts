import type { NomeEnsaio } from './ensaios'

export interface Bloco {
  ensaio: NomeEnsaio
  /** Linhas de fotos (números dos arquivos). Cada linha fecha na mesma altura, sem cortar. */
  linhas?: number[][]
  /** Uma foto grande e duas empilhadas ao lado, em vez de linhas. */
  destaque?: [number, number, number]
}

/**
 * Cada faixa vai de margem a margem, e os ensaios lado a lado têm a mesma altura.
 * Bloco com mais de uma linha precisa ficar sozinho na faixa.
 */
export type Faixa = Bloco[]

// A ordem faz a separação, sem rótulo na tela: abre no contraste entre a noiva e a cobra
// e depois vai do natural ao dramático.
export const portfolio: Faixa[] = [
  // Abertura
  [
    {
      ensaio: 'noiva-lirios',
      linhas: [
        [1, 2, 7],
        [3, 4, 5, 6],
      ],
    },
  ],
  [{ ensaio: 'editorial-cobra', linhas: [[4], [1, 2], [3, 5]] }],

  // Claro e natural
  [
    { ensaio: 'pele-iluminada-fundo-lavanda', linhas: [[1]] },
    { ensaio: 'ondas-fundo-marrom', linhas: [[1, 2]] },
  ],
  [{ ensaio: 'ondas-vestido-preto', linhas: [[1, 2, 3]] }],

  // Quente
  [
    { ensaio: 'ondas-camiseta-branca', destaque: [2, 1, 3] },
    { ensaio: 'delineado-jardim', linhas: [[1, 2]] },
  ],
  [
    { ensaio: 'delineado-fundo-vermelho', linhas: [[1]] },
    { ensaio: 'coque-olho-esfumado', destaque: [1, 2, 3] },
  ],
  [
    { ensaio: 'vestido-paete', linhas: [[1, 2]] },
    { ensaio: 'batom-escuro-fundo-dourado', linhas: [[1]] },
  ],

  // Cor
  [{ ensaio: 'sombra-verde-dupla', linhas: [[1, 2, 3, 4]] }],
  [
    { ensaio: 'delineado-branco-lilas', linhas: [[1]] },
    { ensaio: 'casaco-pelucia', linhas: [[1, 2]] },
  ],
  [
    { ensaio: 'blush-rosa-fundo-azul', destaque: [1, 2, 3] },
    { ensaio: 'delineado-artistico-amarelo', linhas: [[1]] },
  ],

  // Dramático
  [
    { ensaio: 'delineado-grafico-batom-preto', linhas: [[1]] },
    { ensaio: 'sombra-cobre-batom-vinho', destaque: [3, 1, 2] },
  ],
]
