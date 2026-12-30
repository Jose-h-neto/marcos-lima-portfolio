// Escreve sitemap.xml, robots.txt e llms.txt no fim do build, a partir dos dados do site.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { paginas } from '../src/content/paginas'
import { enderecoDe, publicacao } from '../src/content/publicacao'
import { servicos } from '../src/content/servicos'
import { site } from '../src/content/site'

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas.map((p) => `  <url><loc>${enderecoDe(p.rota)}</loc></url>`).join('\n')}
</urlset>
`

// Sem Disallow nem no endereço provisório: para respeitar o `noindex`, o robô precisa ler a página.
const robots = `User-agent: *
Allow: /

Sitemap: ${enderecoDe('sitemap.xml')}
`

// Só informação confirmada.
const llms = `# ${site.nome}

> ${site.profissaoCompleta} em ${site.cidade}. Portfólio, serviços e contato.

Atendimento no ${site.salao}, em ${site.cidade}. Agendamento pelo WhatsApp: ${site.whatsapp.rotulo} (${site.whatsapp.url}). Instagram: ${site.instagram.rotulo} (${site.instagram.url}).

## Serviços

${servicos.map((s) => `- ${s.completo}: ${s.frase}`).join('\n')}

## Páginas

${paginas.map((p) => `- [${p.nome}](${enderecoDe(p.rota)}): ${p.descricao}`).join('\n')}
`

export async function escreverArquivosPublicos(pasta = 'dist') {
  await Promise.all([
    writeFile(`${pasta}/sitemap.xml`, sitemap),
    writeFile(`${pasta}/robots.txt`, robots),
    writeFile(`${pasta}/llms.txt`, llms),
    // Mapa interno do build; não é para publicar.
    rm(`${pasta}/.vite`, { recursive: true, force: true }),
  ])
  const faltando = (await readFile(`${pasta}/privacidade.html`, 'utf8')).match(
    /\[PREENCHER:[^\]]*\]/g,
  )
  if (faltando)
    console.warn(
      `\nPRIVACIDADE INCOMPLETA: preencher em src/content/legal.ts antes de publicar:\n${faltando.join('\n')}\n`,
    )
  if (publicacao.provisorio)
    console.warn(
      '\nENDEREÇO PROVISÓRIO: todas as páginas saíram com noindex. No lançamento, ajustar src/content/publicacao.ts.\n',
    )
}
