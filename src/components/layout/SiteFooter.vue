<script setup lang="ts">
import { RouterLink } from 'vue-router'
import BaseIcon from '@/components/base/BaseIcon.vue'
import { useConversa } from '@/composables/conversa'
import { site } from '@/content/site'

const conversa = useConversa()
const ano = new Date().getFullYear()
</script>

<template>
  <!-- O respiro extra embaixo, no celular, é o espaço da barra de contato. -->
  <footer class="pb-esp-5 md:pb-esp-7">
    <div
      class="container-site grid pt-esp-6 gap-esp-5 text-center md:grid-cols-[1fr_1fr_auto] lg:grid-cols-3"
    >
      <div>
        <p class="rotulo text-texto-fraco">WhatsApp</p>
        <a
          :href="conversa"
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

    <div
      class="container-site mt-esp-6 flex flex-wrap items-center justify-center gap-x-esp-4 text-center text-pequeno text-texto-fraco md:justify-between"
    >
      <!-- O ano vem do build; se ele virar depois, o navegador corrige. -->
      <p class="texto-centrado my-esp-2" data-allow-mismatch="text">
        © {{ ano }} {{ site.nome }}. Fotos protegidas por direitos autorais.
      </p>
      <nav aria-label="Informações do site" class="flex gap-esp-4">
        <RouterLink
          to="/privacidade"
          aria-current-value="false"
          class="inline-flex min-h-11 items-center"
          ><span class="texto-centrado traco">Privacidade</span></RouterLink
        >
        <RouterLink
          to="/privacidade#acessibilidade"
          aria-current-value="false"
          class="inline-flex min-h-11 items-center gap-esp-1"
          ><BaseIcon nome="acessibilidade" class="size-5" /><span class="texto-centrado traco"
            >Acessibilidade</span
          ></RouterLink
        >
      </nav>
    </div>
  </footer>
</template>
