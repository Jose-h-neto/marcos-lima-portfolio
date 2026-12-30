<script setup lang="ts">
import { RouterView } from 'vue-router'
import ContatoFixo from '@/components/layout/ContatoFixo.vue'
import CursorSite from '@/components/layout/CursorSite.vue'
import IntroSite from '@/components/layout/IntroSite.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import { useCabecalho } from '@/composables/cabecalho'

useCabecalho()
</script>

<template>
  <IntroSite />
  <SiteHeader />
  <main class="isolate pt-18 md:pt-22">
    <RouterView />
  </main>
  <SiteFooter />
  <ContatoFixo />
  <CursorSite />
</template>
