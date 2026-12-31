# Site do Marcos Lima (maquiador): portfólio

Responda sempre em português. O Joseph escreve em português.

## Objetivo
Portfólio do Marcos Lima Beauty. Quem chega precisa ver o **trabalho** primeiro e poder chamar no WhatsApp ou Instagram a qualquer momento.

## Stack
Vue 3 + Vite + TypeScript, criado com create-vue. Recomendado: Router, ESLint, Prettier, Tailwind 4 com `@tailwindcss/vite`. **Não temos confirmação do que foi instalado: confira o `package.json` antes de assumir.** Não reinstale nem sobrescreva `package.json`, `src/`, `README.md` ou `.gitignore` sem mostrar a mudança.

## Fonte da verdade
- Design system: `docs/design-system/` (leia `README.md`, `tokens.json`, `components/*/README.md` e `preview.html`). Siga os tokens; nos componentes use só tokens semânticos (`fundo`, `texto`, `acento`…), nunca cores da paleta direto.
- Wireframe da home e das páginas (1ª proposta): `docs/wireframe-home.html`.
- Decisões, padrões nossos e pendências: `docs/decisoes.md`. **Leia antes de planejar.**
- Referências visuais: `docs/referencias/` (ver aviso abaixo).
- Assets: logos e fotos em `docs/design-system/assets-originais/`; ícones em `docs/design-system/icones/`. Copie para `src/assets` ou `public` só o que for usar.

## Regras de estilo (resumo; detalhes no design system)
- Josefin Sans em tudo, em pesos finos: 200 nos títulos (em maiúsculas) e no corpo (mín. 16px), 300 em rótulos, botões e textos pequenos. A Tenor Sans do design system saiu porque era grossa ao lado da logo. Hospedar as fontes localmente na publicação.
- Cantos retos (raio 0). Sem caixa de foco nos campos. Uma coisa se move por vez; easing `cubic-bezier(.7,0,.15,1)`.
- Batom só na logo e no item ativo do menu. Ícones Phosphor Light, `currentColor`, nunca em Batom.
- Tema claro e escuro via tokens semânticos. Logo Tinta no claro, Osso no escuro.

## Evitar
Preto com dourado, glows, sombras pesadas, serifa óbvia, cara de template, animação em excesso, e-mail em destaque.

## Estrutura do site (base Suero; páginas ainda não confirmadas)
Intro, Home (trabalhos, serviços, sobre, depoimentos, Instagram, contato no rodapé), Portfólio em casos (grade + página do caso), Serviços (lista + página por serviço), Sobre, Contato. WhatsApp e Instagram sempre visíveis.

## Aviso sobre referências
`docs/referencias/` tem prints de sites de terceiros: só referência de estrutura. Não copiar nem publicar. Adicione `docs/referencias/` ao `.gitignore` (acrescentando uma linha, sem reescrever o arquivo).

## Em aberto
Veja `docs/decisoes.md`. Use placeholders claros (ex.: número de WhatsApp, @ do Instagram, serviços) e nunca invente dados do Marcos.

## Como trabalhar
Para tarefas grandes, proponha um plano e espere aprovação antes de escrever código. Faça mudanças pequenas, rode `lint`/`build` ao final e diga o que ficou pendente.
