import { foto, type Foto, type NomeEnsaio } from './ensaios'
import type { NomeServico } from './servicos'

// `foco` é o ponto da foto que não pode ser cortado (object-position).
export const hero = {
  // Provisória até o Marcos aprovar.
  frase: { destaque: 'Sua beleza', apoio: 'assinada por mim.' },
  slides: [
    { foto: foto('coque-olho-esfumado', 1), foco: '50% 30%' },
    { foto: foto('editorial-cobra', 4), foco: '47% 50%' },
    { foto: foto('noiva-lirios', 7), foco: '50% 30%' },
    { foto: foto('blush-rosa-fundo-azul', 1), foco: '50% 40%' },
  ],
}

// `olhos` é a altura dos olhos na foto (0 = topo, 1 = base): no celular, cada tira fechada mostra o olhar.
export const trabalhos: { ensaio: NomeEnsaio; capa: number; olhos: number }[] = [
  { ensaio: 'casaco-pelucia', capa: 1, olhos: 0.28 },
  { ensaio: 'noiva-lirios', capa: 1, olhos: 0.33 },
  { ensaio: 'ondas-vestido-preto', capa: 1, olhos: 0.34 },
  { ensaio: 'sombra-verde-dupla', capa: 3, olhos: 0.47 },
  { ensaio: 'vestido-paete', capa: 1, olhos: 0.34 },
]

export const selecaoInstagram = [
  foto('noiva-lirios', 3),
  foto('blush-rosa-fundo-azul', 3),
  foto('ondas-camiseta-branca', 3),
  foto('delineado-branco-lilas', 1),
  foto('pele-iluminada-fundo-lavanda', 1),
  foto('batom-escuro-fundo-dourado', 1),
]

// Texto aprovado pelo Joseph; falta o Marcos ler.
export const sobre =
  'Maquiar é chegar bem perto de alguém. Agradeço a cada pessoa que me confiou o rosto, e a quem fotografou, penteou e vestiu ao meu lado. Sou Marcos Lima, maquiador e designer de sobrancelha.'

export const retrato = {
  ...foto('delineado-grafico-batom-preto', 1),
  alt: 'Marcos Lima com delineado gráfico e batom preto, em fundo roxo',
}

// Ícones Phosphor Light, um por serviço.
export const iconesDosServicos = {
  Noivas: 'flor',
  Social: 'taca',
  Artísticas: 'pincel',
  Sobrancelha: 'olho',
  Cabelo: 'tesoura',
} as const satisfies Record<NomeServico, string>

export const fotosDosServicos: Record<NomeServico, { foto: Foto; foco: string }> = {
  Noivas: { foto: foto('noiva-lirios', 5), foco: '50% 20%' },
  Social: { foto: foto('ondas-fundo-marrom', 2), foco: '50% 30%' },
  Artísticas: { foto: foto('delineado-artistico-amarelo', 1), foco: '50% 50%' },
  Sobrancelha: { foto: foto('coque-olho-esfumado', 2), foco: '50% 20%' },
  Cabelo: { foto: foto('ondas-camiseta-branca', 2), foco: '50% 10%' },
}

export interface Depoimento {
  id: number
  frase: string
  autoria: string
  nota: number
  foto: Foto
  /** `zoom` e `foco` enquadram o rosto na miniatura. */
  zoom: number
  foco: string
}

// Só depoimentos reais e com autorização. Enquanto a lista estiver vazia, a seção não aparece.
export const depoimentos: Depoimento[] = []
