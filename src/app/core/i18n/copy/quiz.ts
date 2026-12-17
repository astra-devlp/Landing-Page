import { AppCopy, Lang } from '../i18n.models';

/** Quote quiz and savings calculator. */
export const QUIZ_COPY: Record<Lang, Pick<AppCopy, 'quiz' | 'calculator'>> = {
  es: {
    quiz: {
      eyebrow: 'Cotizador',
      title: 'Descubre qué necesita tu negocio en 30 segundos',
      intro: 'Responde 3 preguntas y te recomendamos por dónde empezar. Sin compromiso.',
      step: 'Paso {n} de {total}',
      back: 'Atrás',
      restart: 'Volver a empezar',
      questions: [
        {
          question: '¿Qué tipo de negocio tienes?',
          options: [
            {
              value: 'store',
              label: 'Tienda o comercio',
              icon: 'storefront',
            },
            {
              value: 'restaurant',
              label: 'Restaurante',
              icon: 'restaurant',
            },
            {
              value: 'health',
              label: 'Clínica o consultorio',
              icon: 'medical_services',
            },
            {
              value: 'distributor',
              label: 'Distribuidora',
              icon: 'local_shipping',
            },
            {
              value: 'services',
              label: 'Servicios profesionales',
              icon: 'work',
            },
            {
              value: 'startup',
              label: 'Emprendimiento o idea',
              icon: 'rocket_launch',
            },
          ],
        },
        {
          question: '¿Qué quieres resolver primero?',
          options: [
            {
              value: 'whatsapp',
              label: 'Atender mejor por WhatsApp',
              icon: 'chat',
            },
            {
              value: 'online',
              label: 'Vender por internet',
              icon: 'shopping_bag',
            },
            {
              value: 'control',
              label: 'Controlar caja e inventario',
              icon: 'inventory_2',
            },
            {
              value: 'automate',
              label: 'Automatizar pagos y facturas',
              icon: 'receipt_long',
            },
            {
              value: 'clients',
              label: 'Organizar clientes y ventas',
              icon: 'groups',
            },
            {
              value: 'product',
              label: 'Crear una app o plataforma',
              icon: 'cloud',
            },
          ],
        },
        {
          question: '¿Para cuándo lo necesitas?',
          options: [
            {
              value: 'now',
              label: 'Lo antes posible',
              icon: 'bolt',
            },
            {
              value: 'month',
              label: 'Este mes',
              icon: 'event',
            },
            {
              value: 'quarter',
              label: 'En 1 a 3 meses',
              icon: 'date_range',
            },
            {
              value: 'exploring',
              label: 'Solo estoy explorando',
              icon: 'explore',
            },
          ],
        },
      ],
      resultTitle: 'Te recomendamos empezar con',
      resultBody:
        'Según lo que nos contaste, este es el mejor punto de partida. Envíanos el resumen y te preparamos una propuesta gratis, con precio y etapas.',
      recommended: 'Recomendado',
      cta: 'Enviar mi resumen por WhatsApp',
      message:
        'Hola Astra Dev, hice el cotizador de la página.\nNegocio: {business}\nQuiero: {goal}\nPlazo: {timeline}\nMe recomendaron: {solutions}',
    },
    calculator: {
      eyebrow: 'Calculadora de ahorro',
      title: '¿Cuánto tiempo te puede ahorrar la IA?',
      intro:
        'Mueve los controles según tu día a día y mira cuántas horas podrías recuperar cada mes.',
      messages: 'Mensajes de clientes que respondes',
      receipts: 'Comprobantes de pago o facturas que revisas',
      perDay: 'al día',
      resultLabel: 'Podrías ahorrar cerca de',
      hoursUnit: 'horas al mes',
      days: '≈ {days} días completos de trabajo',
      note: 'Estimación aproximada: supone 3 minutos por mensaje (la IA atiende cerca del 70 %), 4 minutos por comprobante o factura y 26 días laborales al mes.',
      cta: 'Quiero recuperar ese tiempo',
      message:
        'Hola Astra Dev, usé la calculadora de ahorro: respondo unos {messages} mensajes y reviso {receipts} comprobantes o facturas al día. Quiero automatizarlo.',
    },
  },
  en: {
    quiz: {
      eyebrow: 'Quote finder',
      title: 'Find out what your business needs in 30 seconds',
      intro: 'Answer 3 questions and we’ll recommend where to start. No commitment.',
      step: 'Step {n} of {total}',
      back: 'Back',
      restart: 'Start over',
      questions: [
        {
          question: 'What kind of business do you run?',
          options: [
            {
              value: 'store',
              label: 'Store or retail',
              icon: 'storefront',
            },
            {
              value: 'restaurant',
              label: 'Restaurant',
              icon: 'restaurant',
            },
            {
              value: 'health',
              label: 'Clinic or practice',
              icon: 'medical_services',
            },
            {
              value: 'distributor',
              label: 'Distributor',
              icon: 'local_shipping',
            },
            {
              value: 'services',
              label: 'Professional services',
              icon: 'work',
            },
            {
              value: 'startup',
              label: 'Startup or idea',
              icon: 'rocket_launch',
            },
          ],
        },
        {
          question: 'What do you want to solve first?',
          options: [
            {
              value: 'whatsapp',
              label: 'Better WhatsApp service',
              icon: 'chat',
            },
            {
              value: 'online',
              label: 'Sell online',
              icon: 'shopping_bag',
            },
            {
              value: 'control',
              label: 'Control cash and inventory',
              icon: 'inventory_2',
            },
            {
              value: 'automate',
              label: 'Automate payments and invoices',
              icon: 'receipt_long',
            },
            {
              value: 'clients',
              label: 'Organize customers and sales',
              icon: 'groups',
            },
            {
              value: 'product',
              label: 'Build an app or platform',
              icon: 'cloud',
            },
          ],
        },
        {
          question: 'When do you need it?',
          options: [
            {
              value: 'now',
              label: 'As soon as possible',
              icon: 'bolt',
            },
            {
              value: 'month',
              label: 'This month',
              icon: 'event',
            },
            {
              value: 'quarter',
              label: 'In 1 to 3 months',
              icon: 'date_range',
            },
            {
              value: 'exploring',
              label: 'Just exploring',
              icon: 'explore',
            },
          ],
        },
      ],
      resultTitle: 'We recommend starting with',
      resultBody:
        'Based on what you told us, this is the best starting point. Send us the summary and we’ll prepare a free proposal with price and stages.',
      recommended: 'Recommended',
      cta: 'Send my summary on WhatsApp',
      message:
        'Hi Astra Dev, I used the quote finder on your website.\nBusiness: {business}\nI want to: {goal}\nTimeline: {timeline}\nRecommended: {solutions}',
    },
    calculator: {
      eyebrow: 'Savings calculator',
      title: 'How much time can AI save you?',
      intro:
        'Move the sliders to match your day and see how many hours you could get back every month.',
      messages: 'Customer messages you answer',
      receipts: 'Payment receipts or invoices you check',
      perDay: 'per day',
      resultLabel: 'You could save about',
      hoursUnit: 'hours a month',
      days: '≈ {days} full workdays',
      note: 'Rough estimate: assumes 3 minutes per message (AI handles about 70%), 4 minutes per receipt or invoice, and 26 workdays a month.',
      cta: 'I want that time back',
      message:
        'Hi Astra Dev, I used the savings calculator: I answer about {messages} messages and check {receipts} receipts or invoices a day. I want to automate it.',
    },
  },
  pt: {
    quiz: {
      eyebrow: 'Orçamento rápido',
      title: 'Descubra o que seu negócio precisa em 30 segundos',
      intro: 'Responda 3 perguntas e recomendamos por onde começar. Sem compromisso.',
      step: 'Passo {n} de {total}',
      back: 'Voltar',
      restart: 'Começar de novo',
      questions: [
        {
          question: 'Que tipo de negócio você tem?',
          options: [
            {
              value: 'store',
              label: 'Loja ou comércio',
              icon: 'storefront',
            },
            {
              value: 'restaurant',
              label: 'Restaurante',
              icon: 'restaurant',
            },
            {
              value: 'health',
              label: 'Clínica ou consultório',
              icon: 'medical_services',
            },
            {
              value: 'distributor',
              label: 'Distribuidora',
              icon: 'local_shipping',
            },
            {
              value: 'services',
              label: 'Serviços profissionais',
              icon: 'work',
            },
            {
              value: 'startup',
              label: 'Empreendimento ou ideia',
              icon: 'rocket_launch',
            },
          ],
        },
        {
          question: 'O que você quer resolver primeiro?',
          options: [
            {
              value: 'whatsapp',
              label: 'Atender melhor pelo WhatsApp',
              icon: 'chat',
            },
            {
              value: 'online',
              label: 'Vender pela internet',
              icon: 'shopping_bag',
            },
            {
              value: 'control',
              label: 'Controlar caixa e estoque',
              icon: 'inventory_2',
            },
            {
              value: 'automate',
              label: 'Automatizar pagamentos e notas',
              icon: 'receipt_long',
            },
            {
              value: 'clients',
              label: 'Organizar clientes e vendas',
              icon: 'groups',
            },
            {
              value: 'product',
              label: 'Criar um app ou plataforma',
              icon: 'cloud',
            },
          ],
        },
        {
          question: 'Para quando você precisa?',
          options: [
            {
              value: 'now',
              label: 'O quanto antes',
              icon: 'bolt',
            },
            {
              value: 'month',
              label: 'Este mês',
              icon: 'event',
            },
            {
              value: 'quarter',
              label: 'Em 1 a 3 meses',
              icon: 'date_range',
            },
            {
              value: 'exploring',
              label: 'Só estou pesquisando',
              icon: 'explore',
            },
          ],
        },
      ],
      resultTitle: 'Recomendamos começar com',
      resultBody:
        'Pelo que você contou, este é o melhor ponto de partida. Envie o resumo e preparamos uma proposta grátis, com preço e etapas.',
      recommended: 'Recomendado',
      cta: 'Enviar meu resumo pelo WhatsApp',
      message:
        'Olá Astra Dev, fiz o orçamento rápido do site.\nNegócio: {business}\nQuero: {goal}\nPrazo: {timeline}\nRecomendação: {solutions}',
    },
    calculator: {
      eyebrow: 'Calculadora de economia',
      title: 'Quanto tempo a IA pode economizar para você?',
      intro:
        'Ajuste os controles conforme o seu dia a dia e veja quantas horas você poderia recuperar por mês.',
      messages: 'Mensagens de clientes que você responde',
      receipts: 'Comprovantes ou notas que você confere',
      perDay: 'por dia',
      resultLabel: 'Você poderia economizar cerca de',
      hoursUnit: 'horas por mês',
      days: '≈ {days} dias inteiros de trabalho',
      note: 'Estimativa aproximada: considera 3 minutos por mensagem (a IA atende cerca de 70%), 4 minutos por comprovante ou nota e 26 dias úteis por mês.',
      cta: 'Quero recuperar esse tempo',
      message:
        'Olá Astra Dev, usei a calculadora de economia: respondo cerca de {messages} mensagens e confiro {receipts} comprovantes ou notas por dia. Quero automatizar isso.',
    },
  },
};
