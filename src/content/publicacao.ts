/*
 * Onde o site mora. É a única fonte do endereço: alimenta o `base` do Vite, canonical, prévia de
 * link, dados estruturados, sitemap.xml, robots.txt e llms.txt.
 *
 * NO LANÇAMENTO: trocar `endereco` pelo definitivo (com a barra no fim) e pôr `provisorio: false`.
 * Enquanto for provisório, todas as páginas saem com `noindex` e o build avisa.
 */
export const publicacao = {
  endereco: 'https://jose-h-neto.github.io/marcos-lima-portfolio/',
  provisorio: true,
}

/** Caminho do site dentro do domínio: `/marcos-lima-portfolio/` agora, `/` com domínio próprio. */
export const base = new URL(publicacao.endereco).pathname

/** Endereço completo de uma rota ou arquivo público. */
export const enderecoDe = (caminho: string) =>
  new URL(caminho.replace(/^\//, ''), publicacao.endereco).href
