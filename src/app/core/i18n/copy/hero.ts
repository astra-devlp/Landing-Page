import { AppCopy, Lang } from '../i18n.models';

/** Home hero. */
export const HERO_COPY: Record<Lang, Pick<AppCopy, 'hero'>> = {
  es: {
    hero: {
      eyebrow: 'Empresa de desarrollo de software',
      title: 'Hacemos el software que tu negocio usa',
      highlight: 'todos los días',
      body: 'Sistemas POS, ERP y CRM, bots de WhatsApp con IA, páginas web y plataformas a la medida. Los diseñamos, los lanzamos y los mantenemos nosotros.',
      catalogTitle: 'Lo que hacemos',
      ctaPrimary: 'Solicitar cotización',
      ctaSecondary: 'Ver soluciones',
      trust: [
        { icon: 'request_quote', text: 'Propuesta con alcance, fechas y precio' },
        { icon: 'layers', text: 'Entregas por etapas' },
        { icon: 'support_agent', text: 'Soporte técnico después de lanzar' },
      ],
      chat: {
        name: 'Asistente de tu tienda',
        status: 'en línea',
        messages: [
          { from: 'client', text: 'Hola, ¿tienen los tenis blancos en talla 40?' },
          {
            from: 'business',
            text: '¡Hola! Sí, nos quedan 3 pares. Cuestan $189.900. ¿Te aparto unos?',
          },
          { from: 'client', text: 'Sí, por favor. Paso hoy en la tarde.' },
          {
            from: 'business',
            text: 'Listo, quedaron a tu nombre hasta las 7:00 p. m. ¡Te esperamos!',
          },
        ],
        notificationTitle: 'Venta apartada en tu POS',
        notificationBody: 'El inventario se actualizó solo.',
        demo: {
          label: 'Ejemplo ilustrativo',
          channel: 'WhatsApp',
          assistant: 'Asistente con IA',
          system: 'Tu sistema',
          item: 'Tenis blancos · talla 40',
          stock: 'En inventario',
          unit: 'pares',
          held: 'Apartado',
        },
      },
    },
  },
  en: {
    hero: {
      eyebrow: 'Software development company',
      title: 'We build the software your business uses',
      highlight: 'every day',
      body: 'POS, ERP and CRM systems, AI WhatsApp bots, websites and custom platforms. We design them, launch them and keep them running.',
      catalogTitle: 'What we build',
      ctaPrimary: 'Request a quote',
      ctaSecondary: 'See solutions',
      trust: [
        { icon: 'request_quote', text: 'Proposal with scope, dates and price' },
        { icon: 'layers', text: 'Delivered in stages' },
        { icon: 'support_agent', text: 'Technical support after launch' },
      ],
      chat: {
        name: 'Your store assistant',
        status: 'online',
        messages: [
          { from: 'client', text: 'Hi, do you have the white sneakers in size 9?' },
          {
            from: 'business',
            text: 'Hi! Yes, we have 3 pairs left. They are $59. Want me to hold a pair?',
          },
          { from: 'client', text: 'Yes, please. I’ll stop by this afternoon.' },
          {
            from: 'business',
            text: 'Done, they’re on hold under your name until 7:00 p.m. See you!',
          },
        ],
        notificationTitle: 'Sale held in your POS',
        notificationBody: 'Inventory updated automatically.',
        demo: {
          label: 'Illustrative example',
          channel: 'WhatsApp',
          assistant: 'AI assistant',
          system: 'Your system',
          item: 'White sneakers · size 9',
          stock: 'In stock',
          unit: 'pairs',
          held: 'On hold',
        },
      },
    },
  },
  pt: {
    hero: {
      eyebrow: 'Empresa de desenvolvimento de software',
      title: 'Fazemos o software que o seu negócio usa',
      highlight: 'todos os dias',
      catalogTitle: 'O que fazemos',
      body: 'Sistemas PDV, ERP e CRM, bots de WhatsApp com IA, sites e plataformas sob medida. Nós projetamos, lançamos e mantemos.',
      ctaPrimary: 'Solicitar orçamento',
      ctaSecondary: 'Ver soluções',
      trust: [
        { icon: 'request_quote', text: 'Proposta com escopo, prazos e preço' },
        { icon: 'layers', text: 'Entregas por etapas' },
        { icon: 'support_agent', text: 'Suporte técnico depois do lançamento' },
      ],
      chat: {
        name: 'Assistente da sua loja',
        status: 'online',
        messages: [
          { from: 'client', text: 'Oi, vocês têm o tênis branco no número 40?' },
          {
            from: 'business',
            text: 'Oi! Temos sim, restam 3 pares. Custa R$ 289,90. Quer que eu separe um?',
          },
          { from: 'client', text: 'Quero, por favor. Passo aí hoje à tarde.' },
          {
            from: 'business',
            text: 'Pronto, ficou reservado no seu nome até as 19h. Te esperamos!',
          },
        ],
        notificationTitle: 'Venda reservada no seu PDV',
        notificationBody: 'O estoque foi atualizado sozinho.',
        demo: {
          label: 'Exemplo ilustrativo',
          channel: 'WhatsApp',
          assistant: 'Assistente com IA',
          system: 'Seu sistema',
          item: 'Tênis branco · nº 40',
          stock: 'Em estoque',
          unit: 'pares',
          held: 'Reservado',
        },
      },
    },
  },
};
