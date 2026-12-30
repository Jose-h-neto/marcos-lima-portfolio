import { foto, type NomeEnsaio } from './ensaios'

// `foco` é o ponto da foto que não pode ser cortado (object-position).
export const hero = {
  // Provisória até o Marcos aprovar.
  rotulo: 'Vamos marcar um horário?',
  frase: { destaque: 'Sua beleza', apoio: 'assinada por mim.' },
  slides: [
    { foto: foto('coque-olho-esfumado', 1), foco: '50% 30%' },
    { foto: foto('editorial-cobra', 4), foco: '47% 50%' },
    { foto: foto('noiva-lirios', 7), foco: '50% 30%' },
    { foto: foto('blush-rosa-fundo-azul', 1), foco: '50% 40%' },
  ],
}

export const trabalhos: { ensaio: NomeEnsaio; capa: number }[] = [
  { ensaio: 'casaco-pelucia', capa: 1 },
  { ensaio: 'noiva-lirios', capa: 1 },
  { ensaio: 'ondas-vestido-preto', capa: 1 },
  { ensaio: 'sombra-verde-dupla', capa: 3 },
  { ensaio: 'vestido-paete', capa: 1 },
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

// A lista de serviços ainda precisa ser confirmada pelo Marcos.
export const servicos = [
  {
    id: 1,
    nome: 'Noivas',
    foto: foto('noiva-lirios', 5),
    foco: '50% 20%',
    frase: 'Maquiagem de casamento para a cerimônia, para a festa e para as fotos.',
  },
  {
    id: 2,
    nome: 'Social',
    foto: foto('ondas-fundo-marrom', 2),
    foco: '50% 30%',
    frase: 'Para formatura, festa ou qualquer data em que você queira se arrumar.',
  },
  {
    id: 3,
    nome: 'Artísticas',
    foto: foto('delineado-artistico-amarelo', 1),
    foco: '50% 50%',
    frase: 'Cor, brilho e desenho para ensaios e ideias fora do comum.',
  },
  {
    id: 4,
    nome: 'Sobrancelha',
    foto: foto('coque-olho-esfumado', 2),
    foco: '50% 20%',
    frase: 'Desenho de sobrancelha feito a partir do formato do seu rosto.',
  },
]

// MOCK: textos, notas e fotos são de exemplo. As modelos não deram estes depoimentos:
// trocar tudo por material real, com autorização, antes de publicar.
// `zoom` e `foco` enquadram o rosto na miniatura.
export const depoimentos = [
  { foto: foto('casaco-pelucia', 1), zoom: 1.75, foco: '48% 31%' },
  { foto: foto('delineado-jardim', 1), zoom: 1.3, foco: '14% 43%' },
  { foto: foto('ondas-fundo-marrom', 1), zoom: 1.75, foco: '50% 19%' },
].map((exemplo, i) => ({
  ...exemplo,
  id: i + 1,
  nota: 5,
  frase: 'Depoimento de exemplo. Aqui entra uma frase curta.',
  autoria: `Nome ${i + 1}, tipo de serviço`,
}))
