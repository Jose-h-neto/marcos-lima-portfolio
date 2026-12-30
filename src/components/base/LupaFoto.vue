<script setup lang="ts">
import { onBeforeUnmount, reactive, ref, useTemplateRef } from 'vue'

// Amplia a foto no lugar dela, para ver a maquiagem de perto. O mouse passeia pela foto;
// no toque, arrasta. Clicar, tocar ou Esc volta.
const ZOOM = 2.3
const DURACAO = 450
const TOQUE = 8 // px: abaixo disso, foi toque e não arrasto

const ampliada = defineModel<boolean>({ required: true })
const camada = useTemplateRef('camada')
const foto = ref<{ src: string; alt: string; previa: string; caixa: Record<string, string> }>()
const vista = reactive({ x: 0, y: 0, zoom: 1 })
let sobra = { x: 0, y: 0 }
let arrasto: { x: number; y: number; vistaX: number; vistaY: number; andou: boolean } | undefined
let saida: ReturnType<typeof setTimeout> | undefined

const limitar = (valor: number, maximo: number) => Math.max(-maximo, Math.min(maximo, valor))

function mover(x: number, y: number) {
  vista.x = limitar(x, sobra.x)
  vista.y = limitar(y, sobra.y)
}

/** `ponto` é onde a pessoa clicou; sem ele, amplia pelo centro. */
function abrir(img: HTMLImageElement, src: string, ponto?: { x: number; y: number }) {
  const area = camada.value?.getBoundingClientRect()
  if (!area) return
  clearTimeout(saida)
  const { left, top, width, height } = img.getBoundingClientRect()
  foto.value = {
    src,
    alt: img.alt,
    previa: `url("${img.currentSrc}")`,
    caixa: {
      left: `${left - area.left}px`,
      top: `${top - area.top}px`,
      width: `${width}px`,
      height: `${height}px`,
    },
  }
  sobra = {
    x: Math.max(0, (width * ZOOM - area.width) / 2),
    y: Math.max(0, (height * ZOOM - area.height) / 2),
  }
  Object.assign(vista, { x: 0, y: 0, zoom: 1 })
  ampliada.value = true
  // Espera a foto aparecer no tamanho original para o crescimento ser visto.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (!ampliada.value) return
      vista.zoom = ZOOM
      if (ponto)
        mover((left + width / 2 - ponto.x) * (ZOOM - 1), (top + height / 2 - ponto.y) * (ZOOM - 1))
    }),
  )
}

function fechar() {
  if (!ampliada.value) return
  ampliada.value = false
  arrasto = undefined
  Object.assign(vista, { x: 0, y: 0, zoom: 1 })
  const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  saida = setTimeout(() => (foto.value = undefined), parado ? 0 : DURACAO)
}

function andar(dx: number, dy: number) {
  mover(vista.x + dx, vista.y + dy)
}

function aoApertar(evento: PointerEvent) {
  arrasto = {
    x: evento.clientX,
    y: evento.clientY,
    vistaX: vista.x,
    vistaY: vista.y,
    andou: false,
  }
}

function aoMover(evento: PointerEvent) {
  if (!ampliada.value) return
  if (evento.pointerType === 'mouse') {
    const area = camada.value?.getBoundingClientRect()
    if (!area) return
    const meio = { x: area.left + area.width / 2, y: area.top + area.height / 2 }
    mover(
      ((meio.x - evento.clientX) / (area.width / 2)) * sobra.x,
      ((meio.y - evento.clientY) / (area.height / 2)) * sobra.y,
    )
    return
  }
  if (!arrasto) return
  const [dx, dy] = [evento.clientX - arrasto.x, evento.clientY - arrasto.y]
  if (Math.hypot(dx, dy) > TOQUE) arrasto.andou = true
  if (arrasto.andou) mover(arrasto.vistaX + dx, arrasto.vistaY + dy)
}

// Ao soltar, e não no clique: depois de um arrasto rápido o celular descarta o clique seguinte.
function aoSoltar() {
  const tocou = arrasto && !arrasto.andou
  arrasto = undefined
  if (tocou) fechar()
}

onBeforeUnmount(() => clearTimeout(saida))
defineExpose({ abrir, fechar, andar })
</script>

<template>
  <div
    ref="camada"
    data-cursor="reduzir"
    class="camada"
    :class="{ ativa: foto, 'ampliada granulado': ampliada }"
    @pointerdown="aoApertar"
    @pointermove="aoMover"
    @pointercancel="arrasto = undefined"
    @pointerup="aoSoltar"
  >
    <img
      v-if="foto"
      :src="foto.src"
      :alt="foto.alt"
      draggable="false"
      :style="{
        ...foto.caixa,
        backgroundImage: foto.previa,
        transform: `translate(${vista.x}px, ${vista.y}px) scale(${vista.zoom})`,
        transitionDuration: `${DURACAO}ms`,
      }"
    />
  </div>
</template>

<style scoped>
.camada {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  transition: background-color 0.3s;
}

/* Segue recebendo o toque até a foto voltar, para o clique não cair na foto de trás. */
.camada.ativa {
  pointer-events: auto;
}

/* As fotos vizinhas somem atrás do fundo enquanto a ampliada ocupa a tela. */
.camada.ampliada {
  background-color: var(--fundo);
  cursor: zoom-out;
  touch-action: none;
}

img {
  position: absolute;
  max-width: none;
  background-size: cover;
  transition: transform var(--ease-entrada);
  user-select: none;
}

@media (prefers-reduced-motion: reduce) {
  .camada,
  img {
    transition: none;
  }
}
</style>
