<script setup lang="ts">
import { ref } from 'vue'
import type { Foto } from '@/content/ensaios'
import BaseIcon from './BaseIcon.vue'

// Galeria do design system: as tiras cedem espaço à escolhida (hover, toque ou teclado).
// Na tira aberta aparece "Ver ensaio"; clicar de novo na foto faz o mesmo.
const props = defineProps<{ fotos: Foto[] }>()
const emit = defineEmits<{ abrir: [indice: number] }>()

const escolhida = ref(0)

function aoClicar(i: number) {
  if (escolhida.value === i) emit('abrir', i)
  else escolhida.value = i
}

// No toque, o navegador simula hover antes do clique: só o mouse abre a tira ao passar.
function aoEntrar(evento: PointerEvent, i: number) {
  if (evento.pointerType === 'mouse') escolhida.value = i
}
</script>

<template>
  <ul class="tiras" data-galeria>
    <li
      v-for="(foto, i) in props.fotos"
      :key="foto.src"
      :class="{ aberta: i === escolhida }"
      @pointerenter="aoEntrar($event, i)"
    >
      <button
        type="button"
        class="block size-full cursor-pointer"
        :aria-expanded="i === escolhida"
        @click="aoClicar(i)"
      >
        <img
          :src="foto.src"
          :srcset="foto.srcset"
          sizes="(max-width: 760px) 100vw, 60vw"
          :alt="foto.alt"
          loading="lazy"
          class="size-full object-cover object-[50%_25%]"
        />
      </button>
      <button
        type="button"
        class="ver aperta absolute bottom-esp-3 left-esp-3 inline-flex min-h-12 cursor-pointer items-center gap-esp-2 bg-fundo px-esp-3 text-botao font-semibold tracking-[0.14em] whitespace-nowrap uppercase"
        @click="emit('abrir', i)"
      >
        <span class="texto-centrado">Ver ensaio</span>
        <BaseIcon nome="seta" />
      </button>
    </li>
  </ul>
</template>

<style scoped>
.tiras {
  display: flex;
  gap: 6px;
}

li {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  transition: flex-grow 0.9s var(--ease-cena);
}

li.aberta {
  flex-grow: 3.6;
}

li > button:first-child:focus-visible {
  outline-offset: -4px;
}

/* O botão espera a tira terminar de abrir: uma coisa se move por vez. */
.ver {
  visibility: hidden;
  opacity: 0;
}

.aberta .ver {
  visibility: visible;
  opacity: 1;
  transition:
    opacity 0.3s 0.7s,
    scale 0.3s var(--ease-entrada);
}

/* No celular as tiras deitam, para a foto aberta ter largura. */
@media (max-width: 760px) {
  .tiras {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  li,
  .aberta .ver {
    transition: none;
  }
}
</style>
