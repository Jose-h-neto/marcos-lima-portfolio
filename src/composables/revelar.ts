import { watch, type Directive } from 'vue'
import { introAtiva } from './intro'

/*
 * Entrada ao rolar, das fotos e das seções da home.
 * - Percurso curto: o olho percebe a chegada sem ter de perseguir o elemento.
 * - Só desacelera: quem entra em cena já vem em movimento e pousa.
 * - O que está na mesma linha anda junto, como uma peça só. A espera é entre linhas,
 *   de cima para baixo, na ordem da leitura.
 * - A opacidade termina antes do movimento: o pouso acontece com a foto já nítida.
 */
const PERCURSO = 28
const DURACAO = 800
const ENTRE_LINHAS = 90
const ESPERA_MAXIMA = 2500
const EASE_ENTRADA = 'cubic-bezier(0.22, 1, 0.36, 1)' // igual a --ease-entrada

const prontas = new Set<HTMLElement>()
let quadro = 0

function mostrar() {
  quadro = 0
  const fila = [...prontas].map((el) => ({ el, topo: el.getBoundingClientRect().top }))
  prontas.clear()
  fila.sort((a, b) => a.topo - b.topo)

  let linha = 0
  let topoDaLinha = fila[0]?.topo ?? 0
  for (const { el, topo } of fila) {
    if (topo - topoDaLinha > 40) {
      linha++
      topoDaLinha = topo
    }
    const tempo = { delay: linha * ENTRE_LINHAS, fill: 'backwards' } as const
    el.style.opacity = ''
    el.animate([{ transform: `translateY(${PERCURSO}px)` }, { transform: 'none' }], {
      ...tempo,
      duration: DURACAO,
      easing: EASE_ENTRADA,
    })
    el.animate({ opacity: [0, 1] }, { ...tempo, duration: DURACAO / 2, easing: 'linear' })
  }
}

function agendar() {
  if (!introAtiva.value) quadro ||= requestAnimationFrame(mostrar)
}

watch(introAtiva, agendar)

/** Só entra com as imagens já carregadas, para não animar um espaço vazio. */
function aguardarImagem(el: HTMLElement) {
  const imagens = [...el.querySelectorAll('img')].filter((img) => !img.complete)
  const pronta = () => {
    if (!el.isConnected) return
    prontas.add(el)
    agendar()
  }
  if (!imagens.length) return pronta()

  const controle = new AbortController()
  const seguir = () => {
    controle.abort()
    clearTimeout(limite)
    pronta()
  }
  const limite = setTimeout(seguir, ESPERA_MAXIMA)
  const contar = () => {
    if (!--faltam) seguir()
  }
  let faltam = imagens.length
  for (const img of imagens) {
    img.addEventListener('load', contar, { signal: controle.signal })
    img.addEventListener('error', contar, { signal: controle.signal })
  }
}

let observador: IntersectionObserver | undefined

// Criado no primeiro uso: no build, que roda sem navegador, ele não existe.
const observar = (el: HTMLElement) => {
  observador ??= new IntersectionObserver(
    (entradas, este) => {
      for (const { isIntersecting, target } of entradas) {
        if (!isIntersecting) continue
        este.unobserve(target)
        aguardarImagem(target as HTMLElement)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )
  observador.observe(el)
}

export const vRevelar: Directive<HTMLElement> = {
  mounted(el) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.style.opacity = '0'
    observar(el)
  },
  unmounted(el) {
    observador?.unobserve(el)
    prontas.delete(el)
  },
}
