<script setup lang="ts">
import { nextTick, reactive, ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import CampoData from '@/components/base/CampoData.vue'
import CampoForm from '@/components/base/CampoForm.vue'
import MeiaLua from '@/components/base/MeiaLua.vue'
import { vRevelar } from '@/composables/revelar'
import { site } from '@/content/site'

const dados = reactive({ nome: '', assunto: '', data: '', mensagem: '' })
const erros = reactive({ nome: '', mensagem: '' })
const aberto = ref(false)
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

// O site não tem servidor: o envio abre o e-mail da pessoa com a mensagem pronta.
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
  const corpo = [
    `Nome: ${dados.nome.trim()}`,
    dados.assunto && `Assunto: ${dados.assunto}`,
    dados.data && `Data: ${dados.data.split('-').reverse().join('/')}`,
    '',
    dados.mensagem.trim(),
  ]
    .filter((linha, i) => linha || i === 3)
    .join('\r\n')

  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`
  aberto.value = true
}
</script>

<template>
  <section class="relative py-esp-6 md:py-esp-7">
    <MeiaLua lado="esquerda" class="top-esp-6" />
    <!-- Sem e-mail, não há para onde o formulário mandar: ficam só o WhatsApp e o Instagram. -->
    <div class="container-site grid gap-esp-6" :class="{ 'md:grid-cols-2': site.email }">
      <div v-revelar class="grid content-start justify-items-start gap-esp-4 md:pr-esp-6">
        <h1 class="text-h3">Contato</h1>
        <p class="font-display text-h1 text-acento">Vamos conversar?</p>
        <p class="text-balance">
          Escreva para marcar um horário, propor um trabalho ou tirar uma dúvida.
        </p>
        <p>Atendo no {{ site.salao }}, em {{ site.cidade }}.</p>
        <BaseButton v-if="site.email" :href="site.whatsapp.url">Prefiro o WhatsApp</BaseButton>
        <div v-else class="flex flex-wrap items-center gap-x-esp-5 gap-y-esp-2">
          <BaseButton :href="site.whatsapp.url" solido>Chamar no WhatsApp</BaseButton>
          <BaseButton :href="site.instagram.url">Ver o Instagram</BaseButton>
        </div>
      </div>

      <form
        v-if="site.email"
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
        <div class="grid justify-items-start gap-esp-3">
          <BaseButton solido>Enviar por e-mail</BaseButton>
          <p role="status" class="text-pequeno text-texto-fraco">
            <template v-if="aberto">
              A mensagem está pronta no seu app de e-mail, é só enviar. Se ele não abriu, escreva
              para {{ site.email }} ou me chame no WhatsApp.
            </template>
          </p>
        </div>
      </form>
    </div>
  </section>
</template>
