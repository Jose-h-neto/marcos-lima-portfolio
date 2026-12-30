<script setup lang="ts">
// Bloco do esqueleto: marca o lugar e a proporção de uma foto que ainda vai chegar.
defineProps<{ rotulo: string }>()
</script>

<template>
  <div class="flex items-center justify-center bg-fundo-alt p-esp-3 text-center text-texto-fraco">
    <span class="rotulo">{{ rotulo }}</span>
  </div>
</template>
