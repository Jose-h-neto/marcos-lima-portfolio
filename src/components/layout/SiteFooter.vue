<script setup lang="ts">
import BaseIcon from '@/components/base/BaseIcon.vue'
import { site } from '@/content/site'
</script>

<template>
  <!-- O respiro extra embaixo, no celular, é o espaço da barra de contato. -->
  <footer class="pb-28 md:pb-esp-7">
    <div
      class="container-site grid pt-esp-7 gap-esp-5 text-center md:grid-cols-[1fr_1fr_auto] lg:grid-cols-3"
    >
      <div>
        <p class="rotulo text-texto-fraco">WhatsApp</p>
        <a
          :href="site.whatsapp.url"
          target="_blank"
          rel="noopener"
          class="inline-flex min-h-11 items-center gap-esp-2"
          ><BaseIcon nome="whatsapp" class="text-whatsapp" /><span class="texto-centrado traco">{{
            site.whatsapp.rotulo
          }}</span></a
        >
      </div>
      <div>
        <p class="rotulo text-texto-fraco">Instagram</p>
        <a
          :href="site.instagram.url"
          target="_blank"
          rel="noopener"
          class="inline-flex min-h-11 items-center gap-esp-2"
          ><BaseIcon nome="instagram" class="text-instagram" /><span class="texto-centrado traco">{{
            site.instagram.rotulo
          }}</span></a
        >
      </div>
      <div>
        <p class="rotulo text-texto-fraco">Local</p>
        <p class="flex min-h-11 items-center justify-center gap-esp-2">
          <BaseIcon nome="local" /><span class="texto-centrado">{{ site.cidade }}</span>
        </p>
        <a
          v-if="site.email"
          :href="`mailto:${site.email}`"
          class="inline-flex min-h-11 items-center gap-esp-2 text-pequeno text-texto-fraco"
          ><BaseIcon nome="email" class="size-5" /><span class="texto-centrado traco">{{
            site.email
          }}</span></a
        >
      </div>
    </div>
  </footer>
</template>
