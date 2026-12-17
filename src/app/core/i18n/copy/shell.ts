import { whatsappUrl } from '../../../shared/utils/whatsapp';
import { AppCopy, Lang } from '../i18n.models';

/** Header, WhatsApp button and chat assistant: the parts of the page shell at the top. */
export const SHELL_COPY: Record<
  Lang,
  Pick<AppCopy, 'title' | 'nav' | 'header' | 'whatsapp' | 'floating' | 'chat'>
> = {
  es: {
    title: 'AstraDev — Empresa de desarrollo de software e inteligencia artificial',
    nav: [
      { label: 'Servicios', fragment: 'servicios' },
      { label: 'Productos', fragment: 'productos' },
      { label: 'Nosotros', fragment: 'empresa' },
      { label: 'IA', fragment: 'ia' },
      { label: 'Clientes', fragment: 'proyectos' },
      { label: 'Proceso', fragment: 'proceso' },
      { label: 'Contacto', fragment: 'contacto' },
    ],
    header: {
      quote: 'Cotizar',
      login: 'Iniciar sesión',
      loginHref: 'https://stock.astradevlp.com/login',
      openMenu: 'Abrir menú',
      language: 'Cambiar idioma',
      theme: 'Cambiar tema',
    },
    whatsapp: {
      href: whatsappUrl('Hola Astra Dev, quiero cotizar un proyecto.'),
      phone: '313 560 0641',
    },
    floating: {
      label: 'Cotizar por WhatsApp',
      aria: 'Escribir a Astra Dev por WhatsApp',
    },
    chat: {
      nudge: '👋 ¿Te ayudo a elegir la solución para tu negocio?',
      nudgeClose: 'Cerrar mensaje',
      open: 'Abrir el asistente de Astra Dev',
      close: 'Cerrar el asistente',
      title: 'Astra · Asistente virtual',
      status: 'Responde al instante',
      greeting:
        '¡Hola! 👋 Soy Astra, el asistente de Astra Dev. Cuéntame qué tipo de negocio tienes o qué quieres resolver y te digo cómo te podemos ayudar.',
      suggestions: [
        '¿Qué pueden hacer con IA?',
        'Quiero validar pagos automáticamente',
        'Tengo una tienda, ¿qué me recomiendas?',
      ],
      placeholder: 'Escribe tu pregunta…',
      send: 'Enviar',
      handoff: 'Hablar con una persona por WhatsApp',
      handoffMessage:
        'Hola Astra Dev, vengo del asistente de la página y quiero hablar con alguien.',
      handoffWithQuery: 'Hola Astra Dev, vengo del asistente de la página. Mi consulta: {query}',
      error: 'No pude responder en este momento. Inténtalo de nuevo o escríbenos por WhatsApp.',
      rateLimited:
        'Estoy recibiendo muchas preguntas. Espera un momento o escríbenos por WhatsApp.',
    },
  },
  en: {
    title: 'AstraDev — Software Development and Artificial Intelligence Company',
    nav: [
      { label: 'Services', fragment: 'servicios' },
      { label: 'Products', fragment: 'productos' },
      { label: 'About us', fragment: 'empresa' },
      { label: 'AI', fragment: 'ia' },
      { label: 'Clients', fragment: 'proyectos' },
      { label: 'Process', fragment: 'proceso' },
      { label: 'Contact', fragment: 'contacto' },
    ],
    header: {
      quote: 'Get a quote',
      login: 'Sign in',
      loginHref: 'https://stock.astradevlp.com/login',
      openMenu: 'Open menu',
      language: 'Switch language',
      theme: 'Switch theme',
    },
    whatsapp: {
      href: whatsappUrl('Hi Astra Dev, I would like a quote for a project.'),
      phone: '313 560 0641',
    },
    floating: {
      label: 'Quote on WhatsApp',
      aria: 'Message Astra Dev on WhatsApp',
    },
    chat: {
      nudge: '👋 Can I help you pick the right solution for your business?',
      nudgeClose: 'Close message',
      open: 'Open the Astra Dev assistant',
      close: 'Close the assistant',
      title: 'Astra · Virtual assistant',
      status: 'Replies instantly',
      greeting:
        'Hi! 👋 I’m Astra, Astra Dev’s assistant. Tell me what kind of business you run or what you want to solve, and I’ll tell you how we can help.',
      suggestions: [
        'What can you do with AI?',
        'I want to validate payments automatically',
        'I run a store, what do you recommend?',
      ],
      placeholder: 'Type your question…',
      send: 'Send',
      handoff: 'Talk to a person on WhatsApp',
      handoffMessage:
        'Hi Astra Dev, I come from the website assistant and would like to talk to someone.',
      handoffWithQuery: 'Hi Astra Dev, I come from the website assistant. My question: {query}',
      error: 'I couldn’t answer right now. Try again or message us on WhatsApp.',
      rateLimited: 'I’m getting a lot of questions. Wait a moment or message us on WhatsApp.',
    },
  },
  pt: {
    title: 'AstraDev — Empresa de desenvolvimento de software e inteligência artificial',
    nav: [
      { label: 'Serviços', fragment: 'servicios' },
      { label: 'Produtos', fragment: 'productos' },
      { label: 'Sobre nós', fragment: 'empresa' },
      { label: 'IA', fragment: 'ia' },
      { label: 'Clientes', fragment: 'proyectos' },
      { label: 'Processo', fragment: 'proceso' },
      { label: 'Contato', fragment: 'contacto' },
    ],
    header: {
      quote: 'Orçamento',
      login: 'Iniciar sessão',
      loginHref: 'https://stock.astradevlp.com/login',
      openMenu: 'Abrir menu',
      language: 'Mudar idioma',
      theme: 'Mudar tema',
    },
    whatsapp: {
      href: whatsappUrl('Olá Astra Dev, quero um orçamento para um projeto.'),
      phone: '313 560 0641',
    },
    floating: {
      label: 'Orçamento pelo WhatsApp',
      aria: 'Falar com a Astra Dev pelo WhatsApp',
    },
    chat: {
      nudge: '👋 Posso te ajudar a escolher a solução para o seu negócio?',
      nudgeClose: 'Fechar mensagem',
      open: 'Abrir o assistente da Astra Dev',
      close: 'Fechar o assistente',
      title: 'Astra · Assistente virtual',
      status: 'Responde na hora',
      greeting:
        'Olá! 👋 Sou a Astra, assistente da Astra Dev. Conte que tipo de negócio você tem ou o que quer resolver e eu digo como podemos ajudar.',
      suggestions: [
        'O que vocês fazem com IA?',
        'Quero validar pagamentos automaticamente',
        'Tenho uma loja, o que você recomenda?',
      ],
      placeholder: 'Digite sua pergunta…',
      send: 'Enviar',
      handoff: 'Falar com uma pessoa pelo WhatsApp',
      handoffMessage: 'Olá Astra Dev, vim do assistente do site e quero falar com alguém.',
      handoffWithQuery: 'Olá Astra Dev, vim do assistente do site. Minha dúvida: {query}',
      error: 'Não consegui responder agora. Tente de novo ou fale com a gente pelo WhatsApp.',
      rateLimited:
        'Estou recebendo muitas perguntas. Espere um pouco ou fale com a gente pelo WhatsApp.',
    },
  },
};
