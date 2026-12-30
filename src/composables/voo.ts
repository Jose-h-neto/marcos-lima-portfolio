import type { Foto } from '@/content/ensaios'

/*
 * A foto cresce do lugar dela na galeria até a tela cheia, e volta ao fechar.
 * Movimento adaptado do Masonry do Vue Bits (https://vue-bits.dev), © 2025 David Haz,
 * licença MIT + Commons Clause.
 */
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)' // igual a --ease-entrada

/** A foto na galeria da página (`data-galeria`), se estiver à vista. */
export function naGaleria(foto: Foto | undefined) {
  const img = [...document.querySelectorAll<HTMLImageElement>('[data-galeria] img')].find(
    (el) => el.getAttribute('src') === foto?.src,
  )
  const caixa = img?.parentElement?.getBoundingClientRect()
  return caixa && caixa.bottom > 0 && caixa.top < window.innerHeight ? img : undefined
}

function quadroDe(img: HTMLImageElement): Keyframe {
  // A moldura, e não a imagem, que pode estar com o zoom do mouse.
  const moldura = img.closest('[data-galeria]') ? (img.parentElement ?? img) : img
  const { left, top, width, height } = moldura.getBoundingClientRect()
  return {
    left: `${left}px`,
    top: `${top}px`,
    width: `${width}px`,
    height: `${height}px`,
    objectPosition: getComputedStyle(img).objectPosition,
  }
}

/** Põe uma cópia da foto em `palco` e leva de um lugar ao outro. Quem chama remove a cópia. */
export function voar(
  palco: HTMLElement,
  de: HTMLImageElement,
  para: HTMLImageElement,
  duration: number,
) {
  const copia = document.createElement('img')
  copia.src = de.currentSrc || de.src
  copia.alt = ''
  Object.assign(copia.style, {
    position: 'fixed',
    zIndex: '1',
    maxWidth: 'none',
    objectFit: 'cover',
    pointerEvents: 'none',
  })
  const quadros = [quadroDe(de), quadroDe(para)]
  palco.append(copia)
  const { finished } = copia.animate(quadros, { duration, easing: EASE, fill: 'both' })
  return { copia, finished }
}
