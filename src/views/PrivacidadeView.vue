<script setup lang="ts">
import { enderecosLegais, legal } from '@/content/legal'
import { linkWhatsapp, mensagens, site } from '@/content/site'

// Ao mudar o que o site coleta, grava ou carrega, mudar este texto e a data em content/legal.ts.
</script>

<template>
  <article class="container-site secao">
    <div class="texto grid max-w-170 gap-esp-6">
      <header class="grid gap-esp-3">
        <h1 class="text-h2">Privacidade</h1>
        <p>
          Este site mostra o meu trabalho e facilita o contato. Ele não tem cadastro, não usa
          cookies e não acompanha a sua navegação.
        </p>
        <p class="text-pequeno text-texto-fraco">
          Última atualização:
          <time :datetime="legal.atualizada.iso">{{ legal.atualizada.texto }}</time>
        </p>
      </header>

      <section>
        <h2 class="text-h3">Quem responde pelos dados</h2>
        <p>{{ legal.responsavel }}, conhecido como {{ site.nome }}. {{ legal.documento }}.</p>
        <p>
          Para falar sobre privacidade:
          <a :href="linkWhatsapp(mensagens.privacidade)" target="_blank" rel="noopener"
            >WhatsApp {{ site.whatsapp.rotulo }}</a
          >
          ou {{ legal.contato }}.
        </p>
      </section>

      <section>
        <h2 class="text-h3">Quais dados e para quê</h2>
        <ul>
          <li>
            <strong>Formulário de contato:</strong> nome e mensagem; assunto e data, se você quiser.
            Servem para responder ao seu contato e, se for o caso, combinar um horário. Evite
            escrever dados sensíveis, como informações de saúde.
          </li>
          <li>
            <strong>Tema do site:</strong> se você troca entre claro e escuro, a escolha fica
            guardada no seu navegador, até você limpar os dados dele. Eu não tenho acesso a ela.
          </li>
          <li>
            <strong>Posição da página:</strong> o navegador guarda até onde você rolou, para voltar
            ao mesmo ponto. Isso some quando você fecha a aba.
          </li>
          <li>
            <strong>Dados técnicos:</strong> como todo site, a hospedagem recebe o seu endereço IP
            quando você abre uma página.
          </li>
        </ul>
      </section>

      <section>
        <h2 class="text-h3">Como o formulário funciona</h2>
        <p v-if="site.email">
          O site não guarda o que você escreve. Ao tocar em enviar, ele abre o seu aplicativo de
          e-mail com a mensagem pronta. Eu só recebo a mensagem quando você confirma o envio.
        </p>
        <p v-else>
          O site não guarda o que você escreve. Ao tocar em enviar, ele monta um link com o texto e
          abre o WhatsApp. Eu só recebo a mensagem quando você confirma o envio na conversa.
        </p>
        <p>A conversa fica guardada por {{ legal.prazo }}.</p>
      </section>

      <section>
        <h2 class="text-h3">Com quem os dados são compartilhados</h2>
        <ul>
          <li>
            <strong>WhatsApp:</strong> recebe o texto do formulário quando o link abre e transporta
            a conversa, conforme a
            <a :href="enderecosLegais.whatsapp" target="_blank" rel="noopener"
              >política de privacidade do WhatsApp</a
            >.
          </li>
          <li>
            <strong>GitHub Pages:</strong> hospeda o site e registra o endereço IP de quem visita,
            por segurança, conforme a
            <a :href="enderecosLegais.github" target="_blank" rel="noopener"
              >declaração de privacidade do GitHub</a
            >.
          </li>
        </ul>
        <p>
          As duas empresas podem tratar dados fora do Brasil. Os botões de Instagram só abrem o
          perfil: nada do Instagram é carregado aqui.
        </p>
        <p>{{ legal.acesso }}</p>
      </section>

      <section>
        <h2 class="text-h3">Os seus direitos</h2>
        <p>
          O artigo 18 da Lei Geral de Proteção de Dados (Lei 13.709/2018) garante a você, a qualquer
          momento:
        </p>
        <ul>
          <li>confirmar se os seus dados são tratados e ter acesso a eles;</li>
          <li>corrigir dados incompletos, errados ou desatualizados;</li>
          <li>
            pedir anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou
            tratados fora da lei;
          </li>
          <li>pedir a portabilidade dos dados;</li>
          <li>pedir a eliminação de dados tratados com o seu consentimento;</li>
          <li>saber com quem os dados foram compartilhados;</li>
          <li>saber que pode negar o consentimento, e o que acontece nesse caso;</li>
          <li>retirar o consentimento.</li>
        </ul>
        <p>
          Para usar qualquer um deles, é só me chamar no WhatsApp. Você também pode recorrer à
          <a :href="enderecosLegais.anpd" target="_blank" rel="noopener"
            >Agência Nacional de Proteção de Dados (ANPD)</a
          >.
        </p>
      </section>

      <section>
        <h2 class="text-h3">Se você aparece em uma foto</h2>
        <p>
          As fotos mostram maquiagens que eu fiz. Se você está em uma delas e quer falar sobre o uso
          da sua imagem, me chame no WhatsApp.
        </p>
      </section>

      <!-- A folga de cima deixa o título abaixo da navbar quando se chega pelo link. -->
      <section id="acessibilidade" class="-mt-esp-4 pt-esp-4">
        <h2 class="text-h3">Acessibilidade</h2>
        <p>
          Quero que qualquer pessoa consiga ver o portfólio e falar comigo. O site foi feito para
          ser usado também só com o teclado, tem tema claro e escuro, descreve as fotos em texto e
          reduz as animações quando o seu aparelho pede menos movimento.
        </p>
        <p>
          Ele passou por testes automáticos, mas ainda não foi avaliado por pessoas que usam leitor
          de tela. Pode haver falhas.
        </p>
        <p>
          Se algo dificultar o seu uso,
          <a :href="linkWhatsapp(mensagens.acessibilidade)" target="_blank" rel="noopener"
            >me conte pelo WhatsApp</a
          >. Se puder, diga em qual página aconteceu e o que você usa para navegar.
        </p>
      </section>
    </div>
  </article>
</template>

<style scoped>
.texto section {
  display: grid;
  gap: var(--spacing-esp-3);
}

ul {
  display: grid;
  gap: var(--spacing-esp-2);
  padding-left: 1.1em;
  list-style: square;
}

li::marker {
  color: var(--acento);
}

strong {
  font-weight: 300;
}

a {
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
