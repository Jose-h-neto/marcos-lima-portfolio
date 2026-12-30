<script setup lang="ts">
import { computed, useId } from 'vue'
import BaseIcon from './BaseIcon.vue'

// Campo do design system: só a linha embaixo, que engrossa no foco. Atributos extras vão para o campo.
defineOptions({ inheritAttrs: false })
const props = defineProps<{
  rotulo: string
  erro?: string
  opcoes?: string[]
  longo?: boolean
}>()
const valor = defineModel<string>({ required: true })

const id = useId()
const comum = computed(() => ({
  id,
  class: 'campo',
  'aria-invalid': props.erro ? true : undefined,
  'aria-describedby': props.erro ? `${id}-erro` : undefined,
}))
</script>

<template>
  <div>
    <label :for="id" class="rotulo block text-texto-fraco">{{ rotulo }}</label>
    <div v-if="opcoes" class="relative">
      <select v-model="valor" v-bind="{ ...$attrs, ...comum }">
        <option value="">Escolha</option>
        <option v-for="opcao in opcoes" :key="opcao">{{ opcao }}</option>
      </select>
      <BaseIcon nome="abrir" class="caret pointer-events-none absolute top-3.5 right-0 size-5" />
    </div>
    <textarea v-else-if="longo" v-model="valor" rows="4" v-bind="{ ...$attrs, ...comum }" />
    <input v-else v-model="valor" v-bind="{ ...$attrs, ...comum }" />
    <p v-if="erro" :id="`${id}-erro`" class="mt-esp-1 text-pequeno text-erro">{{ erro }}</p>
  </div>
</template>

<style scoped>
.campo {
  --cor: var(--acento);
  display: block;
  width: 100%;
  min-height: 48px;
  padding-block: 10px;
  background:
    linear-gradient(var(--cor), var(--cor)) left bottom / 0 2px no-repeat,
    linear-gradient(var(--texto-fraco), var(--texto-fraco)) left bottom / 100% 1px no-repeat;
  transition: background-size 0.5s var(--ease-cena);
}

.campo:focus {
  outline: none;
}

.campo:focus,
.campo[aria-invalid] {
  background-size:
    100% 2px,
    100% 1px;
}

.campo[aria-invalid] {
  --cor: var(--erro);
}

textarea.campo {
  resize: vertical;
}

select.campo {
  appearance: none;
  padding-right: 28px;
  cursor: pointer;
}

.campo option {
  color: var(--texto);
  background: var(--fundo-alt);
}

/* Lista aberta com o visual do site. Onde o navegador ainda não aceita, fica a lista nativa. */
@supports (appearance: base-select) {
  select.campo,
  select.campo::picker(select) {
    appearance: base-select;
  }

  select.campo::picker-icon,
  .campo option::checkmark {
    display: none;
  }

  select.campo::picker(select) {
    padding: 8px;
    background: var(--fundo-alt);
    border: 0;
    border-radius: 0;
  }

  .campo option {
    min-height: 44px;
    padding: 8px;
    background: none;
    cursor: pointer;
  }

  .campo option:is(:hover, :focus-visible) {
    background: var(--linha);
    outline: none;
  }

  .campo option:checked {
    color: var(--acento-texto);
    background: var(--acento);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .caret {
    transition: rotate 0.4s var(--ease-entrada);
  }

  select:open + .caret {
    rotate: 180deg;
  }

  select.campo:open::picker(select) {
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

@media (prefers-reduced-motion: reduce) {
  .campo {
    transition: none;
  }
}
</style>
