<script setup lang="ts">
import { computed } from 'vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import { useConversa } from '@/composables/conversa'
import { site } from '@/content/site'

const conversa = useConversa()
const canais = computed(
  () =>
    [
      { nome: 'WhatsApp', icone: 'whatsapp', cor: 'text-whatsapp', url: conversa.value },
      { nome: 'Instagram', icone: 'instagram', cor: 'text-instagram', url: site.instagram.url },
    ] as const,
)
</script>

<template>
  <!-- Lateral direita, no meio da altura. No celular, os dois ícones ficam na navbar. -->
  <aside
    aria-label="Contato rápido"
    class="fixed top-1/2 right-0 z-10 flex -translate-y-1/2 flex-col bg-fundo-alt max-md:hidden"
  >
    <a
      v-for="canal in canais"
      :key="canal.nome"
      :href="canal.url"
      target="_blank"
      rel="noopener"
      class="canal relative flex min-h-12 w-11 items-center justify-center transition-colors duration-300 hover:bg-linha motion-reduce:transition-none"
    >
      <BaseIcon :nome="canal.icone" :class="canal.cor" />
      <span class="sr-only">{{ canal.nome }}</span>
    </a>
  </aside>
</template>

<style scoped>
/* Fio entre os dois canais: vertical na barra do celular, horizontal na lateral do desktop. */
.canal + .canal::before {
  content: '';
  position: absolute;
  inset: 12px auto 12px 0;
  width: 1px;
  background: var(--linha);
}

@media (min-width: 761px) {
  .canal + .canal::before {
    inset: 0 10px auto;
    width: auto;
    height: 1px;
  }
}
</style>
