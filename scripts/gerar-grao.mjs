// Gera a textura granulada do fundo, uma para cada tema. Só precisa rodar de novo para mudar a força.
import sharp from 'sharp'

// Exibida na metade do tamanho (utility `granulado`), para o grão ficar fino.
const LADO = 256
const NIVEIS = 6 // poucos níveis de transparência: arquivo leve, mesmo efeito
const GRAOS = {
  claro: { cor: [43, 29, 22], forca: 0.12 },
  escuro: { cor: [240, 233, 226], forca: 0.105 },
}

for (const [tema, { cor, forca }] of Object.entries(GRAOS)) {
  const pontos = Buffer.alloc(LADO * LADO * 4)
  for (let i = 0; i < LADO * LADO; i++) {
    // A potência deixa poucos pontos fortes: o grão aparece sem escurecer o fundo.
    const nivel = Math.round(Math.random() ** 4 * (NIVEIS - 1)) / (NIVEIS - 1)
    pontos.set([...cor, Math.round(nivel * forca * 255)], i * 4)
  }
  await sharp(pontos, { raw: { width: LADO, height: LADO, channels: 4 } })
    .png({ palette: true, colours: NIVEIS, dither: 0, compressionLevel: 9 })
    .toFile(`src/assets/grao-${tema}.png`)
}
