<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import LogoMarca from '@/components/base/LogoMarca.vue'
import { introAtiva, liberarSite } from '@/composables/intro'

// Logo, um traço vem de cima e outro de baixo, eles se unem, abrem e escurecem a tela, o site aparece.
// Qualquer toque, tecla ou rolagem pula.
// Já vem no HTML, por cima da página pronta, e só aparece com `data-intro` (ver o fim do arquivo).
const naTela = ref(true)
const visivel = ref(true)
const linha = useTemplateRef('linha')
const saindo = ref(false)

const controle = new AbortController()
let limite: ReturnType<typeof setTimeout> | undefined

function sair() {
  if (saindo.value) return
  controle.abort()
  clearTimeout(limite)
  saindo.value = true
  liberarSite()
}

// Aberto em segundo plano, espera a aba aparecer.
function comecar() {
  if (document.hidden) return
  visivel.value = true
  limite ??= setTimeout(sair, 5000)
}

onMounted(() => {
  if (!introAtiva.value) {
    naTela.value = false
    return
  }
  visivel.value = !document.hidden
  const { signal } = controle
  for (const evento of ['pointerdown', 'keydown', 'wheel', 'touchmove'])
    window.addEventListener(evento, sair, { signal, passive: true })
  document.addEventListener('visibilitychange', comecar, { signal })
  comecar()
  // Em conexão lenta, a animação pode ter acabado antes de o app chegar.
  if (linha.value?.getAnimations().every((a) => a.playState === 'finished')) sair()
})

onBeforeUnmount(() => {
  controle.abort()
  clearTimeout(limite)
})

function aoTerminar(evento: AnimationEvent) {
  if (evento.animationName.startsWith('abrir')) sair()
}
</script>

<template>
  <div
    v-if="naTela"
    class="intro fixed inset-0 z-100 grid place-items-center bg-fundo"
    :class="{ saindo, parada: !visivel }"
    aria-hidden="true"
    @transitionend.self="naTela = false"
  >
    <span ref="linha" class="linha absolute inset-0" @animationend="aoTerminar" />
    <LogoMarca versao="beauty" class="logo relative h-(--logo)" />
  </div>
</template>

<style scoped>
.intro {
  --logo: clamp(64px, 8vw, 116px);
  transition: opacity 0.6s var(--ease-entrada);
}

.intro.saindo {
  opacity: 0;
  pointer-events: none;
}

.logo {
  animation:
    surgir 0.6s linear both,
    sumir 0.25s 1.6s linear forwards;
}

/*
 * Os traços e a tela escura são a mesma peça, vista por um recorte fino que depois se abre.
 * Eles param a 32px da logo, para não cortar o nome, e só se unem quando ela some.
 */
.linha {
  --meia: 0.5px;
  color: color-mix(in oklab, var(--texto) 40%, var(--fundo));
  background:
    linear-gradient(currentColor, currentColor) top / 100% 0 no-repeat,
    linear-gradient(currentColor, currentColor) bottom / 100% 0 no-repeat;
  clip-path: inset(0 calc(50% - var(--meia)));
  animation:
    chegar 1.05s 0.45s var(--ease-cena) forwards,
    unir 0.25s 1.82s var(--ease-entrada) forwards,
    abrir 0.8s 1.9s var(--ease-cena) forwards;
}

.parada > * {
  animation-play-state: paused;
}

@keyframes surgir {
  from {
    opacity: 0;
  }
}

/* Em tela de alta resolução dá para ser mais fina que 1px. */
@media (min-resolution: 1.5dppx) {
  .linha {
    --meia: 0.25px;
  }
}

@keyframes sumir {
  to {
    opacity: 0;
  }
}

@keyframes chegar {
  to {
    background-size: 100% calc(50% - var(--logo) / 2 - 32px);
  }
}

@keyframes unir {
  from {
    background-size: 100% calc(50% - var(--logo) / 2 - 32px);
  }
  to {
    background-size: 100% 50.1%;
  }
}

@keyframes abrir {
  /* Troca de cor enquanto ainda é uma linha fina. */
  25%,
  to {
    color: var(--cortina);
  }
  to {
    clip-path: inset(0);
  }
}
</style>

<style>
/* Sem a marca que o JavaScript põe no <html>, a intro não existe. Saindo, ela ainda precisa esmaecer. */
html:not([data-intro]) .intro:not(.saindo) {
  display: none;
}
</style>
