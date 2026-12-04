// src/paginas/inicio/dadosInicio.ts
import type { Slide } from '../../componentes/Carrossel'
import type { ItemFaq } from '../../componentes/Faq'

export const slides: Slide[] = [
  {
    id: 1,
    titulo: 'Encontra adversários.',
    texto: 'Procura equipas por bairro, município, modalidade e formato de jogo.',
  },
  {
    id: 2,
    titulo: 'Marca o jogo.',
    texto: 'Envia um pedido de clube com data, hora e campo, e acompanha a resposta.',
  },
  {
    id: 3,
    titulo: 'Entra em campo.',
    texto: 'Regista os resultados, sobe nas classificações e constrói rivalidades.',
  },
]

export const beneficios = [
  {
    icone: '🔎',
    titulo: 'Descoberta',
    texto: 'Encontra equipas próximas de ti, do teu bairro ao teu município.',
  },
  {
    icone: '📅',
    titulo: 'Organização',
    texto: 'Propostas estruturadas e estados claros: pendente, aceite, recusado.',
  },
  {
    icone: '🏆',
    titulo: 'Comunidade',
    texto: 'Resultados confirmados pelas duas equipas e classificações transparentes.',
  },
  {
    icone: '🆓',
    titulo: '100% gratuito',
    texto: 'Sem custos para as equipas. O objectivo é pôr o futebol amador a jogar.',
  },
]

export const passos = [
  { titulo: 'Cria a tua conta', texto: 'Só precisas do número de telefone. O email é opcional.' },
  { titulo: 'Regista a tua equipa', texto: 'Define nome, modalidade, formato e a zona onde jogas.' },
  { titulo: 'Pede clube', texto: 'Escolhe um adversário e envia a proposta de jogo.' },
  { titulo: 'Joga e regista o resultado', texto: 'As duas equipas confirmam e o jogo conta para as classificações.' },
]

export const perguntas: ItemFaq[] = [
  {
    pergunta: 'O Pedir Clube é gratuito?',
    resposta: 'Sim. Neste momento a plataforma é totalmente gratuita para as equipas e os jogadores.',
  },
  {
    pergunta: 'Preciso de email para criar conta?',
    resposta: 'Não. Entras com o teu número de telefone e uma palavra-passe. O email é opcional.',
  },
  {
    pergunta: 'O que é «pedir clube»?',
    resposta: 'É o convite que uma equipa faz a outra para marcar um jogo. Aqui, o pedido leva data, hora, campo e observações.',
  },
  {
    pergunta: 'Posso estar em mais do que uma equipa?',
    resposta: 'Sim. Um utilizador pode pertencer a várias equipas, com um papel em cada uma.',
  },
  {
    pergunta: 'Como é que um resultado fica confirmado?',
    resposta: 'Uma equipa submete o resultado e a adversária confirma ou contesta. Só os resultados confirmados contam para as classificações.',
  },
  {
    pergunta: 'Em que zonas funciona?',
    resposta: 'Vamos começar em Luanda e alargar progressivamente a outros municípios e províncias.',
  },
]