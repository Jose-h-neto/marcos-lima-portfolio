<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import BaseIcon from './BaseIcon.vue'
import CampoForm from './CampoForm.vue'

// O campo continua nativo, para digitar a data. Só o calendário é nosso, porque o do navegador
// não aceita estilo. No toque fica o seletor do próprio celular, melhor para o dedo.
defineOptions({ inheritAttrs: false })
defineProps<{ rotulo: string }>()
const valor = defineModel<string>({ required: true })

const SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
const caixa = useTemplateRef('caixa')
const botao = useTemplateRef('botao')
const aberto = ref(false)
const hoje = ref(new Date())
/** Dia com o foco do teclado. O mês à vista é sempre o dele. */
const dia = ref(new Date())

const iso = (d: Date) =>
  [
    String(d.getFullYear()).padStart(4, '0'),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-')

const mes = computed(() =>
  dia.value.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }),
)
const dias = computed(() => {
  const [ano, m] = [dia.value.getFullYear(), dia.value.getMonth()]
  const total = new Date(ano, m + 1, 0).getDate()
  return Array.from({ length: total }, (_, i) => new Date(ano, m, i + 1))
})
const semAnterior = computed(() => iso(dia.value).slice(0, 7) <= iso(hoje.value).slice(0, 7))

function abrir() {
  if (aberto.value || !matchMedia('(pointer: fine)').matches) return
  hoje.value = new Date()
  dia.value = valor.value >= iso(hoje.value) ? new Date(`${valor.value}T00:00`) : hoje.value
  aberto.value = true
}

function fechar(devolverFoco = false) {
  aberto.value = false
  if (devolverFoco) botao.value?.focus()
}

async function focarDia() {
  await nextTick()
  caixa.value?.querySelector<HTMLElement>('[data-dia][tabindex="0"]')?.focus()
}

function alternar() {
  if (aberto.value) return fechar()
  abrir()
  focarDia()
}

function irPara(d: Date) {
  dia.value = iso(d) < iso(hoje.value) ? hoje.value : d
}

function mudarMes(passo: number) {
  const [ano, m] = [dia.value.getFullYear(), dia.value.getMonth() + passo]
  // Mantém o dia; de 31 para um mês mais curto, fica no último.
  irPara(new Date(ano, m, Math.min(dia.value.getDate(), new Date(ano, m + 1, 0).getDate())))
}

function escolher(d: Date) {
  valor.value = iso(d)
  fechar(true)
}

const PASSOS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }
function aoTeclar(evento: KeyboardEvent) {
  if (evento.key === 'PageUp' || evento.key === 'PageDown') {
    evento.preventDefault()
    mudarMes(evento.key === 'PageUp' ? -1 : 1)
    focarDia()
    return
  }
  const passo = PASSOS[evento.key]
  if (!passo) return
  evento.preventDefault()
  const d = new Date(dia.value)
  d.setDate(d.getDate() + passo)
  irPara(d)
  focarDia()
}

function aoClicarFora(evento: PointerEvent) {
  if (!caixa.value?.contains(evento.target as Node)) fechar()
}

function aoSairFoco(evento: FocusEvent) {
  if (evento.relatedTarget && !caixa.value?.contains(evento.relatedTarget as Node)) fechar()
}

onMounted(() => document.addEventListener('pointerdown', aoClicarFora))
onBeforeUnmount(() => document.removeEventListener('pointerdown', aoClicarFora))
</script>

<template>
  <div ref="caixa" class="relative" @keydown.esc="fechar(true)" @focusout="aoSairFoco">
    <CampoForm
      v-model="valor"
      :rotulo="rotulo"
      v-bind="$attrs"
      type="date"
      max="9999-12-31"
      @click="abrir"
    />
    <button
      ref="botao"
      type="button"
      class="abre absolute right-0 bottom-0 h-12 w-11 cursor-pointer place-items-center justify-end"
      aria-label="Abrir calendário"
      aria-haspopup="dialog"
      :aria-expanded="aberto"
      @click="alternar"
    >
      <BaseIcon nome="agenda" class="size-5" />
    </button>

    <div
      v-if="aberto"
      class="calendario absolute top-full right-0 z-10 w-80 max-w-[calc(100vw-48px)] bg-fundo-alt p-esp-3"
      role="dialog"
      aria-label="Escolher a data"
    >
      <div class="flex items-center justify-between">
        <button
          type="button"
          class="aperta passo"
          aria-label="Mês anterior"
          :disabled="semAnterior"
          @click="mudarMes(-1)"
        >
          <BaseIcon nome="seta" class="size-5 rotate-180" />
        </button>
        <p class="font-display first-letter:uppercase" aria-live="polite">{{ mes }}</p>
        <button type="button" class="aperta passo" aria-label="Próximo mês" @click="mudarMes(1)">
          <BaseIcon nome="seta" class="size-5" />
        </button>
      </div>

      <div class="grade mt-esp-2" aria-hidden="true">
        <span v-for="(letra, i) in SEMANA" :key="i" class="rotulo text-texto-fraco">{{
          letra
        }}</span>
      </div>
      <div class="grade" @keydown="aoTeclar">
        <button
          v-for="(d, i) in dias"
          :key="iso(d)"
          type="button"
          data-dia
          class="dia"
          :style="i === 0 ? { gridColumnStart: d.getDay() + 1 } : undefined"
          :disabled="iso(d) < iso(hoje)"
          :tabindex="iso(d) === iso(dia) ? 0 : -1"
          :aria-label="
            d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
          "
          :aria-pressed="iso(d) === valor"
          :aria-current="iso(d) === iso(hoje) ? 'date' : undefined"
          @click="escolher(d)"
        >
          <span class="texto-centrado">{{ d.getDate() }}</span>
        </button>
      </div>

      <button
        v-if="valor"
        type="button"
        class="rotulo mt-esp-2 min-h-11 cursor-pointer px-esp-2 hover:underline"
        @click="((valor = ''), fechar(true))"
      >
        Limpar
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Com mouse, some o ícone do navegador e entra o nosso. */
.abre {
  display: none;
}

@media (pointer: fine) {
  .abre {
    display: grid;
  }

  :deep(input::-webkit-calendar-picker-indicator) {
    display: none;
  }
}

.grade {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  place-items: center;
}

.grade > .rotulo {
  padding-block: 8px;
  letter-spacing: 0;
}

.passo,
.dia {
  display: grid;
  place-items: center;
  width: 100%;
  height: 40px;
  font-size: var(--text-pequeno);
  cursor: pointer;
}

.passo {
  width: 44px;
}

.passo:disabled,
.dia:disabled {
  opacity: 0.4;
  cursor: default;
}

.dia:not(:disabled):hover {
  background: var(--linha);
}

.dia[aria-current] {
  font-weight: 300;
  text-decoration: underline;
  text-underline-offset: 5px;
}

.dia[aria-pressed='true'],
.dia[aria-pressed='true']:hover {
  color: var(--acento-texto);
  background: var(--acento);
}

.dia:focus-visible {
  outline-offset: -2px;
}

@media (prefers-reduced-motion: no-preference) {
  .dia {
    transition: background-color 0.2s;
  }

  .calendario {
    animation: descer 0.35s var(--ease-entrada);
  }
}

@keyframes descer {
  from {
    clip-path: inset(0 0 100%);
  }
  to {
    clip-path: inset(0);
  }
}
</style>
