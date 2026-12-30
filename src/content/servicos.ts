// Serviços confirmados pelo Marcos. Alimentam a home, os dados estruturados e o llms.txt.
export const servicos = [
  {
    nome: 'Noivas',
    completo: 'Maquiagem de noiva',
    frase: 'Maquiagem de casamento para a cerimônia, para a festa e para as fotos.',
  },
  {
    nome: 'Social',
    completo: 'Maquiagem social',
    frase: 'Para formatura, festa ou qualquer data em que você queira se arrumar.',
  },
  {
    nome: 'Artísticas',
    completo: 'Maquiagem artística',
    frase: 'Cor, brilho e desenho para ensaios e ideias fora do comum.',
  },
  {
    nome: 'Sobrancelha',
    completo: 'Design de sobrancelha',
    frase: 'Desenho de sobrancelha feito a partir do formato do seu rosto.',
  },
  {
    nome: 'Cabelo',
    completo: 'Cabelo',
    frase: 'O cabelo arrumado para combinar com a maquiagem.',
  },
] as const

export type NomeServico = (typeof servicos)[number]['nome']
