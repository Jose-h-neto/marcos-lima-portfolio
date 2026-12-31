<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import type { Foto } from '@/content/ensaios'
import { hero } from '@/content/home'
import { linkWhatsapp, mensagens, site } from '@/content/site'

const atual = ref(0)
const tocando = ref(false)
// Só a foto atual e a próxima: as outras não pesam na entrada.
const carregadas = ref(new Set([0]))

function mudar(passo: 1 | -1) {
  const total = hero.slides.length
  atual.value = (atual.value + passo + total) % total
}

// No celular a foto cobre 80% da altura da tela, então é mais larga que ela.
const alturaTotal = ({ largura, altura }: Foto) => `${Math.round((largura / altura) * 80)}vh`

onMounted(() => {
  watch(atual, (i) => carregadas.value.add(i).add((i + 1) % hero.slides.length), {
    immediate: true,
    flush: 'sync',
  })
  tocando.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
</script>

<template>
  <!-- Foto em tela cheia, por baixo da navbar. -->
  <section aria-label="Destaques" class="hero -mt-18 grid md:-mt-22">
    <h1 class="sr-only">{{ site.nome }}, {{ site.profissao }} em {{ site.cidade }}</h1>

    <div class="texto sobre-foto flex flex-col gap-esp-3 md:gap-esp-4">
      <p class="frase">
        <span class="beleza block font-display text-acento">{{ hero.frase.destaque }}</span>
        {{ ' ' }}
        <span class="apoio block font-sans font-extralight text-texto-fraco">{{
          hero.frase.apoio
        }}</span>
      </p>
      <div class="botoes flex flex-wrap items-center gap-x-esp-5 gap-y-esp-2 md:mt-esp-3">
        <!-- No celular, o WhatsApp já está no canto da tela: o portfólio é a ação principal. -->
        <BaseButton para="/portfolio" solido class="md:hidden">Ver portfólio</BaseButton>
        <BaseButton :href="linkWhatsapp(mensagens.horario)" solido class="max-md:hidden">
          Chamar no WhatsApp
        </BaseButton>
        <BaseButton para="/portfolio" class="max-md:hidden">Ver portfólio</BaseButton>
      </div>
    </div>

    <div class="palco relative overflow-hidden">
      <div class="fotos absolute inset-0">
        <template v-for="(slide, i) in hero.slides" :key="slide.foto.src">
          <img
            v-if="carregadas.has(i)"
            :src="slide.foto.src"
            :srcset="slide.foto.srcset"
            :sizes="
              slide.foto.largura > slide.foto.altura
                ? `(max-width: 760px) ${alturaTotal(slide.foto)}, 90vw`
                : `(max-width: 760px) ${alturaTotal(slide.foto)}, 75vw`
            "
            :alt="slide.foto.alt"
            :aria-hidden="i !== atual"
            :fetchpriority="i === 0 ? 'high' : 'low'"
            :style="{ objectPosition: slide.foco }"
            class="absolute inset-0 size-full object-cover transition-opacity duration-1200 ease-cena motion-reduce:transition-none"
            :class="i === atual ? 'opacity-100' : 'opacity-0'"
          />
        </template>
      </div>

      <span class="veu absolute inset-0" aria-hidden="true" />

      <!-- Cada lateral da foto é clicável de cima a baixo; a seta só mostra onde. -->
      <button
        type="button"
        class="lateral foco-na-foto left-0 justify-start"
        aria-label="Foto anterior"
        @click="mudar(-1)"
      >
        <span class="seta"><BaseIcon nome="seta" class="rotate-180" /></span>
      </button>
      <button
        type="button"
        class="lateral foco-na-foto right-0 justify-end"
        aria-label="Próxima foto"
        @click="mudar(1)"
      >
        <span class="seta"><BaseIcon nome="seta" /></span>
      </button>

      <!-- Um fio por foto. O da foto atual se preenche e, quando termina, entra a próxima.
           A folga da direita livra o botão da barra fixa de contato. -->
      <div
        class="controles absolute inset-x-0 bottom-0 flex items-center gap-esp-2 px-esp-4 pt-esp-7 pb-esp-2"
      >
        <button
          v-for="(slide, i) in hero.slides"
          :key="slide.foto.src"
          type="button"
          class="foco-na-foto relative flex h-11 flex-1 cursor-pointer items-center"
          :aria-label="`Foto ${i + 1} de ${hero.slides.length}`"
          :aria-current="i === atual"
          @click="atual = i"
        >
          <span class="fio" :class="{ vista: i < atual }">
            <span
              v-if="i === atual"
              class="tempo"
              :style="{ animationPlayState: tocando ? 'running' : 'paused' }"
              @animationend="mudar(1)"
            />
          </span>
        </button>
        <button
          type="button"
          class="aperta foco-na-foto relative -mr-esp-2 grid size-11 flex-none cursor-pointer place-items-center"
          :aria-label="tocando ? 'Pausar as fotos' : 'Passar as fotos'"
          @click="tocando = !tocando"
        >
          <BaseIcon :nome="tocando ? 'pausar' : 'tocar'" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.frase {
  font-size: clamp(2.25rem, 12vw, 4.5rem);
  line-height: 1.05;
  white-space: nowrap;
}

/* Maiúsculas espaçadas, como nos outros títulos. O recuo tira o espaço que sobra na última letra. */
.beleza {
  margin-right: -0.08em;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* Tudo em traço fino, como a logo: a hierarquia vem do tamanho. */
.apoio {
  margin-top: 0.15em;
  font-size: 0.5em;
}

/* Texto e foto ocupam a mesma célula. Só os botões recebem o toque: o resto passa para a foto. */
.texto,
.palco {
  grid-area: 1 / 1;
}

.palco {
  height: 100svh;
  background: #15100d;
}

.texto {
  z-index: 1;
  pointer-events: none;
}

.botoes {
  pointer-events: auto;
}

/*
 * No celular e no tablet em pé, a foto termina antes do texto e se funde no Tinta: a boca não fica coberta.
 * `--base` é o que o texto ocupa abaixo da foto. É fixo, então vale para tela alta ou baixa.
 */
@media (max-width: 760px), (max-width: 1100px) and (orientation: portrait) {
  .hero {
    --margem-baixo: env(safe-area-inset-bottom);
    --base: calc(var(--margem-baixo) + 12rem);
  }

  .palco {
    min-height: 30rem;
  }

  .texto {
    align-items: center;
    align-self: end;
    padding: 0 24px calc(var(--margem-baixo) + 3.5rem);
    text-align: center;
  }

  .botoes {
    flex-direction: column;
    align-items: center;
  }

  .fotos {
    bottom: var(--base);
  }

  .veu {
    background: linear-gradient(
      to top,
      rgb(21 16 13) var(--base),
      rgb(21 16 13 / 0.75) calc(var(--base) + 4rem),
      rgb(21 16 13 / 0.3) calc(var(--base) + 8rem),
      transparent calc(var(--base) + 12rem)
    );
  }

  .controles {
    bottom: var(--margem-baixo);
  }

  /* As setas ficam no meio da foto, acima do texto. */
  .hero .lateral {
    padding-bottom: var(--base);
  }
}

/* No celular há um botão só, e o fio das fotos divide a linha com o botão de WhatsApp do canto. */
@media (max-width: 760px) {
  .hero {
    --base: calc(var(--margem-baixo) + 9.75rem);
  }

  .texto {
    padding-bottom: calc(var(--margem-baixo) + 4.75rem);
  }

  .controles {
    padding-right: 5rem;
    padding-bottom: 18px;
  }
}

/* No tablet, a barra de contato fica na lateral. */
@media (min-width: 761px) and (max-width: 1100px) and (orientation: portrait) {
  .frase {
    font-size: 5rem;
  }

  .controles {
    padding-right: 4.5rem;
  }
}

/* Celular deitado: sobra pouca altura. */
@media (max-width: 760px) and (max-height: 480px) {
  .palco {
    min-height: 100svh;
  }

  .frase {
    font-size: 2.75rem;
  }

  .hero {
    --base: calc(var(--margem-baixo) + 7.5rem);
  }

  .botoes {
    flex-direction: row;
  }
}

/*
 * No desktop, a foto fica à direita e a lateral esquerda se funde no Tinta, onde entra a frase.
 * Quase todas as fotos são em pé: esticadas na tela inteira, o rosto seria cortado.
 */
@media (min-width: 1101px), (min-width: 761px) and (orientation: landscape) {
  /* Alinhado à logo, menos em tela estreita: ali a seta precisa caber antes da frase. */
  .hero {
    --margem: max(4.5rem, (100vw - 1240px) / 2);
  }

  .palco {
    min-height: 35rem;
  }

  .texto {
    align-self: center;
    justify-self: start;
    padding-left: var(--margem);
  }

  .frase {
    font-size: clamp(2.5rem, 4.8vw, 4.5rem);
  }

  .fotos {
    left: 26%;
  }

  .veu {
    background: linear-gradient(
      to right,
      rgb(21 16 13) 26%,
      rgb(21 16 13 / 0.82) 34%,
      rgb(21 16 13 / 0.45) 43%,
      transparent 56%
    );
  }

  /* O fio começa na margem do texto; à direita, livra a barra fixa de contato. */
  .controles {
    padding-inline: var(--margem) max(4.5rem, var(--margem));
  }
}

/* Cada passo começa quando o anterior já está pousando: "Sua beleza" sobe, "assinada por mim." é escrita, os botões. */
@media (prefers-reduced-motion: no-preference) {
  .beleza {
    animation: subir 1s 0.15s var(--ease-entrada) backwards;
  }

  .apoio {
    animation: assinar 1s 0.55s var(--ease-cena) backwards;
  }

  .botoes {
    animation: surgir 0.5s 1.1s linear backwards;
  }
}

@keyframes surgir {
  from {
    opacity: 0;
  }
}

/* O corte acompanha a subida: a linha parece sair de trás de uma borda. */
@keyframes subir {
  from {
    clip-path: inset(-10% -5% 110% -5%);
    transform: translateY(110%);
  }
  to {
    clip-path: inset(-10% -5% 0% -5%);
    transform: translateY(0);
  }
}

@keyframes assinar {
  from {
    clip-path: inset(-20% 100% -30% 0);
  }
  to {
    clip-path: inset(-20% -5% -30% 0);
  }
}

/* Ao rolar, a foto sobe mais devagar que a página. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .fotos {
      animation: ficar linear both;
      animation-timeline: scroll(root);
      animation-range: 0 100svh;
    }
  }
}

@keyframes ficar {
  to {
    transform: translateY(16%);
  }
}

/* Os fios ficam sempre sobre a foto: Osso com um véu Tinta, nos dois temas. */
.controles {
  color: #f0e9e2;
}

@media (min-width: 761px) {
  .controles {
    background: linear-gradient(to top, rgb(21 16 13 / 0.55), transparent);
  }
}

.lateral {
  position: absolute;
  inset-block: 0;
  display: flex;
  align-items: center;
  width: 30%;
  padding: 4.5rem 4px 0;
  cursor: pointer;
}

/* Sem fundo. A sombra leve mantém a seta legível sobre foto clara. */
.seta {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  color: #f0e9e2;
  filter: drop-shadow(0 0 3px rgb(21 16 13 / 0.6));
  transition: scale 0.45s var(--ease-entrada);
}

/* Crescem para dentro da tela, a partir da borda. */
.lateral:first-of-type .seta {
  transform-origin: 10px center;
}

.lateral:last-of-type .seta {
  transform-origin: calc(100% - 10px) center;
}

.lateral:is(:focus-visible, :active) .seta {
  scale: 2.4;
}

@media (hover: hover) {
  .lateral:hover .seta {
    scale: 2.4;
  }
}

@media (prefers-reduced-motion: reduce) {
  .seta {
    transition: none;
  }
}

/* A seta da direita encosta na barra fixa de WhatsApp e Instagram. */
@media (min-width: 761px) {
  .lateral {
    padding: 0 4px;
  }

  .lateral:last-of-type {
    padding-right: 48px;
  }
}

.fio {
  position: relative;
  width: 100%;
  height: 2px;
  background: rgb(240 233 226 / 0.4);
}

.fio.vista {
  background: currentColor;
}

.tempo {
  position: absolute;
  inset: 0;
  background: currentColor;
  transform-origin: left;
  animation: tempo 6s linear both;
}

@keyframes tempo {
  from {
    transform: scaleX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tempo[style*='paused'] {
    animation: none;
  }
}
</style>

<style>
/* A abertura do hero e o tempo das fotos só começam quando a intro libera o site. */
html[data-intro] .hero :is(.beleza, .apoio, .botoes, .tempo) {
  animation-play-state: paused !important;
}
</style>
