<script setup lang="ts">
// Provisória: cada rota ganha a própria view na etapa dela.
defineProps<{ titulo: string; texto?: string }>()
</script>

<template>
  <section class="container-site grid min-h-[60svh] content-center gap-esp-4 py-esp-8 text-center">
    <h1>{{ titulo }}</h1>
    <p class="text-texto-fraco">{{ texto ?? 'Página ainda não montada.' }}</p>
  </section>
</template>
