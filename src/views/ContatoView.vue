<script setup lang="ts">
import { nextTick, onMounted, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'
import CampoData from '@/components/base/CampoData.vue'
import CampoForm from '@/components/base/CampoForm.vue'
import MeiaLua from '@/components/base/MeiaLua.vue'
import { vRevelar } from '@/composables/revelar'
import { site } from '@/content/site'

const dados = reactive({ nome: '', assunto: '', data: '', mensagem: '' })
const erros = reactive({ nome: '', mensagem: '' })
const aberto = ref(false)
// Antes de o JavaScript assumir, o navegador enviaria os dados no endereço da página.
const pronto = ref(false)
onMounted(() => (pronto.value = true))
const formulario = ref<HTMLFormElement>()
// Nem todo contato é de cliente: fotógrafos, marcas e colegas também escrevem.
const opcoes = [
  'Marcar uma maquiagem',
  'Sobrancelha',
  'Cabelo',
  'Ensaio ou editorial',
  'Parceria',
  'Outro assunto',
]

// O site não tem servidor: o envio abre o app da pessoa com a mensagem pronta.
// Enquanto não há e-mail em site.ts, ela vai para o WhatsApp.
async function enviar() {
  erros.nome = dados.nome.trim() ? '' : 'Escreva o seu nome.'
  erros.mensagem = dados.mensagem.trim() ? '' : 'Escreva a sua mensagem.'
  if (erros.nome || erros.mensagem) {
    aberto.value = false
    await nextTick()
    formulario.value?.querySelector<HTMLElement>('[aria-invalid]')?.focus()
    return
  }

  const assunto = `Contato pelo site: ${dados.nome.trim()}`
  const linhas = [
    `Nome: ${dados.nome.trim()}`,
    dados.assunto && `Assunto: ${dados.assunto}`,
    dados.data && `Data: ${dados.data.split('-').reverse().join('/')}`,
    '',
    dados.mensagem.trim(),
  ].filter((linha, i) => linha || i === 3)

  if (site.email) {
    const corpo = encodeURIComponent(linhas.join('\r\n'))
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(assunto)}&body=${corpo}`
  } else {
    const texto = encodeURIComponent([assunto, ...linhas.slice(1)].join('\n'))
    window.open(`${site.whatsapp.url}?text=${texto}`, '_blank', 'noopener')
  }
  aberto.value = true
}
</script>

<template>
  <section class="relative secao">
    <MeiaLua lado="esquerda" class="top-esp-6" />
    <div class="container-site grid gap-esp-6 md:grid-cols-2">
      <div
        v-revelar
        class="centro-no-celular grid content-start gap-esp-4 md:justify-items-start md:pr-esp-6"
      >
        <h1 class="text-h3">Contato</h1>
        <p class="font-display text-h2 font-extralight tracking-[0.08em] text-acento uppercase">
          Vamos conversar?
        </p>
        <p class="text-balance">
          Escreva para marcar um horário, propor um trabalho ou tirar uma dúvida.
        </p>
        <p>Atendo no {{ site.salao }}, em {{ site.cidade }}.</p>
        <BaseButton v-if="site.email" :href="site.whatsapp.url">Prefiro o WhatsApp</BaseButton>
        <BaseButton v-else :href="site.instagram.url">Ver o Instagram</BaseButton>
      </div>

      <form
        ref="formulario"
        v-revelar
        novalidate
        class="grid gap-esp-5"
        aria-label="Formulário de contato"
        @submit.prevent="enviar"
      >
        <CampoForm
          v-model="dados.nome"
          rotulo="Nome"
          name="nome"
          autocomplete="name"
          required
          :erro="erros.nome"
        />
        <div class="grid gap-esp-5 lg:grid-cols-2">
          <CampoForm
            v-model="dados.assunto"
            rotulo="Assunto (opcional)"
            name="assunto"
            :opcoes="opcoes"
          />
          <CampoData v-model="dados.data" rotulo="Data (opcional)" name="data" />
        </div>
        <CampoForm
          v-model="dados.mensagem"
          rotulo="Mensagem"
          name="mensagem"
          longo
          required
          :erro="erros.mensagem"
        />
        <div class="centro-no-celular grid gap-esp-3 md:justify-items-start">
          <BaseButton solido :disabled="!pronto">{{
            site.email ? 'Enviar por e-mail' : 'Enviar pelo WhatsApp'
          }}</BaseButton>
          <p class="text-pequeno text-texto-fraco">
            Uso o que você escrever só para responder ao seu contato. Veja a
            <RouterLink to="/privacidade" class="whitespace-nowrap underline underline-offset-4"
              >política de privacidade</RouterLink
            >.
          </p>
          <noscript class="text-pequeno">
            O formulário precisa de JavaScript. Sem ele, me chame no WhatsApp:
            {{ site.whatsapp.rotulo }}.
          </noscript>
          <p role="status" class="text-pequeno text-texto-fraco">
            <template v-if="aberto && site.email">
              A mensagem está pronta no seu app de e-mail, é só enviar. Se ele não abriu, escreva
              para {{ site.email }} ou me chame no WhatsApp.
            </template>
            <template v-else-if="aberto">
              A mensagem está pronta no WhatsApp, é só enviar. Se ele não abriu, me chame no
              <span class="whitespace-nowrap">{{ site.whatsapp.rotulo }}</span>.
            </template>
          </p>
        </div>
      </form>
    </div>
  </section>
</template>
