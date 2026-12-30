<script setup lang="ts">
import { computed } from 'vue'
import { vRevelar } from '@/composables/revelar'
import { fotosDoEnsaio, type Foto } from '@/content/ensaios'
import type { Bloco } from '@/content/portfolio'

const props = defineProps<{ bloco: Bloco; sozinho?: boolean; prioridade?: boolean }>()
const emit = defineEmits<{ abrir: [indice: number] }>()

interface Item {
  foto: Foto
  indice: number
}

const fotos = fotosDoEnsaio(props.bloco.ensaio)

function itens(numeros: number[]): Item[] {
  return numeros.flatMap((n) => {
    const foto = fotos[n - 1]
    return foto ? [{ foto, indice: n - 1 }] : []
  })
}

const linhas = computed(() =>
  (props.bloco.destaque ? [props.bloco.destaque] : (props.bloco.linhas ?? [])).map(itens),
)

const proporcao = ({ largura, altura }: Foto) => largura / altura

const soma = (linha: Item[]) => linha.reduce((total, { foto }) => total + proporcao(foto), 0)

/*
 * Para os blocos da faixa fecharem na mesma altura h, a largura de cada um tem de ser
 * h × cresce + base. Os 6px são o espaço entre fotos do mesmo ensaio.
 */
const medida = computed(() => {
  const linha = linhas.value[0] ?? []
  const p = linha[0] ? proporcao(linha[0].foto) : 1
  return props.bloco.destaque
    ? { cresce: 1.5 * p, base: 6 - 3 * p }
    : { cresce: soma(linha), base: 6 * (linha.length - 1) }
})

function tamanhos(linha: Item[], i: number, foto: Foto) {
  const celular = linha.length === 1 ? 100 : linha.length === 3 && i === 0 ? 67 : 50
  const altura = props.sozinho ? 1240 / soma(linha) : 560
  const parte = props.bloco.destaque && i > 0 ? 0.5 : 1
  return `(max-width: 760px) ${celular}vw, ${Math.round(altura * proporcao(foto) * parte)}px`
}
</script>

<template>
  <div
    class="bloco"
    data-galeria
    :style="{ '--cresce': medida.cresce * 100, '--base': `${medida.base}px` }"
  >
    <div
      v-for="(linha, l) in linhas"
      :key="l"
      v-revelar
      class="linha"
      :class="{ destaque: bloco.destaque || linha.length === 3 }"
      :data-fixo="bloco.destaque ? '' : undefined"
      :style="{ '--p': linha[0] && proporcao(linha[0].foto) }"
    >
      <!-- Crescer na medida da proporção deixa a linha toda com a mesma altura. -->
      <button
        v-for="({ foto, indice }, i) in linha"
        :key="foto.src"
        type="button"
        class="foto"
        :style="{ '--p': proporcao(foto) }"
        @click="emit('abrir', indice)"
      >
        <img
          :src="foto.src"
          :srcset="foto.srcset"
          :sizes="tamanhos(linha, i, foto)"
          :width="foto.largura"
          :height="foto.altura"
          :alt="foto.alt"
          :loading="prioridade && l === 0 ? 'eager' : 'lazy'"
          class="imagem absolute inset-0 size-full object-cover"
        />
      </button>
    </div>
  </div>
</template>

<style scoped>
.bloco {
  display: grid;
  gap: 6px;
  align-content: start;
}

.linha {
  display: flex;
  gap: 6px;
}

.foto {
  position: relative;
  /* x100 porque uma soma menor que 1 não preenche a linha. */
  flex: calc(var(--p) * 100) 1 0;
  aspect-ratio: var(--p);
  min-width: 0;
  overflow: hidden;
  cursor: pointer;
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .imagem {
    transition: transform 0.8s var(--ease-entrada);
  }

  .foto:hover .imagem {
    transform: scale(1.04);
  }
}

/* Uma grande e duas empilhadas: a altura vem da grande. */
.destaque {
  display: grid;
  grid-template-columns: calc((100% - 6px + var(--p) * 3px) * 2 / 3) minmax(0, 1fr);
}

.destaque .foto {
  aspect-ratio: auto;
}

.destaque .foto:first-child {
  grid-row: span 2;
  aspect-ratio: var(--p);
}

@media (min-width: 761px) {
  .bloco {
    flex: var(--cresce) 1 var(--base);
    min-width: 0;
  }

  /* Trios em linha só viram "destaque" no celular, onde três lado a lado ficam miúdos. */
  .destaque:not([data-fixo]) {
    display: flex;
  }

  .destaque:not([data-fixo]) .foto {
    aspect-ratio: var(--p);
  }
}

/* Quatro em linha viram dois pares no celular. */
@media (max-width: 760px) {
  .linha:not(.destaque):has(> :nth-child(4)) {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}
</style>
