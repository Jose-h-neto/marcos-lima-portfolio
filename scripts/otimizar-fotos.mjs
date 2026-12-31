// Gera as versões web das fotos de assets/<ensaio>/ e a lista usada pelo site.
// Rodar com `npm run fotos` sempre que entrar ou sair foto.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const ORIGEM = 'assets'
const DESTINO = 'src/assets/ensaios'
// `g` é a de ampliar. As outras existem para cada tela baixar só o que precisa.
const LARGURAS = { mini: 480, p: 800, m: 1200, g: 2000 }

await rm(DESTINO, { recursive: true, force: true })
await mkdir(DESTINO, { recursive: true })

const pastas = (await readdir(ORIGEM, { withFileTypes: true })).filter((e) => e.isDirectory())
const lista = {}

for (const { name: ensaio } of pastas) {
  const arquivos = (await readdir(`${ORIGEM}/${ensaio}`)).filter((f) => f.endsWith('.jpg')).sort()
  if (!arquivos.length) continue

  lista[ensaio] = await Promise.all(
    arquivos.map(async (arquivo) => {
      const nome = arquivo.replace('.jpg', '')
      const gerar = (tamanho) =>
        sharp(`${ORIGEM}/${ensaio}/${arquivo}`)
          .rotate()
          .resize({ width: LARGURAS[tamanho], withoutEnlargement: true })
          .webp({ quality: tamanho === 'g' ? 80 : 70 })
          .toFile(`${DESTINO}/${nome}-${tamanho}.webp`)
      const [g] = await Promise.all(['g', 'm', 'p', 'mini'].map(gerar))
      return { nome, largura: g.width, altura: g.height }
    }),
  )
}

await writeFile('src/content/ensaios.json', JSON.stringify(lista, null, 2) + '\n')
console.log(`${Object.values(lista).flat().length} fotos em ${Object.keys(lista).length} ensaios`)
