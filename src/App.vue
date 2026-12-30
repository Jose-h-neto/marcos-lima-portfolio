<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { RouterView } from 'vue-router'
import ContatoFixo from '@/components/layout/ContatoFixo.vue'
import CursorSite from '@/components/layout/CursorSite.vue'
import IntroSite from '@/components/layout/IntroSite.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import { useCabecalho } from '@/composables/cabecalho'
import { useNavegacao } from '@/composables/navegacao'

useCabecalho()
const { anuncio } = useNavegacao()

const conteudo = useTemplateRef('conteudo')
</script>

<template>
  <a href="#conteudo" class="pular rotulo" @click.prevent="conteudo?.focus()"
    >Pular para o conteúdo</a
  >
  <IntroSite />
  <SiteHeader />
  <main id="conteudo" ref="conteudo" tabindex="-1" class="isolate pt-18 md:pt-22">
    <RouterView />
  </main>
  <SiteFooter />
  <ContatoFixo />
  <CursorSite />
  <p class="sr-only" aria-live="polite">{{ anuncio }}</p>
</template>
