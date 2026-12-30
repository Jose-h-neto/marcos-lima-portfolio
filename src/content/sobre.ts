import { foto } from './ensaios'

// Rascunho: o Marcos precisa ler e aprovar.
export const paginaSobre = {
  frase: 'Maquiar é chegar bem perto de alguém.',
  apresentacao: [
    'Sou Marcos Lima, maquiador e designer de sobrancelha. Atendo no Salão Clip, em Belo Horizonte.',
    'Chegar perto pede confiança. Agradeço a cada pessoa que já me deu a sua.',
  ],
  retrato: foto('retrato-marcos', 1),
  equipe: {
    titulo: 'Antes da foto',
    texto: [
      'Primeiro vêm a cadeira, o espelho e uma boa conversa. É ali que a maquiagem vai encontrando o seu rosto.',
      'Depois chegam a luz, o cabelo, a roupa e o olhar de quem fotografa. Cada pessoa põe um pouco de si, e a beleza aparece inteira.',
    ],
    fotos: [
      { ...foto('noiva-lirios', 2), alt: 'Batom sendo aplicado com pincel na noiva' },
      { ...foto('noiva-lirios', 6), alt: 'Detalhe do pincel de batom perto da boca da noiva' },
    ],
  },
  trabalho: {
    titulo: 'Do seu jeito',
    // Uma linha para cada item: o convite fica sozinho embaixo.
    texto: [
      'Tem quem queira só uma pele bem feita. Tem quem queira cor, brilho e um delineado marcado.',
      'Me conte o que você quer ver no espelho, e a gente começa daí.',
    ],
    fotos: [
      { foto: foto('noiva-lirios', 7), foco: '50% 25%' },
      { foto: foto('casaco-pelucia', 2), foco: '50% 30%' },
      { foto: foto('delineado-artistico-amarelo', 1), foco: '50% 50%' },
    ],
  },
  convite: 'Quer conversar sobre uma data?',
}
