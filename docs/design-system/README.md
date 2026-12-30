# Marcos Lima Beauty

A maquiagem do Marcos é a cor mais forte da página. O sistema é quieto: neutros quentes, títulos em fonte fina e caixa alta, cantos retos e uma coisa se movendo por vez.

## Princípios
- **60 / 30 / 10.** 60% respiro (Papel, Osso, Areia), 30% peso (Tinta, Café), 10% calor (Marrom, Argila).
- **Batom tem um papel só.** `batom` (#BB3239) marca a logo e o item ativo ou em hover do menu (sublinhado). Nada além disso: nem números, nem foco, nem fundo, nem botão. (O brand book limitava o Batom ao delineado da logo; o sublinhado ativo é uma extensão decidida pelo Joseph.)
- **Fundo claro: logo Tinta. Fundo escuro: logo Osso.** No Marrom, só a versão de uma cor.
- **Tudo reto.** `raio-0` em botões, cards, campos e imagens.
- **Uma coisa se move por vez.** A linha (`Fio`) abre a cena, a imagem surge devagar, a galeria cede espaço ao retrato escolhido. Easing `cubic-bezier(.7,0,.15,1)`.

## Tipografia
**Títulos:** Tenor Sans, em CAIXA ALTA com tracking `0.12em` a `0.14em`, só para títulos curtos (até 4 palavras) e a partir de 24px. Frases e títulos longos ficam em caixa normal. **Corpo e rótulos:** Josefin Sans, 18px / 1,6, numerais lining (`font-variant-numeric: lining-nums`); rótulos 12px SemiBold em caixa alta, `0.22em`. A Josefin é de x-height baixa: não use abaixo de 16px. As fontes vêm do Google Fonts; ao publicar, hospede localmente.

**Escala (razão ~1,333, em rem):** display 5rem, h1 3.5rem, h2 2.25rem, h3 1.5rem, corpo 1.125rem, pequeno 0.9375rem, rótulo 0.75rem. Nos componentes os títulos usam `clamp()` para não estourar no celular (ex.: display `clamp(2.75rem, 7vw, 5rem)`).

## Como falar
Frases curtas e calmas, na primeira pessoa ou direta. Exemplos do moodboard: "O delineado sobe e assina o nome." "A marca em uso."

## Layout
Base de 8px: `esp-1` 4 (ajuste fino), 2 → 8, 3 → 16, 4 → 24, 5 → 32, 6 → 48, 7 → 64, 8 → 96, 9 → 128. Container `min(1240px, 100% - 48px)`, grade de 12 colunas com gutter `esp-4` (24px), seções com `esp-7` a `esp-9` de respiro vertical. Imagem grande, menu quieto, marca fina.

## Ícones
**Phosphor Icons, peso Light** (licença MIT), 16 ícones prontos em `assets/Icones`. Foi o peso que melhor casou com os fios da logo e com a Josefin a 24px; o Thin é mais fino, mas some abaixo de 32px. Tamanhos 16, 24 e 32px (`icone-sm`, `md`, `lg`), sempre `currentColor`, nunca em Batom. Detalhes no componente Icones.

## Tema escuro
Tokens semânticos (`fundo`, `texto`, `linha`, `acento`, `destaque`…) têm valor claro e escuro; os componentes usam só eles. Escuro: fundo Tinta, texto Osso, linhas #6D5A50, botão sólido Osso sobre Tinta. O Batom clareia para #E05A60 (derivado, 5:1 sobre Tinta). Use a logo para fundo escuro. As cores da paleta (Papel, Marrom…) não mudam por tema; use sempre o token semântico.

## Contraste
Texto em Tinta sobre Papel, Osso ou Areia passa AA. Osso sobre Marrom e sobre Tinta passa AA. Argila não serve como texto sobre Papel.

## Componentes
Button, Card, Nav, Field, Fio, Galeria. Todos usam só tokens, com estados (hover, foco, desativado, erro) e alvos de 44 a 48px. Prévias ao vivo e diretrizes em cada um.

## Cores semânticas
Use `fundo`, `texto`, `texto-fraco`, `linha`, `acento`, `destaque`, `erro` nos componentes, não as cores da paleta.

## Assets
Logos (logo e selo ML, claro e escuro) e fotos em baixa resolução vêm do moodboard. Para o site, peça os originais em alta resolução. A Galeria usa blocos de cor nas prévias.
