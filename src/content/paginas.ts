// Título e descrição de cada página, para o Google e a prévia de link. Também formam o sitemap.
export interface Pagina {
  rota: string
  nome: string
  titulo: string
  descricao: string
}

export const paginas: Pagina[] = [
  {
    rota: '/',
    nome: 'Início',
    titulo: 'Marcos Lima · Maquiador em Belo Horizonte',
    descricao:
      'Portfólio de Marcos Lima, maquiador em Belo Horizonte. Veja os trabalhos e marque um horário pelo WhatsApp.',
  },
  {
    rota: '/portfolio',
    nome: 'Portfólio',
    titulo: 'Portfólio · Marcos Lima',
    descricao: 'Fotos de maquiagens feitas por Marcos Lima, maquiador em Belo Horizonte.',
  },
  {
    rota: '/sobre',
    nome: 'Sobre',
    titulo: 'Sobre · Marcos Lima',
    descricao: 'Conheça Marcos Lima, maquiador que atende no Salão Clip, em Belo Horizonte.',
  },
  {
    rota: '/contato',
    nome: 'Contato',
    titulo: 'Contato · Marcos Lima',
    descricao:
      'Fale com Marcos Lima pelo WhatsApp ou pelo Instagram. Atendimento no Salão Clip, em Belo Horizonte.',
  },
]

export const naoEncontrada = {
  titulo: 'Página não encontrada · Marcos Lima',
  descricao: 'Esta página não existe.',
}
