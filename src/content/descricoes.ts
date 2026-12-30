import type { NomeEnsaio } from './ensaios'

/*
 * Texto alternativo de cada foto, na ordem dos arquivos. Descreve a maquiagem, nunca quem é a pessoa:
 * sem nome, idade, etnia ou gênero suposto. A exceção é o próprio Marcos, em `retrato-marcos`.
 * Foto nova sem descrição faz o build falhar.
 */
export const descricoes: Record<NomeEnsaio, string[]> = {
  'batom-escuro-fundo-dourado': [
    'Batom marrom-avermelhado com brilho, olhos em tom de cobre e pele luminosa, com luz dourada ao fundo',
  ],
  'blush-rosa-fundo-azul': [
    'Sombra e blush rosa unidos até as têmporas, delineado preto, pedrinhas de brilho em volta dos olhos e batom rosa-escuro',
    'A mesma maquiagem rosa com pedrinhas de brilho, vista entre mechas de cabelo ao vento',
    'Maquiagem rosa com brilhos em três quartos, com o blush subindo até a testa e batom rosa-escuro',
  ],
  'casaco-pelucia': [
    'Olhos com sombra prateada e delineado fino, blush pêssego e lábios nude com brilho, com casaco de pelúcia branco',
    'Olhos fechados mostrando a sombra prateada nas pálpebras, com blush pêssego e lábios nude com brilho',
  ],
  'coque-olho-esfumado': [
    'Olhos esfumados em marrom e lilás, pele iluminada e batom malva, com o cabelo preso em coque',
    'Olho esfumado em lilás e preto com sobrancelha definida e batom malva, com a mão apoiada no queixo',
    'Pele iluminada, olho esfumado e batom malva, com o coque visto em três quartos',
  ],
  'delineado-artistico-amarelo': [
    'Close do olho com delineado branco em desenho gráfico, sombra amarela no canto interno e laranja e vinho na pálpebra',
  ],
  'delineado-branco-lilas': [
    'Delineado branco contornando a pálpebra com sombra lilás, traço verde-água abaixo dos olhos e batom malva, em fundo roxo',
  ],
  'delineado-fundo-vermelho': [
    'Delineado preto na dobra da pálpebra com sombra clara, pele luminosa e lábios rosados, em fundo vermelho',
  ],
  'delineado-grafico-batom-preto': [
    'Delineado gráfico em preto e branco, contorno marcado e batom preto, em fundo roxo',
  ],
  'delineado-jardim': [
    'Delineado gatinho com sombra azul-acinzentada, pele iluminada e lábios nude com brilho, em um jardim',
    'Delineado preto rente aos cílios, blush rosado e lábios nude com brilho, em um jardim',
  ],
  'editorial-cobra': [
    'Pele iluminada e batom nude em fundo preto, com uma cobra enrolada no braço',
    'Delineado fino e batom nude, com o rosto virado para o lado e uma cobra em volta do pescoço',
    'Olhos fechados com sombra esfumada e batom nude, em luz vermelha, com uma cobra na mão',
    'Olhos fechados com delineado preto e pele iluminada, em luz vermelha, com uma cobra perto do rosto',
    'Delineado preto e batom nude, olhando por cima do ombro, com uma cobra nas costas',
  ],
  'noiva-lirios': [
    'Maquiagem de noiva com pele luminosa, sombra em tons de marrom e batom pêssego, com véu e buquê de lírios',
    'Marcos Lima aplica batom com pincel em uma noiva de olhos fechados',
    'Mão com aliança e unhas claras segurando um terço, ao lado do buquê de rosas e lírios brancos',
    'Maquiagem de noiva com pele natural e batom rosado, com cabelo preso e roupão branco de renda',
    'Noiva sorrindo de olhos fechados, com sombra em marrom-claro e batom rosado, segurando um frasco de perfume',
    'Close dos lábios com brilho em tom pêssego, ao lado do pincel de batom',
    'Maquiagem de noiva à meia-luz, com olhos marcados e batom rosado, e cabelo preso com flores',
  ],
  'ondas-camiseta-branca': [
    'Pele iluminada, blush rosado, cílios longos e batom rosa-queimado, com cabelo em ondas',
    'Iluminador nas maçãs do rosto e batom rosa-queimado, com cabelo loiro em ondas soltas',
    'Blush rosado, iluminador e batom rosa-queimado, com o cabelo em ondas visto por trás do ombro',
  ],
  'ondas-fundo-marrom': [
    'Olhos esfumados em ameixa com brilho rosado e batom vermelho-rosado, com cabelo em ondas meio preso',
    'Olho esfumado em ameixa visto em três quartos, com blush rosado e lábios vermelhos com brilho',
  ],
  'ondas-vestido-preto': [
    'Pele bronzeada, blush quente, olhos em tons de marrom e lábios nude com brilho, com cabelo em ondas',
    'Olhos em tons de marrom com cílios longos, blush quente e lábios nude com brilho',
    'Olhos fechados mostrando a sombra dourada, com blush quente e lábios nude com brilho',
  ],
  'pele-iluminada-fundo-lavanda': [
    'Olhos fechados com sombra rosada e cílios longos, pele iluminada e batom rosa, em fundo lavanda',
  ],
  'retrato-marcos': [
    'Marcos Lima com sombra roxa, batom vinho e óculos de lente âmbar, em fundo vermelho',
  ],
  'sombra-cobre-batom-vinho': [
    'Sombra cobre esfumada em preto e batom vinho, em fundo vermelho',
    'Olhos fechados mostrando a sombra cobre com brilho e os cílios longos, com batom vinho',
    'Close da sombra cobre com canto externo esfumado em preto e batom vinho',
  ],
  'sombra-verde-dupla': [
    'Duas pessoas lado a lado com sombra verde cintilante, uma com batom coral e a outra com lábios rosados',
    'Sombra verde cintilante, delineado preto e batom coral, com cabelo longo e liso',
    'Sombra verde esfumada, blush quente e batom coral, com tranças presas no alto',
    'Duas pessoas deitadas com os rostos próximos, com sombra verde e lábios em coral e rosa',
  ],
  'vestido-paete': [
    'Delineado preto com sombra azul-lilás, contorno marcado e lábios nude com brilho, com vestido de paetê',
    'Olhos com delineado preto e sombra azul-lilás, blush marcado e lábios nude, com as mãos no cabelo',
  ],
}
