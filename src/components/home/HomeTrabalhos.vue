<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import EnsaioModal from '@/components/base/EnsaioModal.vue'
import GaleriaTiras from '@/components/base/GaleriaTiras.vue'
import MeiaLua from '@/components/base/MeiaLua.vue'
import { vRevelar } from '@/composables/revelar'
import { foto } from '@/content/ensaios'
import { trabalhos } from '@/content/home'

const modal = ref<InstanceType<typeof EnsaioModal>>()
const capas = trabalhos.map(({ ensaio, capa, olhos }) => ({ ...foto(ensaio, capa), olhos }))

function abrir(i: number) {
  const trabalho = trabalhos[i]
  if (trabalho) modal.value?.abrir(trabalho.ensaio, trabalho.capa - 1)
}
</script>

<template>
  <section class="relative secao">
    <MeiaLua lado="esquerda" class="-top-[clamp(140px,23vw,340px)]" />
    <div class="container-site">
      <!-- Sem entrada animada: no celular, já aparece embaixo da abertura. -->
      <h2 class="mb-esp-5 text-center">Trabalhos</h2>
      <GaleriaTiras v-revelar :fotos="capas" class="h-[85svh] md:h-[80svh]" @abrir="abrir" />
      <p class="mt-esp-5 text-center">
        <BaseButton para="/portfolio">Ver portfólio completo</BaseButton>
      </p>
      <EnsaioModal ref="modal" />
    </div>
  </section>
</template>
