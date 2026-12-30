<script setup lang="ts">
defineProps<{ lado: 'esquerda' | 'direita' }>()
</script>

<template>
  <!-- Semicírculo decorativo, bem desfocado, saindo da lateral da tela. O pai precisa ser
       `relative`; fica atrás do conteúdo e pode invadir a seção vizinha. -->
  <span class="meia-lua" :class="lado" aria-hidden="true" />
</template>

<style scoped>
/* O desfoque é o próprio degradê radial: mesmo efeito de um blur forte, sem pesar na rolagem. */
.meia-lua {
  position: absolute;
  z-index: -1;
  height: clamp(360px, 60vw, 890px);
  margin-top: calc(clamp(40px, 7vw, 105px) * -1);
  opacity: 0.8;
  aspect-ratio: 1 / 2;
  background: radial-gradient(
    farthest-side at var(--borda) center,
    var(--degrade),
    color-mix(in srgb, var(--degrade) 88%, transparent) 15%,
    color-mix(in srgb, var(--degrade) 62%, transparent) 32%,
    color-mix(in srgb, var(--degrade) 34%, transparent) 50%,
    color-mix(in srgb, var(--degrade) 13%, transparent) 68%,
    color-mix(in srgb, var(--degrade) 3%, transparent) 86%,
    transparent
  );
  pointer-events: none;
}

/* Desliza devagar enquanto a página rola, como se estivesse mais ao fundo. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .meia-lua {
      animation: deslizar linear both;
      animation-timeline: view();
    }
  }
}

@keyframes deslizar {
  from {
    transform: translateY(-90px);
  }
  to {
    transform: translateY(90px);
  }
}

.esquerda {
  --borda: left;
  left: 0;
}

.direita {
  --borda: right;
  right: 0;
}
</style>
