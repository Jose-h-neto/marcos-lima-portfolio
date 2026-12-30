// Dados do Marcos.
export const site = {
  nome: 'Marcos Lima',
  profissao: 'Maquiador',
  // TODO: confirmar o número. Veio com 8 dígitos depois do DDD; celular costuma ter 9.
  whatsapp: { rotulo: '35 9992-9950', url: 'https://wa.me/553599929950' },
  instagram: {
    rotulo: '@marcoslimamakeup',
    url: 'https://www.instagram.com/marcoslimamakeup/',
  },
  cidade: 'Belo Horizonte',
  // TODO: endereço FALSO, de exemplo. Trocar pelo real antes de publicar: o formulário manda para cá.
  email: 'marcoslimamakeup@gmail.com',
}

// Serviços não tem página: é uma âncora na home.
export const menu = [
  { nome: 'Início', rota: '/' },
  { nome: 'Portfólio', rota: '/portfolio' },
  { nome: 'Serviços', rota: '/#servicos' },
  { nome: 'Sobre', rota: '/sobre' },
  { nome: 'Contato', rota: '/contato' },
]
