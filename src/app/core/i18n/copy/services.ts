import { whatsappUrl } from '../../../shared/utils/whatsapp';
import { AppCopy, Lang } from '../i18n.models';

/** Home services and the sectors we work with. */
export const SERVICES_COPY: Record<Lang, Pick<AppCopy, 'services' | 'sectors'>> = {
  es: {
    services: {
      eyebrow: 'Soluciones',
      title: 'Todo el software que tu negocio necesita',
      intro: 'Elige por dónde empezar. Cada solución se adapta a tu negocio y puede crecer con él.',
      idealFor: 'Ideal para',
      cta: 'Cotizar',
      unsureTitle: '¿No sabes cuál necesitas?',
      unsureBody: 'Cuéntanos qué quieres resolver y te recomendamos la mejor opción.',
      unsureCta: 'Pedir asesoría',
      unsureHref: whatsappUrl(
        'Hola Astra Dev, quiero mejorar mi negocio con software pero no sé por dónde empezar.',
      ),
      popular: 'Más pedido',
      groups: {
        all: 'Todas',
        manage: 'Organiza tu negocio',
        sell: 'Vende más',
        automate: 'Automatiza con IA',
      },
      items: [
        {
          icon: 'point_of_sale',
          group: 'manage',
          popular: true,
          page: 'pos',
          title: 'Sistema POS',
          description:
            'Cobra rápido, factura y controla la caja. Sabes qué se vendió cada día sin hojas de cálculo.',
          idealFor: 'tiendas, restaurantes y ferreterías',
          href: whatsappUrl('Hola Astra Dev, quiero cotizar un sistema POS.'),
        },
        {
          icon: 'inventory_2',
          group: 'manage',
          title: 'ERP',
          description:
            'Inventario, compras, ventas y reportes conectados en un solo sistema para toda la empresa.',
          idealFor: 'distribuidoras y empresas en crecimiento',
          href: whatsappUrl('Hola Astra Dev, quiero cotizar un ERP.'),
        },
        {
          icon: 'groups',
          group: 'manage',
          title: 'CRM',
          description:
            'Organiza clientes y oportunidades. Haz seguimiento a cada venta para que ninguna se pierda.',
          idealFor: 'equipos comerciales y empresas de servicios',
          href: whatsappUrl('Hola Astra Dev, quiero cotizar un CRM.'),
        },
        {
          icon: 'chat',
          group: 'sell',
          popular: true,
          page: 'bot',
          title: 'Bots de WhatsApp',
          description:
            'Un asistente con IA que responde, agenda y vende por WhatsApp a cualquier hora del día.',
          idealFor: 'negocios que reciben muchos mensajes',
          href: whatsappUrl('Hola Astra Dev, quiero cotizar un bot de WhatsApp.'),
        },
        {
          icon: 'web',
          group: 'sell',
          title: 'Páginas web y landing pages',
          description:
            'Sitios rápidos y claros que explican lo que haces y convierten visitas en clientes.',
          idealFor: 'negocios que quieren vender en línea',
          href: whatsappUrl('Hola Astra Dev, quiero cotizar una página web.'),
        },
        {
          icon: 'cloud',
          group: 'sell',
          title: 'Plataformas SaaS',
          description:
            'Convertimos tu idea en un producto web por suscripción, listo para recibir usuarios y cobrar.',
          idealFor: 'emprendedores y startups',
          href: whatsappUrl('Hola Astra Dev, quiero cotizar una plataforma SaaS.'),
        },
        {
          icon: 'neurology',
          group: 'automate',
          page: 'ia',
          title: 'Integraciones de IA',
          description:
            'Conectamos inteligencia artificial a tus sistemas para automatizar tareas y responder con tu propia información.',
          idealFor: 'empresas que quieren ahorrar tiempo',
          href: whatsappUrl(
            'Hola Astra Dev, quiero integrar inteligencia artificial en mi negocio.',
          ),
        },
        {
          icon: 'settings_suggest',
          group: 'automate',
          title: 'Sistemas a la medida',
          description:
            '¿Tu proceso no encaja en ningún programa? Lo construimos a tu forma de trabajar.',
          idealFor: 'operaciones con necesidades únicas',
          href: whatsappUrl('Hola Astra Dev, quiero cotizar un sistema a la medida.'),
        },
      ],
    },
    sectors: {
      eyebrow: 'Para quién',
      title: '¿Tu negocio se parece a alguno de estos?',
      intro: 'Estos son algunos de los problemas que resolvemos todos los días.',
      cta: 'Ver cómo te ayudamos',
      message: 'Hola Astra Dev, vengo de la página. Mi negocio: {sector}. ¿Cómo me pueden ayudar?',
      items: [
        {
          icon: 'storefront',
          title: 'Tiendas y comercios',
          description: 'Caja, inventario y ventas en línea en un mismo lugar.',
        },
        {
          icon: 'restaurant',
          title: 'Restaurantes',
          description: 'Pedidos, domicilios y reservas que llegan por WhatsApp.',
        },
        {
          icon: 'medical_services',
          title: 'Clínicas y consultorios',
          description: 'Agenda de citas y recordatorios automáticos para tus pacientes.',
        },
        {
          icon: 'local_shipping',
          title: 'Distribuidoras',
          description: 'Pedidos, bodegas y cartera bajo control.',
        },
        {
          icon: 'work',
          title: 'Servicios profesionales',
          description: 'Clientes, cotizaciones y seguimiento comercial ordenados.',
        },
        {
          icon: 'rocket_launch',
          title: 'Emprendedores',
          description: 'Tu idea convertida en una app o plataforma lista para vender.',
        },
      ],
    },
  },
  en: {
    services: {
      eyebrow: 'Solutions',
      title: 'All the software your business needs',
      intro: 'Pick where to start. Every solution adapts to your business and grows with it.',
      idealFor: 'Ideal for',
      cta: 'Get a quote',
      unsureTitle: 'Not sure which one you need?',
      unsureBody: 'Tell us what you want to solve and we’ll recommend the best option.',
      unsureCta: 'Ask for advice',
      unsureHref: whatsappUrl(
        'Hi Astra Dev, I want to improve my business with software but I am not sure where to start.',
      ),
      popular: 'Most requested',
      groups: {
        all: 'All',
        manage: 'Run your business',
        sell: 'Sell more',
        automate: 'Automate with AI',
      },
      items: [
        {
          icon: 'point_of_sale',
          group: 'manage',
          popular: true,
          page: 'pos',
          title: 'POS system',
          description:
            'Charge fast, issue invoices, and control the till. Know what sold every day without spreadsheets.',
          idealFor: 'stores, restaurants, and hardware shops',
          href: whatsappUrl('Hi Astra Dev, I would like a quote for a POS system.'),
        },
        {
          icon: 'inventory_2',
          group: 'manage',
          title: 'ERP',
          description:
            'Inventory, purchasing, sales, and reports connected in a single system for the whole company.',
          idealFor: 'distributors and growing companies',
          href: whatsappUrl('Hi Astra Dev, I would like a quote for an ERP.'),
        },
        {
          icon: 'groups',
          group: 'manage',
          title: 'CRM',
          description:
            'Organize customers and opportunities. Follow up on every deal so none slips away.',
          idealFor: 'sales teams and service companies',
          href: whatsappUrl('Hi Astra Dev, I would like a quote for a CRM.'),
        },
        {
          icon: 'chat',
          group: 'sell',
          popular: true,
          page: 'bot',
          title: 'WhatsApp bots',
          description:
            'An AI assistant that answers, books, and sells on WhatsApp at any hour of the day.',
          idealFor: 'businesses that get lots of messages',
          href: whatsappUrl('Hi Astra Dev, I would like a quote for a WhatsApp bot.'),
        },
        {
          icon: 'web',
          group: 'sell',
          title: 'Websites and landing pages',
          description:
            'Fast, clear sites that explain what you do and turn visitors into customers.',
          idealFor: 'businesses that want to sell online',
          href: whatsappUrl('Hi Astra Dev, I would like a quote for a website.'),
        },
        {
          icon: 'cloud',
          group: 'sell',
          title: 'SaaS platforms',
          description:
            'We turn your idea into a subscription web product, ready to onboard users and charge them.',
          idealFor: 'founders and startups',
          href: whatsappUrl('Hi Astra Dev, I would like a quote for a SaaS platform.'),
        },
        {
          icon: 'neurology',
          group: 'automate',
          page: 'ia',
          title: 'AI integrations',
          description:
            'We connect artificial intelligence to your systems to automate tasks and answer with your own data.',
          idealFor: 'companies that want to save time',
          href: whatsappUrl(
            'Hi Astra Dev, I would like to add artificial intelligence to my business.',
          ),
        },
        {
          icon: 'settings_suggest',
          group: 'automate',
          title: 'Custom systems',
          description:
            'Does your process not fit any off-the-shelf tool? We build it around the way you work.',
          idealFor: 'operations with unique needs',
          href: whatsappUrl('Hi Astra Dev, I would like a quote for a custom system.'),
        },
      ],
    },
    sectors: {
      eyebrow: 'Who it’s for',
      title: 'Does your business look like one of these?',
      intro: 'These are some of the problems we solve every day.',
      cta: 'See how we help',
      message:
        'Hi Astra Dev, I come from your website. My business: {sector}. How can you help me?',
      items: [
        {
          icon: 'storefront',
          title: 'Stores and retail',
          description: 'Till, inventory, and online sales in one place.',
        },
        {
          icon: 'restaurant',
          title: 'Restaurants',
          description: 'Orders, deliveries, and bookings that arrive on WhatsApp.',
        },
        {
          icon: 'medical_services',
          title: 'Clinics and practices',
          description: 'Appointment booking and automatic reminders for your patients.',
        },
        {
          icon: 'local_shipping',
          title: 'Distributors',
          description: 'Orders, warehouses, and receivables under control.',
        },
        {
          icon: 'work',
          title: 'Professional services',
          description: 'Clients, quotes, and sales follow-up kept in order.',
        },
        {
          icon: 'rocket_launch',
          title: 'Founders',
          description: 'Your idea turned into an app or platform ready to sell.',
        },
      ],
    },
  },
  pt: {
    services: {
      eyebrow: 'Soluções',
      title: 'Todo o software que o seu negócio precisa',
      intro: 'Escolha por onde começar. Cada solução se adapta ao seu negócio e cresce com ele.',
      idealFor: 'Ideal para',
      cta: 'Pedir orçamento',
      unsureTitle: 'Não sabe qual você precisa?',
      unsureBody: 'Conte o que você quer resolver e recomendamos a melhor opção.',
      unsureCta: 'Pedir consultoria',
      unsureHref: whatsappUrl(
        'Olá Astra Dev, quero melhorar meu negócio com software, mas não sei por onde começar.',
      ),
      popular: 'Mais pedido',
      groups: {
        all: 'Todas',
        manage: 'Organize seu negócio',
        sell: 'Venda mais',
        automate: 'Automatize com IA',
      },
      items: [
        {
          icon: 'point_of_sale',
          group: 'manage',
          popular: true,
          page: 'pos',
          title: 'Sistema PDV',
          description:
            'Cobre rápido, emita notas e controle o caixa. Saiba o que foi vendido a cada dia sem planilhas.',
          idealFor: 'lojas, restaurantes e materiais de construção',
          href: whatsappUrl('Olá Astra Dev, quero um orçamento de sistema PDV.'),
        },
        {
          icon: 'inventory_2',
          group: 'manage',
          title: 'ERP',
          description:
            'Estoque, compras, vendas e relatórios conectados em um único sistema para toda a empresa.',
          idealFor: 'distribuidoras e empresas em crescimento',
          href: whatsappUrl('Olá Astra Dev, quero um orçamento de ERP.'),
        },
        {
          icon: 'groups',
          group: 'manage',
          title: 'CRM',
          description:
            'Organize clientes e oportunidades. Acompanhe cada venda para que nenhuma se perca.',
          idealFor: 'equipes comerciais e empresas de serviços',
          href: whatsappUrl('Olá Astra Dev, quero um orçamento de CRM.'),
        },
        {
          icon: 'chat',
          group: 'sell',
          popular: true,
          page: 'bot',
          title: 'Bots de WhatsApp',
          description:
            'Um assistente com IA que responde, agenda e vende pelo WhatsApp a qualquer hora do dia.',
          idealFor: 'negócios que recebem muitas mensagens',
          href: whatsappUrl('Olá Astra Dev, quero um orçamento de bot de WhatsApp.'),
        },
        {
          icon: 'web',
          group: 'sell',
          title: 'Sites e landing pages',
          description:
            'Sites rápidos e claros que explicam o que você faz e transformam visitas em clientes.',
          idealFor: 'negócios que querem vender on-line',
          href: whatsappUrl('Olá Astra Dev, quero um orçamento de site.'),
        },
        {
          icon: 'cloud',
          group: 'sell',
          title: 'Plataformas SaaS',
          description:
            'Transformamos sua ideia em um produto web por assinatura, pronto para receber usuários e cobrar.',
          idealFor: 'empreendedores e startups',
          href: whatsappUrl('Olá Astra Dev, quero um orçamento de plataforma SaaS.'),
        },
        {
          icon: 'neurology',
          group: 'automate',
          page: 'ia',
          title: 'Integrações de IA',
          description:
            'Conectamos inteligência artificial aos seus sistemas para automatizar tarefas e responder com as suas próprias informações.',
          idealFor: 'empresas que querem economizar tempo',
          href: whatsappUrl(
            'Olá Astra Dev, quero integrar inteligência artificial ao meu negócio.',
          ),
        },
        {
          icon: 'settings_suggest',
          group: 'automate',
          title: 'Sistemas sob medida',
          description:
            'Seu processo não se encaixa em nenhum programa? Construímos do jeito que você trabalha.',
          idealFor: 'operações com necessidades únicas',
          href: whatsappUrl('Olá Astra Dev, quero um orçamento de sistema sob medida.'),
        },
      ],
    },
    sectors: {
      eyebrow: 'Para quem',
      title: 'Seu negócio se parece com algum destes?',
      intro: 'Estes são alguns dos problemas que resolvemos todos os dias.',
      cta: 'Ver como ajudamos',
      message: 'Olá Astra Dev, vim do site. Meu negócio: {sector}. Como vocês podem me ajudar?',
      items: [
        {
          icon: 'storefront',
          title: 'Lojas e comércio',
          description: 'Caixa, estoque e vendas on-line em um só lugar.',
        },
        {
          icon: 'restaurant',
          title: 'Restaurantes',
          description: 'Pedidos, entregas e reservas que chegam pelo WhatsApp.',
        },
        {
          icon: 'medical_services',
          title: 'Clínicas e consultórios',
          description: 'Agenda de consultas e lembretes automáticos para seus pacientes.',
        },
        {
          icon: 'local_shipping',
          title: 'Distribuidoras',
          description: 'Pedidos, depósitos e contas a receber sob controle.',
        },
        {
          icon: 'work',
          title: 'Serviços profissionais',
          description: 'Clientes, orçamentos e acompanhamento comercial organizados.',
        },
        {
          icon: 'rocket_launch',
          title: 'Empreendedores',
          description: 'Sua ideia transformada em um app ou plataforma pronta para vender.',
        },
      ],
    },
  },
};
