<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import EnsaioModal from '@/components/base/EnsaioModal.vue'
import MeiaLua from '@/components/base/MeiaLua.vue'
import BlocoEnsaio from '@/components/portfolio/BlocoEnsaio.vue'
import { portfolio } from '@/content/portfolio'
import { site } from '@/content/site'

const modal = ref<InstanceType<typeof EnsaioModal>>()
</script>

<template>
  <!-- Sem títulos nem categorias: quem separa os ensaios é o respiro entre os blocos. -->
  <div class="relative">
    <MeiaLua lado="direita" class="top-[8%]" />
    <MeiaLua lado="esquerda" class="top-[42%]" />
    <MeiaLua lado="direita" class="top-[76%]" />
    <div class="container-site grid gap-esp-6 pt-esp-5 pb-esp-7 md:pt-esp-6 md:pb-esp-9">
      <h1 class="centro-no-celular text-h3">Portfólio</h1>
      <div v-for="(faixa, i) in portfolio" :key="i" class="flex flex-col gap-esp-6 md:flex-row">
        <BlocoEnsaio
          v-for="bloco in faixa"
          :key="bloco.ensaio"
          :bloco="bloco"
          :sozinho="faixa.length === 1"
          :prioridade="i === 0"
          @abrir="modal?.abrir(bloco.ensaio, $event)"
        />
      </div>
      <p class="text-center">
        <BaseButton :href="site.whatsapp.url" solido>Chamar no WhatsApp</BaseButton>
      </p>
      <EnsaioModal ref="modal" />
    </div>
  </div>
</template>
