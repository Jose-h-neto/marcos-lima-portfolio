<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import { vRevelar } from '@/composables/revelar'
import { retrato, sobre } from '@/content/home'
</script>

<template>
  <section class="py-esp-7 md:py-esp-9">
    <div v-revelar class="container-site grid items-center gap-esp-6 md:grid-cols-2">
      <!-- Blocos da capa saindo de trás do retrato. -->
      <div class="relative pr-esp-6 pb-esp-6">
        <div class="blocos absolute inset-0" aria-hidden="true">
          <span class="absolute right-0 bottom-0 h-2/3 w-1/2 bg-bloco-areia" />
          <span class="absolute right-0 bottom-0 h-1/5 w-esp-6 bg-bloco-argila" />
        </div>
        <img
          :src="retrato.src"
          :srcset="retrato.srcset"
          sizes="(max-width: 760px) 90vw, 550px"
          :width="retrato.largura"
          :height="retrato.altura"
          :alt="retrato.alt"
          loading="lazy"
          class="relative w-full"
        />
      </div>
      <div class="centro-no-celular grid gap-esp-4 md:justify-items-start">
        <h2>Sobre</h2>
        <p>{{ sobre }}</p>
        <BaseButton para="/sobre">Ler mais</BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Os blocos se movem um pouco menos que o retrato, para dar profundidade. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .blocos {
      animation: deslizar linear both;
      animation-timeline: view();
    }
  }
}

@keyframes deslizar {
  from {
    transform: translateY(-14px);
  }
  to {
    transform: translateY(14px);
  }
}
</style>
