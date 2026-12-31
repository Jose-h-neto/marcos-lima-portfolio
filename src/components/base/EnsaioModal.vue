<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { naGaleria, voar } from '@/composables/voo'
import { fotosDoEnsaio, type NomeEnsaio } from '@/content/ensaios'
import { linkWhatsapp, mensagens } from '@/content/site'
import BaseButton from './BaseButton.vue'
import BaseIcon from './BaseIcon.vue'
import LupaFoto from './LupaFoto.vue'

// Ensaio em tela cheia. As fotos formam uma tira que rola com encaixe: as vizinhas aparecem
// dos lados, então dá para ver que há mais, e o arrastar no celular é nativo.
const dialogo = ref<HTMLDialogElement>()
const trilha = ref<HTMLElement>()
const ensaio = ref<NomeEnsaio>()
const atual = ref(0)
const tocando = ref(false)
const conteudo = ref<HTMLElement>()
const lupa = ref<InstanceType<typeof LupaFoto>>()
const ampliada = ref(false)

const fotos = computed(() => (ensaio.value ? fotosDoEnsaio(ensaio.value) : []))
const varias = computed(() => fotos.value.length > 1)

async function abrir(nome: NomeEnsaio, indice = 0) {
  ensaio.value = nome
  atual.value = indice
  tocando.value = !semMovimento()
  await nextTick()
  dialogo.value?.showModal()
  await irPara(indice, 'instant')
  entrar()
}

const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const fotoAtual = () => trilha.value?.children[atual.value] as HTMLImageElement | undefined

// A cópia que voa entre a galeria e a tela cheia, e a foto escondida enquanto isso.
let copia: HTMLElement | undefined
let escondida: HTMLElement | undefined
let fechando = false

function pousar() {
  copia?.remove()
  copia = undefined
  if (escondida) escondida.style.visibility = ''
  escondida = undefined
}

function transicao(origem: HTMLImageElement, abrindo: boolean, duracao: number) {
  const palco = dialogo.value
  const destino = fotoAtual()
  if (!palco || !destino) return
  pousar()
  const voo = abrindo
    ? voar(palco, origem, destino, duracao)
    : voar(palco, destino, origem, duracao)
  copia = voo.copia
  escondida = origem
  origem.style.visibility = 'hidden'

  const fundo = getComputedStyle(palco).backgroundColor
  const direction = abrindo ? 'normal' : 'reverse'
  palco.animate([{ backgroundColor: 'transparent' }, { backgroundColor: fundo }], {
    duration: duracao * 0.7,
    direction,
    fill: 'both',
  })
  conteudo.value?.animate(
    abrindo ? [{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }] : { opacity: [1, 0] },
    { duration: abrindo ? duracao : 160, fill: 'both' },
  )
  return voo.finished
}

async function entrar() {
  const origem = semMovimento() ? undefined : naGaleria(fotos.value[atual.value])
  const destino = fotoAtual()
  if (!origem || !destino) return
  const estaCopia = transicao(origem, true, 520) && copia
  // A cópia só sai quando a foto grande já pode aparecer no lugar dela.
  await Promise.all([
    new Promise((seguir) => setTimeout(seguir, 560)),
    Promise.race([
      destino.decode().catch(() => {}),
      new Promise((seguir) => setTimeout(seguir, 2500)),
    ]),
  ])
  if (copia === estaCopia) pousar()
}

// Clicar na foto do meio amplia; nas vizinhas, vai até elas.
let tocavaAntes = false

function ampliar(ponto?: { x: number; y: number }) {
  const img = fotoAtual()
  const foto = fotos.value[atual.value]
  if (!img || !foto || copia || fechando) return
  tocavaAntes = tocando.value
  tocando.value = false
  lupa.value?.abrir(img, foto.grande, ponto)
}

// O passeio automático continua de onde estava.
watch(ampliada, (ligada) => {
  if (!ligada && !fechando) tocando.value = tocavaAntes
})

function aoClicarFoto(indice: number, evento: MouseEvent) {
  if (indice === atual.value) ampliar({ x: evento.clientX, y: evento.clientY })
  else irPara(indice)
}

function voltar() {
  if (ampliada.value) lupa.value?.fechar()
  else fechar()
}

function aoTeclarLado(passo: 1 | -1) {
  if (ampliada.value) lupa.value?.andar(passo * -120, 0)
  else irPara(atual.value + passo)
}

function aoTeclarAltura(evento: KeyboardEvent, passo: 1 | -1) {
  if (!ampliada.value) return
  evento.preventDefault()
  lupa.value?.andar(0, passo * -120)
}

async function fechar() {
  if (fechando) return
  tocavaAntes = false
  lupa.value?.fechar()
  const origem = semMovimento() ? undefined : naGaleria(fotos.value[atual.value])
  if (origem) {
    fechando = true
    tocando.value = false
    await transicao(origem, false, 380)?.catch(() => {})
  }
  dialogo.value?.close()
}

function aoFechar() {
  pousar()
  fechando = false
  dialogo.value?.getAnimations().forEach((animacao) => animacao.cancel())
  ensaio.value = undefined
}

const centro = (el: HTMLElement) => el.offsetLeft + el.offsetWidth / 2

// `atual` muda antes de rolar. Se mudasse no meio, o novo layout faria o navegador
// encaixar de volta na foto anterior e a rolagem não sairia do lugar.
async function irPara(indice: number, behavior: ScrollBehavior = 'auto') {
  if (fechando) return
  lupa.value?.fechar()
  const total = fotos.value.length
  const novo = (indice + total) % total
  if (novo !== atual.value) pousar()
  atual.value = novo
  await nextTick()
  const caixa = trilha.value
  const alvo = caixa?.children[atual.value] as HTMLElement | undefined
  if (caixa && alvo) caixa.scrollTo({ left: centro(alvo) - caixa.clientWidth / 2, behavior })
}

// Arrastou com o dedo: acerta a foto atual só quando a rolagem para.
let parada: ReturnType<typeof setTimeout> | undefined

function aoRolar() {
  clearTimeout(parada)
  parada = setTimeout(() => {
    const caixa = trilha.value
    if (!caixa) return
    const meio = caixa.scrollLeft + caixa.clientWidth / 2
    const distancias = [...caixa.children].map((el) => Math.abs(centro(el as HTMLElement) - meio))
    atual.value = distancias.indexOf(Math.min(...distancias))
  }, 120)
}

defineExpose({ abrir })
</script>

<template>
  <dialog
    ref="dialogo"
    aria-label="Fotos do ensaio"
    class="granulado m-0 h-dvh max-h-none w-screen max-w-none bg-fundo text-texto backdrop:bg-transparent"
    @close="aoFechar"
    @cancel.prevent="voltar"
    @keydown.esc.prevent="voltar"
    @keydown.left.prevent="aoTeclarLado(-1)"
    @keydown.right.prevent="aoTeclarLado(1)"
    @keydown.up="aoTeclarAltura($event, -1)"
    @keydown.down="aoTeclarAltura($event, 1)"
  >
    <div v-if="ensaio" ref="conteudo" class="flex h-full flex-col gap-esp-3 py-esp-3">
      <div class="flex items-center justify-between px-esp-4">
        <BaseButton :href="linkWhatsapp(mensagens.ensaio)"
          ><span class="max-md:sr-only">Chamar no </span>WhatsApp</BaseButton
        >
        <button
          type="button"
          autofocus
          class="aperta inline-flex min-h-12 cursor-pointer items-center gap-esp-2 bg-texto px-esp-3 text-botao font-light tracking-[0.14em] text-fundo uppercase"
          @click="fechar"
        >
          <span class="texto-centrado">Voltar</span>
          <BaseIcon nome="fechar" />
        </button>
      </div>

      <div class="palco relative min-h-0 flex-1">
        <div
          ref="trilha"
          class="trilha size-full"
          tabindex="0"
          role="group"
          aria-label="Foto em destaque. As setas do teclado trocam a foto"
          @scroll="aoRolar"
        >
          <img
            v-for="(foto, i) in fotos"
            :key="foto.src"
            :src="foto.src"
            :srcset="foto.srcset"
            sizes="(max-width: 760px) 84vw, 70vw"
            :alt="foto.alt"
            :aria-hidden="i !== atual"
            :style="{ '--p': foto.largura / foto.altura }"
            :class="{ apagada: i !== atual }"
            :data-cursor="i === atual ? 'ampliar' : 'clique'"
            @click="aoClicarFoto(i, $event)"
          />
        </div>
        <LupaFoto ref="lupa" v-model="ampliada" />
      </div>

      <!-- Conta ao leitor de tela qual foto entrou. No passeio automático fica quieto. -->
      <p class="sr-only" :aria-live="tocando ? 'off' : 'polite'">
        Foto {{ atual + 1 }} de {{ fotos.length }}: {{ fotos[atual]?.alt }}
      </p>

      <div class="flex items-end justify-center gap-esp-2 px-esp-4">
        <button
          v-for="(foto, i) in varias ? fotos : []"
          :key="foto.src"
          type="button"
          class="miniatura"
          :aria-label="`Foto ${i + 1} de ${fotos.length}`"
          :aria-current="i === atual"
          @click="irPara(i)"
        >
          <img
            :src="foto.src"
            alt=""
            class="aspect-square w-full object-cover object-[50%_25%]"
            :class="{ apagada: i !== atual }"
          />
          <!-- O fio marca o tempo. Quando termina, passa para a próxima. -->
          <span class="fio">
            <span
              v-if="i === atual"
              class="tempo"
              :style="{ animationPlayState: tocando ? 'running' : 'paused' }"
              @animationend="irPara(atual + 1)"
            />
          </span>
        </button>
        <button
          type="button"
          class="aperta grid size-11 flex-none cursor-pointer place-items-center self-center"
          :aria-label="ampliada ? 'Voltar ao tamanho normal' : 'Ampliar a foto'"
          @click="ampliada ? lupa?.fechar() : ampliar()"
        >
          <BaseIcon :nome="ampliada ? 'reduzir' : 'ampliar'" />
        </button>
        <button
          v-if="varias"
          type="button"
          class="aperta -mr-esp-2 grid size-11 flex-none cursor-pointer place-items-center self-center"
          :aria-label="tocando ? 'Pausar as fotos' : 'Passar as fotos'"
          @click="tocando = !tocando"
        >
          <BaseIcon :nome="tocando ? 'pausar' : 'tocar'" />
        </button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
/* A medida das fotos vem daqui, e não da trilha, que tem espaço lateral. */
.palco {
  container-type: size;
}

.trilha {
  position: relative;
  display: flex;
  gap: 6px;
  align-items: center;
  padding-inline: 50%;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  scrollbar-width: none;
}

/* Por dentro, senão sai da tela. */
.trilha:focus-visible {
  outline-offset: -2px;
}

/* A foto inteira, sem corte, sempre deixando a vizinha aparecer. */
.trilha img {
  flex: none;
  width: min(84cqw, 100cqh * var(--p));
  max-width: none;
  aspect-ratio: var(--p);
  scroll-snap-align: center;
  cursor: zoom-in;
}

.trilha .apagada {
  cursor: pointer;
}

.trilha img,
.miniatura img {
  transition: opacity 0.4s;
}

.trilha .apagada {
  opacity: 0.3;
}

.miniatura {
  flex: 0 1 64px;
  min-width: 0;
  cursor: pointer;
}

.miniatura .apagada {
  opacity: 0.55;
}

@media (hover: hover) {
  .miniatura:hover .apagada {
    opacity: 0.85;
  }
}

.fio {
  position: relative;
  display: block;
  height: 2px;
  margin-top: 6px;
}

.tempo {
  position: absolute;
  inset: 0;
  background: var(--texto);
  transform-origin: left;
  animation: tempo 5s linear both;
}

@keyframes tempo {
  from {
    transform: scaleX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .trilha {
    scroll-behavior: auto;
  }

  .tempo[style*='paused'] {
    animation: none;
  }
}
</style>
