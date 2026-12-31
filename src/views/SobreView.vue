<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import MeiaLua from '@/components/base/MeiaLua.vue'
import { vRevelar } from '@/composables/revelar'
import { linkWhatsapp, mensagens } from '@/content/site'
import { paginaSobre as sobre } from '@/content/sobre'
</script>

<template>
  <section class="relative secao">
    <MeiaLua lado="esquerda" class="top-esp-8" />
    <div class="container-site grid items-center gap-esp-6 md:grid-cols-2">
      <div v-revelar class="centro-no-celular grid gap-esp-4 md:pr-esp-6">
        <h1 class="text-h3">Sobre</h1>
        <p class="frase font-display font-extralight tracking-[0.08em] text-acento uppercase">
          {{ sobre.frase }}
        </p>
        <p v-for="paragrafo in sobre.apresentacao" :key="paragrafo">{{ paragrafo }}</p>
      </div>
      <img
        v-revelar
        :src="sobre.retrato.src"
        :srcset="sobre.retrato.srcset"
        sizes="(max-width: 760px) 100vw, 600px"
        :width="sobre.retrato.largura"
        :height="sobre.retrato.altura"
        :alt="sobre.retrato.alt"
        fetchpriority="high"
        class="w-full max-md:order-first"
      />
    </div>
  </section>

  <section class="secao">
    <div class="container-site grid items-center gap-esp-6 md:grid-cols-2">
      <div v-revelar class="grid grid-cols-2 gap-1.5">
        <img
          v-for="foto in sobre.equipe.fotos"
          :key="foto.src"
          :src="foto.src"
          :srcset="foto.srcset"
          sizes="(max-width: 760px) 50vw, 300px"
          :width="foto.largura"
          :height="foto.altura"
          :alt="foto.alt"
          loading="lazy"
          class="w-full"
        />
      </div>
      <div v-revelar class="centro-no-celular grid gap-esp-4 md:pl-esp-4">
        <h2>{{ sobre.equipe.titulo }}</h2>
        <p v-for="paragrafo in sobre.equipe.texto" :key="paragrafo">{{ paragrafo }}</p>
      </div>
    </div>
  </section>

  <section class="relative secao">
    <MeiaLua lado="direita" class="top-0" />
    <div class="container-site grid gap-esp-5">
      <div v-revelar class="mx-auto grid max-w-240 gap-esp-3 text-center">
        <h2>{{ sobre.trabalho.titulo }}</h2>
        <p class="text-balance">
          <span v-for="linha in sobre.trabalho.texto" :key="linha" class="block">{{ linha }}</span>
        </p>
      </div>
      <div v-revelar class="grid grid-cols-3 gap-1.5">
        <img
          v-for="{ foto, foco } in sobre.trabalho.fotos"
          :key="foto.src"
          :src="foto.src"
          :srcset="foto.srcset"
          sizes="(max-width: 760px) 33vw, 410px"
          :alt="foto.alt"
          :style="{ objectPosition: foco }"
          loading="lazy"
          class="aspect-4/5 w-full object-cover"
        />
      </div>
      <p class="text-center"><BaseButton para="/portfolio">Ver portfólio</BaseButton></p>
    </div>
  </section>

  <section class="container-site grid justify-items-center gap-esp-4 secao text-center">
    <h2>{{ sobre.convite }}</h2>
    <BaseButton :href="linkWhatsapp(mensagens.sobre)" solido>Chamar no WhatsApp</BaseButton>
  </section>
</template>

<style scoped>
.frase {
  font-size: clamp(2.25rem, 4.6vw, 4rem);
  line-height: 1.1;
  text-wrap: balance;
}
</style>
