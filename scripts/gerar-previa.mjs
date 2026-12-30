// Gera public/previa.jpg, a imagem que aparece quando o link é enviado no WhatsApp ou em redes.
import sharp from 'sharp'

await sharp('assets/coque-olho-esfumado/coque-olho-esfumado-01.jpg')
  .rotate()
  .extract({ left: 0, top: 890, width: 2816, height: 1478 }) // da sobrancelha à boca
  .resize(1200, 630)
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/previa.jpg')
