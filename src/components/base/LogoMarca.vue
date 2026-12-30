<script setup lang="ts">
import beautyClaro from '@/assets/logos/logo-marcos-lima-beauty.svg'
import beautyEscuro from '@/assets/logos/logo-marcos-lima-beauty-fundo-escuro.svg'
import semBeautyClaro from '@/assets/logos/logo-sem-beauty.svg'
import semBeautyEscuro from '@/assets/logos/logo-sem-beauty-fundo-escuro.svg'
import seloClaro from '@/assets/logos/selo-ml-sem-beauty.svg'
import seloEscuro from '@/assets/logos/selo-ml-sem-beauty-fundo-escuro.svg'

const logos = {
  beauty: { claro: beautyClaro, escuro: beautyEscuro },
  'sem-beauty': { claro: semBeautyClaro, escuro: semBeautyEscuro },
  selo: { claro: seloClaro, escuro: seloEscuro },
}

defineProps<{ versao: keyof typeof logos }>()
</script>

<template>
  <!-- Logo Tinta no claro, Osso no escuro. O nome acessível fica no link que envolve a logo. -->
  <span class="block">
    <img :src="logos[versao].claro" alt="" class="h-full w-auto max-w-none escuro:hidden" />
    <img :src="logos[versao].escuro" alt="" class="hidden h-full w-auto max-w-none escuro:block" />
  </span>
</template>
