<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import LogoMarca from '@/components/base/LogoMarca.vue'
import TemaToggle from './TemaToggle.vue'
import { menu, site } from '@/content/site'

// Ao rolar, a barra encolhe e a logo vira o monograma ML.
const compacto = ref(false)

const menuAberto = ref(false)
const detalhes = ref<HTMLDetailsElement>()
const route = useRoute()

// Na home a logo leva "Beauty"; nas outras páginas, não.
const naHome = computed(() => route.path === '/')

// No celular, a barra some no topo da home: fica só um degradê sobre a foto da abertura.
const sobreFoto = computed(() => naHome.value && !compacto.value && !menuAberto.value)

// O router ignora a âncora: sem isto, Serviços ficaria marcado na home inteira.
const atual = (rota: string) => (rota.includes('#') ? 'false' : 'page')

function aoRolar() {
  compacto.value = window.scrollY > 24
}

function aoClicarFora(evento: MouseEvent) {
  if (!detalhes.value?.contains(evento.target as Node)) menuAberto.value = false
}

function fecharComEsc() {
  if (!menuAberto.value) return
  menuAberto.value = false
  detalhes.value?.querySelector('summary')?.focus()
}

watch(
  () => route.fullPath,
  () => (menuAberto.value = false),
)

onMounted(() => {
  aoRolar()
  window.addEventListener('scroll', aoRolar, { passive: true })
  document.addEventListener('click', aoClicarFora)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', aoRolar)
  document.removeEventListener('click', aoClicarFora)
})
</script>

<template>
  <!-- A barra é fixa e o espaço dela é reservado no App: encolher não empurra a página. -->
  <header
    class="barra fixed inset-x-0 top-0 z-20"
    :class="[
      menuAberto ? 'bg-fundo' : 'bg-fundo/50 backdrop-blur-xl escuro:bg-fundo/60',
      { 'sobre-foto': sobreFoto },
    ]"
  >
    <nav
      aria-label="Principal"
      class="container-site flex items-center justify-between transition-[height] duration-300 ease-cena motion-reduce:transition-none"
      :class="compacto ? 'h-12 md:h-14' : 'h-18 md:h-22'"
    >
      <RouterLink
        to="/"
        :aria-label="`${site.nome}, início`"
        class="relative flex h-12 w-40 items-center max-[350px]:w-34 md:h-15 md:w-54"
      >
        <LogoMarca
          :versao="naHome ? 'beauty' : 'sem-beauty'"
          class="transition-opacity duration-300 motion-reduce:transition-none"
          :class="[
            naHome ? 'h-11 max-[350px]:h-9 md:h-15' : 'h-9 max-[350px]:h-8 md:h-13',
            { 'opacity-0': compacto },
          ]"
        />
        <LogoMarca
          versao="selo"
          class="absolute left-0 h-9 md:h-10 transition-opacity duration-300 motion-reduce:transition-none"
          :class="{ 'opacity-0': !compacto }"
        />
      </RouterLink>

      <div class="flex items-center gap-esp-3 md:gap-esp-5">
        <ul class="hidden gap-esp-5 lg:flex">
          <li v-for="item in menu" :key="item.rota">
            <RouterLink :to="item.rota" :aria-current-value="atual(item.rota)" class="link-menu"
              ><span class="texto-centrado">{{ item.nome }}</span></RouterLink
            >
          </li>
        </ul>

        <TemaToggle />

        <details
          ref="detalhes"
          class="lg:hidden"
          :open="menuAberto"
          @toggle="menuAberto = ($event.target as HTMLDetailsElement).open"
          @keydown.esc="fecharComEsc"
        >
          <summary class="rotulo flex min-h-11 cursor-pointer list-none items-center">
            <span class="texto-centrado">Menu</span>
          </summary>
          <ul class="absolute inset-x-0 top-full bg-fundo px-esp-4 pb-esp-4">
            <li v-for="item in menu" :key="item.rota">
              <RouterLink
                :to="item.rota"
                :aria-current-value="atual(item.rota)"
                class="link-menu w-full justify-center"
                @click="menuAberto = false"
              >
                <span class="texto-centrado">{{ item.nome }}</span>
              </RouterLink>
            </li>
          </ul>
        </details>
      </div>
    </nav>
  </header>
</template>

<style scoped>
@media (max-width: 760px) {
  .barra {
    transition: background-color 0.3s;
  }

  .barra::before {
    content: '';
    position: absolute;
    inset: 0 0 -40px;
    z-index: -1;
    background: linear-gradient(rgb(21 16 13 / 0.65), rgb(21 16 13 / 0.46) 50%, transparent);
    opacity: 0;
    transition: opacity 0.3s;
    pointer-events: none;
  }

  .barra.sobre-foto {
    background: transparent;
    backdrop-filter: none;
  }

  .barra.sobre-foto::before {
    opacity: 1;
  }
}

.link-menu {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding-inline: var(--spacing-esp-1);
  font-size: var(--text-corpo);
}

/*
 * Único uso do Batom fora da logo. O fio entra pela esquerda e sai pela direita;
 * ao trocar de página, sai do item antigo enquanto entra no novo.
 */
.link-menu span {
  position: relative;
}

.link-menu span::after {
  content: '';
  position: absolute;
  inset: auto 0 -10px;
  height: 2px;
  background: var(--destaque);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.5s var(--ease-cena);
}

.link-menu:focus-visible span::after,
.link-menu[aria-current='page'] span::after {
  transform: scaleX(1);
  transform-origin: left;
}

@media (hover: hover) {
  .link-menu:hover span::after {
    transform: scaleX(1);
    transform-origin: left;
  }
}

@media (prefers-reduced-motion: reduce) {
  .link-menu span::after {
    transition: none;
  }
}

/* No celular, a lista do menu desce da barra. */
@media (prefers-reduced-motion: no-preference) {
  details[open] ul {
    animation: descer 0.4s var(--ease-entrada);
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

summary::-webkit-details-marker {
  display: none;
}
</style>
