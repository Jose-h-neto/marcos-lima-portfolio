<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import { vRevelar } from '@/composables/revelar'
import { selecaoInstagram } from '@/content/home'
import { site } from '@/content/site'
</script>

<template>
  <!-- Fotos escolhidas à mão, sem integração com o Instagram. -->
  <section class="py-esp-7 md:py-esp-9">
    <div class="container-site">
      <h2 v-revelar class="mb-esp-3 text-center">Instagram</h2>
      <p class="mb-esp-6 text-center">Acompanhe mais trabalhos em {{ site.instagram.rotulo }}.</p>
      <ul v-revelar class="grid grid-cols-3 gap-esp-2 lg:grid-cols-6">
        <li v-for="foto in selecaoInstagram" :key="foto.src">
          <img
            :src="foto.src"
            :srcset="foto.srcset"
            sizes="(max-width: 1023px) 33vw, 200px"
            :alt="foto.alt"
            loading="lazy"
            class="aspect-square w-full object-cover"
          />
        </li>
      </ul>
      <p class="mt-esp-6 text-center">
        <BaseButton :href="site.instagram.url">Ver no Instagram</BaseButton>
      </p>
    </div>
  </section>
</template>
