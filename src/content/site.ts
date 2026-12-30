// Dados do Marcos.
export const site = {
  nome: 'Marcos Lima',
  profissao: 'Maquiador',
  profissaoCompleta: 'Maquiador e designer de sobrancelha',
  // Confirmado pelo Joseph. TODO: testar o link em um celular antes de publicar.
  whatsapp: {
    rotulo: '35 9992-9950',
    telefone: '+553599929950',
    url: 'https://wa.me/553599929950',
  },
  instagram: {
    rotulo: '@marcoslimamakeup',
    url: 'https://www.instagram.com/marcoslimamakeup/',
  },
  salao: 'Salão Clip',
  cidade: 'Belo Horizonte',
  // Vazio até o Marcos passar o real. Enquanto isso, o rodapé não mostra e-mail e o formulário do
  // Contato envia pelo WhatsApp.
  email: '',
}

// Serviços não tem página: é uma âncora na home.
export const menu = [
  { nome: 'Início', rota: '/' },
  { nome: 'Portfólio', rota: '/portfolio' },
  { nome: 'Serviços', rota: '/#servicos' },
  { nome: 'Sobre', rota: '/sobre' },
  { nome: 'Contato', rota: '/contato' },
]
