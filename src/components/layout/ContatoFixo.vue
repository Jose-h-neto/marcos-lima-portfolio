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
  <!-- Celular: barra embaixo. Desktop: lateral direita, no meio da altura. -->
  <aside
    aria-label="Contato rápido"
    class="fixed inset-x-0 bottom-0 z-10 flex bg-fundo-alt pb-[env(safe-area-inset-bottom)] md:inset-x-auto md:top-1/2 md:right-0 md:bottom-auto md:-translate-y-1/2 md:flex-col md:pb-0"
  >
    <a
      v-for="canal in canais"
      :key="canal.nome"
      :href="canal.url"
      target="_blank"
      rel="noopener"
      class="canal relative flex min-h-12 flex-1 items-center justify-center gap-esp-2 transition-colors duration-300 hover:bg-linha motion-reduce:transition-none md:w-11 md:flex-none"
    >
      <BaseIcon :nome="canal.icone" :class="canal.cor" />
      <span class="rotulo texto-centrado md:sr-only">{{ canal.nome }}</span>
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
