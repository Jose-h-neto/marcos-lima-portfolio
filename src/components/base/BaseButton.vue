<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import BaseIcon from './BaseIcon.vue'

// Padrão: texto com seta, sem contorno (decisão do Joseph).
// `solido` é a ação principal: no máximo um por tela.
// Sem `para` nem `href`, é o botão de envio de um formulário.
const props = defineProps<{ para?: string; href?: string; solido?: boolean }>()

const atributos = computed(() => {
  if (props.para) return { to: props.para }
  if (props.href) return { href: props.href, target: '_blank', rel: 'noopener' }
  return { type: 'submit' }
})
</script>

<template>
  <component
    :is="para ? RouterLink : href ? 'a' : 'button'"
    v-bind="atributos"
    class="aperta inline-flex cursor-pointer min-h-12 items-center justify-center gap-esp-2 text-botao font-semibold tracking-[0.14em] uppercase"
    :class="solido ? 'cheio bg-acento px-esp-5 text-acento-texto hover:text-fundo' : 'text-texto'"
  >
    <span class="texto-centrado"><slot /></span>
    <BaseIcon v-if="!solido" nome="seta" />
  </component>
</template>
