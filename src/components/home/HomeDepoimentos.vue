<script setup lang="ts">
import BaseIcon from '@/components/base/BaseIcon.vue'
import MeiaLua from '@/components/base/MeiaLua.vue'
import { vRevelar } from '@/composables/revelar'
import { depoimentos } from '@/content/home'
</script>

<template>
  <section class="relative py-esp-7 md:py-esp-9">
    <MeiaLua lado="esquerda" class="-top-esp-7" />
    <div class="container-site">
      <h2 v-revelar class="mb-esp-6 text-center">Depoimentos</h2>
      <ul class="grid gap-esp-6 text-center md:grid-cols-3">
        <li v-for="depoimento in depoimentos" :key="depoimento.id" v-revelar>
          <div class="mx-auto mb-esp-3 size-20 overflow-hidden rounded-full">
            <img
              :src="depoimento.foto.src"
              alt=""
              loading="lazy"
              class="size-full object-cover object-top"
              :style="{ transform: `scale(${depoimento.zoom})`, transformOrigin: depoimento.foco }"
            />
          </div>
          <p class="mb-esp-3 flex justify-center gap-esp-1 text-acento">
            <span class="sr-only">{{ depoimento.nota }} de 5 estrelas</span>
            <BaseIcon v-for="n in depoimento.nota" :key="n" nome="estrela" class="size-4" />
          </p>
          <blockquote>“{{ depoimento.frase }}”</blockquote>
          <p class="mt-esp-3 text-pequeno text-texto-fraco">{{ depoimento.autoria }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
