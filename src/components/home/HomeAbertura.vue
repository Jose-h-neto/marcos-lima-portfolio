<script setup lang="ts">
import { onMounted, ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import { hero } from '@/content/home'
import { site } from '@/content/site'

const atual = ref(0)
const tocando = ref(false)
const montado = ref(false)

function mudar(passo: 1 | -1) {
  const total = hero.slides.length
  atual.value = (atual.value + passo + total) % total
}

onMounted(() => {
  // As outras fotos só carregam depois da primeira.
  montado.value = true
  tocando.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
</script>

<template>
  <!-- Sobe por baixo da navbar, que é translúcida. -->
  <section aria-label="Destaques" class="hero -mt-18 grid md:-mt-22 md:min-h-140 md:grid-cols-2">
    <h1 class="sr-only">{{ site.nome }}, {{ site.profissao }} em {{ site.cidade }}</h1>

    <div
      class="texto flex flex-col justify-center gap-esp-4 py-esp-5 md:pt-22 pr-esp-4 max-md:order-2 md:pr-esp-7"
    >
      <p
        class="convite rotulo flex min-h-10 items-center self-start rounded-full border border-acento px-5 text-acento max-[350px]:px-4 max-[350px]:tracking-[0.14em] md:max-lg:px-4 md:max-lg:tracking-[0.14em]"
      >
        <span class="texto-centrado">{{ hero.rotulo }}</span>
      </p>
      <p class="frase">
        <span class="beleza block font-display text-acento">{{ hero.frase.destaque }}</span>
        {{ ' ' }}
        <span class="apoio block font-sans font-light text-texto-fraco">{{
          hero.frase.apoio
        }}</span>
      </p>
      <div class="botoes flex flex-wrap items-center gap-x-esp-5 gap-y-esp-2 md:mt-esp-3">
        <!-- No celular o WhatsApp já está na barra logo abaixo. -->
        <BaseButton :href="site.whatsapp.url" solido class="max-md:hidden">
          Chamar no WhatsApp
        </BaseButton>
        <BaseButton para="/portfolio">Ver portfólio</BaseButton>
      </div>
    </div>

    <div class="palco relative overflow-hidden bg-fundo-alt">
      <div class="fotos absolute inset-0">
        <template v-for="(slide, i) in hero.slides" :key="slide.foto.src">
          <img
            v-if="i === 0 || montado"
            :src="slide.foto.src"
            :srcset="slide.foto.srcset"
            :sizes="
              slide.foto.largura > slide.foto.altura
                ? '(max-width: 760px) 160vw, 90vw'
                : '(max-width: 760px) 100vw, 50vw'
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
        class="controles absolute inset-x-0 bottom-0 flex items-center gap-esp-2 px-esp-4 pt-esp-7 pb-esp-2 md:pr-18"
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
  font-size: clamp(2.75rem, 15vw, 5rem);
  line-height: 1.05;
  white-space: nowrap;
}

/* A Tenor Sans só tem um peso: o contraste vem do tamanho, da cor e da Josefin fina. */
.apoio {
  margin-top: 0.15em;
  font-size: 0.5em;
}

/* Alinha o texto com a logo. */
.texto {
  padding-left: max(24px, (100vw - 1240px) / 2);
}

.palco {
  height: calc(52svh + 4.5rem);
}

@media (min-width: 761px) {
  .frase {
    font-size: clamp(2.75rem, 6.6vw, 6.25rem);
  }

  .hero {
    height: 100svh;
  }

  .palco {
    height: 100%;
  }
}

/* Cada passo começa quando o anterior já está pousando: o convite, "Sua beleza" sobe, "assinada por mim." é escrita, os botões. */
@media (prefers-reduced-motion: no-preference) {
  .convite {
    animation: surgir 0.5s linear backwards;
  }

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
  background: linear-gradient(to top, rgb(21 16 13 / 0.55), transparent);
}

.lateral {
  position: absolute;
  inset-block: 0;
  display: flex;
  align-items: center;
  width: 30%;
  padding: 4.5rem 12px 0;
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

.lateral:focus-visible .seta {
  scale: 1.6;
}

@media (hover: hover) {
  .lateral:hover .seta {
    scale: 1.6;
  }
}

@media (prefers-reduced-motion: reduce) {
  .seta {
    transition: none;
  }
}

/* No desktop, a seta da direita se afasta da barra fixa de WhatsApp e Instagram. */
@media (min-width: 761px) {
  .lateral {
    padding: 0 60px 0 16px;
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
html[data-intro] .hero :is(.convite, .beleza, .apoio, .botoes, .tempo) {
  animation-play-state: paused !important;
}
</style>
