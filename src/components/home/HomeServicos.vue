<script setup lang="ts">
import BaseIcon from '@/components/base/BaseIcon.vue'
import MeiaLua from '@/components/base/MeiaLua.vue'
import { vRevelar } from '@/composables/revelar'
import { fotosDosServicos, iconesDosServicos } from '@/content/home'
import { servicos } from '@/content/servicos'
</script>

<template>
  <section id="servicos" class="relative secao">
    <MeiaLua lado="direita" class="-top-esp-8" />
    <div class="container-site">
      <h2 v-revelar class="mb-esp-5 text-center">Serviços</h2>
      <!-- Uma curva fina ondula de foto em foto: cada trecho se preenche com a rolagem. -->
      <ol class="lista">
        <li v-for="(servico, i) in servicos" :key="servico.nome" class="relative">
          <svg
            v-if="i < servicos.length - 1"
            class="trecho"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 0C0 55 100 45 100 100" class="base stroke-linha" />
            <path d="M0 0C0 55 100 45 100 100" class="cheia stroke-acento" />
          </svg>
          <div v-revelar class="servico">
            <span class="foto overflow-hidden">
              <img
                :src="fotosDosServicos[servico.nome].foto.src"
                :srcset="fotosDosServicos[servico.nome].foto.srcset"
                sizes="(max-width: 760px) 120px, 240px"
                :alt="fotosDosServicos[servico.nome].foto.alt"
                :style="{ objectPosition: fotosDosServicos[servico.nome].foco }"
                loading="lazy"
                class="aspect-square w-full object-cover"
              />
            </span>
            <div class="texto grid gap-esp-2">
              <h3 class="nome flex items-center gap-esp-2">
                <BaseIcon :nome="iconesDosServicos[servico.nome]" class="size-5 text-acento" />
                <span class="texto-centrado">{{ servico.nome }}</span>
              </h3>
              <p>{{ servico.frase }}</p>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
/* As linhas têm a mesma altura, para a onda sair regular. */
.lista {
  --vao: 64px;
  --foto: 120px;
  display: grid;
  grid-auto-rows: 1fr;
  gap: var(--vao);
}

/* Foto e texto trocam de lado a cada serviço. */
.servico {
  display: grid;
  grid-template-columns: var(--foto) minmax(0, 1fr);
  gap: 16px;
  align-items: center;
  height: 100%;
}

.servico > * {
  grid-row: 1;
}

li:nth-child(even) .servico {
  grid-template-columns: minmax(0, 1fr) var(--foto);
}

li:nth-child(even) .foto {
  grid-column: 2;
}

li:nth-child(even) .texto {
  grid-column: 1;
  justify-items: end;
  text-align: right;
}

/* "Sobrancelha" precisa caber ao lado da foto em telas de 320px. */
.nome {
  font-size: clamp(0.9375rem, 5vw, 1.25rem);
  letter-spacing: 0.08em;
}

/* No celular, cada trecho vai de baixo de uma foto até o topo da próxima, sem passar pelo texto. */
.trecho {
  position: absolute;
  top: calc(100% + 8px);
  right: calc(var(--foto) / 2);
  left: calc(var(--foto) / 2);
  width: calc(100% - var(--foto));
  height: calc(var(--vao) - 16px);
  overflow: visible;
  pointer-events: none;
}

.trecho path {
  fill: none;
  stroke-width: 1px;
  vector-effect: non-scaling-stroke;
}

/* Quase apagada, para o preenchimento aparecer. */
.trecho .base {
  opacity: 0.4;
}

.trecho .cheia {
  stroke-width: 1.5px;
}

li:nth-child(even) .trecho {
  scale: -1 1;
}

@media (max-width: 350px) {
  .lista {
    --foto: 100px;
  }
}

/* No desktop, a linha cruza o corredor do meio, da borda de uma foto à borda da próxima. */
@media (min-width: 761px) {
  .lista {
    --vao: 32px;
    --foto: 240px;
    --corredor: 176px;
  }

  .servico,
  li:nth-child(even) .servico {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: var(--corredor);
  }

  .nome {
    font-size: var(--text-h3);
    letter-spacing: 0.12em;
  }

  .foto {
    justify-self: end;
    width: min(100%, var(--foto));
  }

  .texto {
    max-width: 340px;
  }

  li:nth-child(even) .foto {
    justify-self: start;
  }

  li:nth-child(even) .texto {
    justify-self: end;
  }

  .trecho {
    top: 50%;
    right: auto;
    left: calc(50% - var(--corredor) / 2 + 12px);
    width: calc(var(--corredor) - 24px);
    height: calc(100% + var(--vao));
  }
}

/*
 * A ponta da linha fica sempre a 60% da altura da tela: a janela de rolagem é reduzida a essa
 * altura, então cada parte começa a mudar exatamente quando a ponta chega nela.
 * Sem suporte ou com movimento reduzido, tudo aparece aceso.
 */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    li {
      view-timeline: --servico block 60% 40%;
    }

    /* No celular o trecho é baixo e largo: corre de lado, no tempo em que o serviço passa. */
    .cheia {
      animation: correr linear both;
      animation-timeline: --servico;
      animation-range: cover 45% cover 145%;
    }

    /* No desktop desce junto com a rolagem, do meio de uma foto ao meio da próxima. */
    @media (min-width: 761px) {
      .cheia {
        animation-name: preencher;
        animation-range: cover 50% cover 160%;
      }
    }

    .texto {
      animation: acender linear both;
      animation-timeline: view(block 60% 40%);
    }
  }
}

@keyframes correr {
  from {
    clip-path: inset(-4px 100% -4px 0);
  }
  to {
    clip-path: inset(-4px 0);
  }
}

@keyframes preencher {
  from {
    clip-path: inset(0 -2px 100%);
  }
  to {
    clip-path: inset(0 -2px 0);
  }
}

@keyframes acender {
  from {
    opacity: 0.85; /* texto fino: mais apagado que isso fica difícil de ler */
  }
  50%,
  to {
    opacity: 1;
  }
}
</style>
