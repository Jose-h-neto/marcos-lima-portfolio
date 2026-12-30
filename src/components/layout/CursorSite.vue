<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import BaseIcon from '@/components/base/BaseIcon.vue'

/*
 * Complemento do cursor, em teste: um anel em volta dele no que é clicável, uma lupa nas fotos que
 * ampliam e um pulso no clique. O cursor do sistema continua à vista, com o tamanho e o contraste
 * que a pessoa configurou; só dá lugar à lupa, que é grande. Só com mouse e sem movimento reduzido.
 * Para tirar, basta removê-lo do App.vue.
 */
type Modo = 'solto' | 'clique' | 'ampliar' | 'reduzir' | 'nativo'

const cursor = useTemplateRef('cursor')
const onda = useTemplateRef('onda')
const modo = ref<Modo>('solto')
const visivel = ref(false)
const apertado = ref(false)

function modoDe(alvo: EventTarget | null): Modo {
  if (!(alvo instanceof Element)) return 'solto'
  if (alvo.closest('input, textarea, select, option')) return 'nativo'
  const marcado = alvo.closest<HTMLElement>('[data-cursor]')?.dataset.cursor
  if (marcado) return marcado as Modo
  return alvo.closest('a, button:not(:disabled), summary, label') ? 'clique' : 'solto'
}

function aoMover(evento: PointerEvent) {
  const mouse = evento.pointerType === 'mouse'
  const naBarraDeRolagem = evento.clientX >= document.documentElement.clientWidth
  visivel.value = mouse && !naBarraDeRolagem
  if (!mouse) return
  document.documentElement.classList.add('cursor-proprio')
  modo.value = modoDe(evento.target)
  if (cursor.value)
    cursor.value.style.transform = `translate(${evento.clientX}px, ${evento.clientY}px)`
}

function aoApertar(evento: PointerEvent) {
  if (evento.pointerType !== 'mouse') return
  apertado.value = true
  onda.value?.animate(
    [
      { transform: 'scale(1)', opacity: 0.7 },
      { transform: 'scale(3.4)', opacity: 0 },
    ],
    { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
  )
}

const soltar = () => (apertado.value = false)
const sair = () => (visivel.value = false)

// O ensaio abre na camada de cima do navegador. Reabrir o popover põe o cursor acima dele.
let observador: MutationObserver | undefined
function reabrir() {
  cursor.value?.hidePopover()
  cursor.value?.showPopover()
}

const controle = new AbortController()

onMounted(() => {
  const comMouse = matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!comMouse || reduzido || !cursor.value?.showPopover) return
  cursor.value.showPopover()
  observador = new MutationObserver(reabrir)
  observador.observe(document.body, { attributes: true, attributeFilter: ['open'], subtree: true })
  const opcoes = { signal: controle.signal, capture: true, passive: true }
  document.addEventListener('pointermove', aoMover, opcoes)
  document.addEventListener('pointerover', aoMover, opcoes)
  document.addEventListener('pointerdown', aoApertar, opcoes)
  document.addEventListener('pointerup', soltar, opcoes)
  document.addEventListener('pointercancel', soltar, opcoes)
  document.documentElement.addEventListener('pointerleave', sair, { signal: controle.signal })
})

onBeforeUnmount(() => {
  controle.abort()
  observador?.disconnect()
  document.documentElement.classList.remove('cursor-proprio')
})
</script>

<template>
  <div
    ref="cursor"
    popover="manual"
    class="cursor"
    :class="[modo, { visivel: visivel && modo !== 'nativo', apertado }]"
    aria-hidden="true"
  >
    <span ref="onda" class="onda" />
    <span class="bola">
      <BaseIcon v-if="modo === 'ampliar' || modo === 'reduzir'" :nome="modo" class="size-5" />
    </span>
  </div>
</template>

<style scoped>
.cursor {
  position: fixed;
  inset: 0 auto auto 0;
  width: 0;
  height: 0;
  padding: 0;
  margin: 0;
  overflow: visible;
  background: none;
  border: 0;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s;
}

.cursor.visivel {
  opacity: 1;
}

.bola,
.onda {
  position: absolute;
  top: -6px;
  left: -6px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.bola {
  display: grid;
  place-items: center;
  opacity: 0;
  color: var(--acento-texto);
  background: var(--destaque);
  transition:
    opacity 0.2s,
    inset 0.3s var(--ease-entrada),
    width 0.3s var(--ease-entrada),
    height 0.3s var(--ease-entrada),
    scale 0.2s var(--ease-entrada),
    background-color 0.2s,
    box-shadow 0.2s;
}

.onda {
  border: 1px solid var(--destaque);
  opacity: 0;
}

.clique .bola,
.ampliar .bola,
.reduzir .bola {
  opacity: 1;
}

/* Clicável: abre em anel, com o que está embaixo à vista. */
.clique .bola {
  top: -18px;
  left: -18px;
  width: 36px;
  height: 36px;
  background: transparent;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--destaque) 60%, transparent);
}

.ampliar .bola,
.reduzir .bola {
  top: -22px;
  left: -22px;
  width: 44px;
  height: 44px;
}

.apertado .bola {
  scale: 0.8;
}
</style>

<style>
html.cursor-proprio :is(a, button:not(:disabled), summary, label) {
  cursor: pointer;
}

/* O cursor do sistema só some onde a lupa entra no lugar dele. */
html.cursor-proprio :is([data-cursor='ampliar'], [data-cursor='reduzir']),
html.cursor-proprio :is([data-cursor='ampliar'], [data-cursor='reduzir']) * {
  cursor: none !important;
}
</style>
