<script setup lang="ts">
import seta from '@/assets/icones/arrow-right.svg?raw'
import abrir from '@/assets/icones/caret-down.svg?raw'
import acessibilidade from '@/assets/icones/person-simple-circle.svg?raw'
import agenda from '@/assets/icones/calendar-blank.svg?raw'
import email from '@/assets/icones/envelope-simple.svg?raw'
import ampliar from '@/assets/icones/magnifying-glass-plus.svg?raw'
import reduzir from '@/assets/icones/magnifying-glass-minus.svg?raw'
import estrela from '@/assets/icones/star-fill.svg?raw'
import fechar from '@/assets/icones/x.svg?raw'
import instagram from '@/assets/icones/instagram-logo.svg?raw'
import local from '@/assets/icones/map-pin.svg?raw'
import lua from '@/assets/icones/moon.svg?raw'
import pausar from '@/assets/icones/pause.svg?raw'
import sol from '@/assets/icones/sun.svg?raw'
import tocar from '@/assets/icones/play.svg?raw'
import whatsapp from '@/assets/icones/whatsapp-logo.svg?raw'

// Phosphor Light inline (a estrela é a cheia), para herdar a cor do texto. Sempre decorativo: o rótulo fica no link.
const icones = {
  abrir,
  acessibilidade,
  agenda,
  ampliar,
  reduzir,
  email,
  estrela,
  fechar,
  instagram,
  local,
  lua,
  pausar,
  seta,
  sol,
  tocar,
  whatsapp,
}

defineProps<{ nome: keyof typeof icones }>()
</script>

<template>
  <span
    class="icone inline-block flex-none"
    :class="`icone-${nome}`"
    aria-hidden="true"
    v-html="icones[nome]"
  />
</template>

<style scoped>
/* 24px por padrão. Na camada base, para uma classe size-* no uso vencer. */
@layer base {
  .icone {
    width: 24px;
    height: 24px;
  }
}
</style>
