<script setup lang="ts">
import HomeAbertura from '@/components/home/HomeAbertura.vue'
import HomeDepoimentos from '@/components/home/HomeDepoimentos.vue'
import HomeInstagram from '@/components/home/HomeInstagram.vue'
import HomeServicos from '@/components/home/HomeServicos.vue'
import HomeSobre from '@/components/home/HomeSobre.vue'
import HomeTrabalhos from '@/components/home/HomeTrabalhos.vue'
import { depoimentos } from '@/content/home'
</script>

<template>
  <HomeAbertura />
  <HomeTrabalhos />
  <HomeServicos />
  <HomeSobre />
  <HomeDepoimentos v-if="depoimentos.length" />
  <HomeInstagram />
</template>
