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
  <!-- Lateral direita, no meio da altura. No celular, só o WhatsApp, no canto; o Instagram fica na navbar. -->
  <aside
    aria-label="Contato rápido"
    class="fixed right-esp-3 bottom-[calc(16px+env(safe-area-inset-bottom))] z-10 flex flex-col bg-fundo-alt md:top-1/2 md:right-0 md:bottom-auto md:-translate-y-1/2"
  >
    <a
      v-for="canal in canais"
      :key="canal.nome"
      :href="canal.url"
      target="_blank"
      rel="noopener"
      class="canal aperta relative flex min-h-12 w-12 items-center justify-center transition-colors duration-300 hover:bg-linha motion-reduce:transition-none md:w-11"
      :class="{ 'max-md:hidden': canal.icone === 'instagram' }"
    >
      <BaseIcon :nome="canal.icone" :class="canal.cor" />
      <span class="sr-only">{{ canal.nome }}</span>
    </a>
  </aside>
</template>

<style scoped>
/* Fio entre os dois canais. */
.canal + .canal::before {
  content: '';
  position: absolute;
  inset: 0 10px auto;
  height: 1px;
  background: var(--linha);
}
</style>
