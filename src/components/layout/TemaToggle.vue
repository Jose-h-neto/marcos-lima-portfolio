<script setup lang="ts">
import BaseIcon from '@/components/base/BaseIcon.vue'
import { useTema } from '@/composables/useTema'

const { tema, alternar } = useTema()
</script>

<template>
  <!-- Mostra o tema para onde vai: lua no claro, sol no escuro. -->
  <button
    type="button"
    :aria-label="tema === 'escuro' ? 'Usar tema claro' : 'Usar tema escuro'"
    class="aperta grid size-11 flex-none cursor-pointer place-items-center"
    @click="alternar"
  >
    <BaseIcon :nome="tema === 'escuro' ? 'sol' : 'lua'" />
  </button>
</template>
