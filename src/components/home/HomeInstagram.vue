<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import { vRevelar } from '@/composables/revelar'
import { selecaoInstagram } from '@/content/home'
import { site } from '@/content/site'
</script>

<template>
  <!-- Fotos escolhidas à mão, sem integração com o Instagram. -->
  <section class="secao">
    <div class="container-site">
      <h2 v-revelar class="mb-esp-3 text-center">Instagram</h2>
      <p class="mb-esp-6 text-center">Acompanhe mais trabalhos em {{ site.instagram.rotulo }}.</p>
      <ul v-revelar class="grid grid-cols-3 gap-esp-2 lg:grid-cols-6">
        <li v-for="foto in selecaoInstagram" :key="foto.src">
          <!-- Fora do Tab: o botão logo abaixo leva ao mesmo perfil. -->
          <a
            :href="site.instagram.url"
            target="_blank"
            rel="noopener"
            tabindex="-1"
            class="foto aperta block overflow-hidden"
          >
            <img
              :src="foto.src"
              :srcset="foto.srcset"
              sizes="(max-width: 1023px) 33vw, 200px"
              :alt="foto.alt"
              loading="lazy"
              class="aspect-square w-full object-cover"
            />
            <span class="sr-only">Ver no Instagram</span>
          </a>
        </li>
      </ul>
      <p class="mt-esp-5 text-center">
        <BaseButton :href="site.instagram.url">Ver no Instagram</BaseButton>
      </p>
    </div>
  </section>
</template>

<style scoped>
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .foto img {
    transition: transform 0.8s var(--ease-entrada);
  }

  .foto:hover img {
    transform: scale(1.04);
  }
}
</style>
