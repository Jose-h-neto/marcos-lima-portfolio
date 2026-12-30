<script setup lang="ts">
import MeiaLua from '@/components/base/MeiaLua.vue'
import { vRevelar } from '@/composables/revelar'
import { fotosDosServicos } from '@/content/home'
import { servicos } from '@/content/servicos'
</script>

<template>
  <section id="servicos" class="relative py-esp-7 md:py-esp-8">
    <MeiaLua lado="direita" class="-top-esp-8" />
    <div class="container-site">
      <h2 v-revelar class="mb-esp-6 text-center">Serviços</h2>
      <!-- Linha do tempo: o fio se preenche com a rolagem e acende cada serviço quando passa. -->
      <div class="relative">
        <span class="trilho bg-linha" aria-hidden="true" />
        <span class="trilho progresso bg-acento" aria-hidden="true" />
        <ol class="grid gap-esp-5">
          <li v-for="(servico, i) in servicos" :key="servico.nome" v-revelar>
            <div class="servico">
              <span class="foto overflow-hidden">
                <img
                  :src="fotosDosServicos[servico.nome].foto.src"
                  :srcset="fotosDosServicos[servico.nome].foto.srcset"
                  sizes="(max-width: 760px) 104px, 240px"
                  :alt="fotosDosServicos[servico.nome].foto.alt"
                  :style="{ objectPosition: fotosDosServicos[servico.nome].foco }"
                  loading="lazy"
                  class="aspect-square w-full object-cover"
                />
              </span>
              <span class="no" aria-hidden="true" />
              <div class="texto grid gap-esp-1 md:gap-esp-2">
                <span class="rotulo text-texto-suave">{{ String(i + 1).padStart(2, '0') }}</span>
                <h3 class="nome">{{ servico.nome }}</h3>
                <p>{{ servico.frase }}</p>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* No celular: fio à esquerda, foto pequena e texto lado a lado. */
.servico {
  display: grid;
  grid-template-columns: 9px 104px minmax(0, 1fr);
  gap: 16px;
  align-items: center;
}

.servico > * {
  grid-row: 1;
}

.foto {
  grid-column: 2;
}

.texto {
  grid-column: 3;
}

/* "Sobrancelha" precisa caber ao lado da foto em telas de 320px. */
.nome {
  font-size: clamp(0.9375rem, 5vw, 1.25rem);
  letter-spacing: 0.08em;
}

.no {
  position: relative;
  width: 9px;
  height: 9px;
  background: var(--acento);
}

.trilho {
  position: absolute;
  inset-block: 0;
  left: 4px;
  width: 1px;
}

@media (max-width: 350px) {
  .servico {
    grid-template-columns: 9px 88px minmax(0, 1fr);
  }
}

/* No desktop: fio no meio, foto e texto trocando de lado. */
@media (min-width: 761px) {
  .servico {
    grid-template-columns: minmax(0, 1fr) 9px minmax(0, 1fr);
    gap: 48px;
  }

  .nome {
    font-size: var(--text-h3);
    letter-spacing: 0.12em;
  }

  .foto {
    grid-column: 1;
    justify-self: end;
    width: min(100%, 240px);
  }

  .no {
    grid-column: 2;
  }

  .texto {
    grid-column: 3;
    max-width: 340px;
  }

  li:nth-child(even) .foto {
    grid-column: 3;
    justify-self: start;
  }

  li:nth-child(even) .texto {
    grid-column: 1;
    justify-self: end;
    text-align: right;
  }

  .trilho {
    left: calc(50% - 0.5px);
  }
}

/*
 * A ponta do fio fica sempre a 60% da altura da tela: a janela de rolagem é reduzida a essa
 * altura, então cada parte começa a mudar exatamente quando a ponta chega nela.
 * Sem suporte ou com movimento reduzido, tudo aparece aceso.
 */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .progresso {
      transform-origin: top;
      animation: preencher linear both;
      animation-timeline: view(block 60% 40%);
    }

    .no {
      animation: acender-no linear both;
      animation-timeline: view(block 60% 40%);
    }

    .texto {
      animation: acender linear both;
      animation-timeline: view(block 60% 40%);
    }
  }
}

@keyframes preencher {
  from {
    transform: scaleY(0);
  }
}

@keyframes acender-no {
  from {
    background: var(--linha);
  }
}

@keyframes acender {
  from {
    opacity: 0.65; /* abaixo disso o texto apagado perde o contraste mínimo */
  }
  50%,
  to {
    opacity: 1;
  }
}
</style>
