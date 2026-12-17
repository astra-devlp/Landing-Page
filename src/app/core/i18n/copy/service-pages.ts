import { AppCopy, Lang } from '../i18n.models';

/** Service pages (/pos, /bot-whatsapp, /ia). */
export const SERVICE_PAGES_COPY: Record<Lang, Pick<AppCopy, 'servicePages'>> = {
  es: {
    servicePages: {
      details: 'Ver detalles',
      benefitsTitle: 'Qué incluye',
      idealTitle: 'Ideal para',
      projectTitle: 'Míralo en acción',
      faqTitle: 'Preguntas frecuentes',
      ask: 'Pregúntale a Astra',
      pages: {
        pos: {
          seoTitle: 'Sistema POS con inventario a la medida | Astra Dev',
          seoDescription:
            'Sistema POS para tiendas, restaurantes y ferreterías: cobra rápido, factura y controla caja e inventario en tiempo real. Cotiza gratis por WhatsApp.',
          eyebrow: 'Sistema POS',
          title: 'Cobra rápido y controla tu negocio',
          highlight: 'sin hojas de cálculo.',
          body: 'Un punto de venta hecho a la forma en que trabajas: caja, facturación, inventario en tiempo real y reportes del día, en computador o tablet.',
          benefits: [
            {
              icon: 'point_of_sale',
              title: 'Caja y facturación',
              description: 'Cobra en segundos y factura cada venta sin errores.',
            },
            {
              icon: 'inventory_2',
              title: 'Inventario en tiempo real',
              description: 'Cada venta descuenta el stock y te avisa lo que se está agotando.',
            },
            {
              icon: 'bar_chart',
              title: 'Reportes del día',
              description: 'Sabes cuánto vendiste, qué se vendió más y cómo va tu caja.',
            },
            {
              icon: 'group',
              title: 'Varios usuarios y cajas',
              description: 'Cada empleado con su usuario y permisos, en una o varias cajas.',
            },
            {
              icon: 'devices',
              title: 'Computador y tablet',
              description: 'Funciona en los equipos que ya tienes.',
            },
            {
              icon: 'link',
              title: 'Se conecta',
              description: 'Con tu página web, tu bot de WhatsApp o tu facturación.',
            },
          ],
          idealFor: ['Tiendas y comercios', 'Restaurantes', 'Ferreterías', 'Distribuidoras'],
          faq: [
            {
              question: '¿Puedo pasar mis productos actuales?',
              answer:
                'En la mayoría de los casos sí: podemos importar tus productos desde Excel o desde tu sistema actual.',
            },
            {
              question: '¿Puedo empezar con una sola caja?',
              answer:
                'Sí. Empiezas con lo que necesitas hoy y agregas cajas, usuarios o funciones cuando tu negocio crezca.',
            },
            {
              question: '¿Cuánto cuesta?',
              answer:
                'Depende de cuántas cajas, usuarios y funciones necesites. Te enviamos una propuesta con precio y etapas antes de empezar, sin compromiso.',
            },
          ],
          whatsappMessage:
            'Hola Astra Dev, vi la página del sistema POS y quiero cotizar uno para mi negocio.',
        },
        bot: {
          seoTitle: 'Bot de WhatsApp con IA para tu negocio | Astra Dev',
          seoDescription:
            'Bot de WhatsApp con inteligencia artificial que responde, agenda y vende 24/7 con la información real de tu negocio. Pide tu demo gratis.',
          eyebrow: 'Bot de WhatsApp con IA',
          title: 'Atiende y vende por WhatsApp',
          highlight: 'las 24 horas.',
          body: 'Un asistente con IA que responde preguntas, agenda citas y toma pedidos usando solo la información de tu negocio, y pasa la conversación a tu equipo cuando hace falta.',
          benefits: [
            {
              icon: 'chat',
              title: 'Responde al instante',
              description:
                'Precios, horarios, disponibilidad y preguntas frecuentes, a cualquier hora.',
            },
            {
              icon: 'event_available',
              title: 'Agenda citas',
              description:
                'Reserva, confirma y envía recordatorios para que tus clientes no falten.',
            },
            {
              icon: 'shopping_cart',
              title: 'Toma pedidos',
              description: 'Arma el pedido con el cliente y lo deja listo para despachar.',
            },
            {
              icon: 'verified',
              title: 'Solo tu información',
              description: 'Responde con los datos de tu negocio, sin inventar.',
            },
            {
              icon: 'support_agent',
              title: 'Pasa a una persona',
              description: 'Cuando el caso lo necesita, le entrega la conversación a tu equipo.',
            },
            {
              icon: 'link',
              title: 'Conectado a tu operación',
              description: 'Con tu inventario, tu agenda o tu página web.',
            },
          ],
          idealFor: [
            'Restaurantes',
            'Clínicas y consultorios',
            'Tiendas',
            'Servicios profesionales',
          ],
          faq: [
            {
              question: '¿Reemplaza a mi equipo?',
              answer:
                'No. Responde lo frecuente a cualquier hora y le pasa la conversación a una persona cuando hace falta.',
            },
            {
              question: '¿Funciona con mi número de WhatsApp?',
              answer:
                'Lo revisamos contigo según cómo uses WhatsApp hoy, y en la propuesta te explicamos la mejor opción.',
            },
            {
              question: '¿Puedo probarlo antes?',
              answer:
                'Sí. Te armamos una demo con preguntas reales de tu negocio para que veas cómo respondería.',
            },
          ],
          whatsappMessage:
            'Hola Astra Dev, vi la página del bot de WhatsApp y quiero una demo para mi negocio.',
        },
        ia: {
          seoTitle: 'Inteligencia artificial para negocios: pagos, facturas y más | Astra Dev',
          seoDescription:
            'IA que valida pagos, genera facturas, asiste en tu tienda y responde con los datos de tu negocio. No solo bots. Pide tu demo gratis.',
          eyebrow: 'Inteligencia artificial',
          title: 'IA que hace el trabajo repetitivo',
          highlight: 'por ti.',
          body: 'No solo bots: conectamos inteligencia artificial a tu operación para validar pagos, generar facturas, ayudar en tu tienda y responder con tu propia información.',
          benefits: [
            {
              icon: 'chat',
              title: 'Atención 24/7',
              description: 'Responde, agenda y vende por WhatsApp o en tu web a cualquier hora.',
            },
            {
              icon: 'price_check',
              title: 'Validación de pagos',
              description: 'Lee los comprobantes de transferencia y confirma que el pago llegó.',
            },
            {
              icon: 'receipt_long',
              title: 'Facturación automática',
              description: 'Genera y envía facturas a partir de cada venta o pedido.',
            },
            {
              icon: 'storefront',
              title: 'Asistentes para tiendas',
              description: 'Consulta inventario, recomienda productos y toma pedidos.',
            },
            {
              icon: 'event_available',
              title: 'Agenda y recordatorios',
              description: 'Reserva citas y avisa a tus clientes para que no falten.',
            },
            {
              icon: 'insights',
              title: 'Respuestas con tus datos',
              description:
                'Pregúntale por tus ventas o productos y responde con tu información real.',
            },
          ],
          idealFor: ['Tiendas', 'Distribuidoras', 'Restaurantes', 'Empresas de servicios'],
          faq: [
            {
              question: '¿Tengo que cambiar mis sistemas?',
              answer:
                'No necesariamente. En la mayoría de los casos conectamos la IA a lo que ya usas.',
            },
            {
              question: '¿La IA se puede equivocar?',
              answer:
                'La configuramos para trabajar solo con tu información y para pasar a una persona los casos que no puede resolver.',
            },
            {
              question: '¿Por dónde empiezo?',
              answer:
                'Por una tarea que hoy te quite mucho tiempo, como validar pagos o responder mensajes. Empezamos por ahí y crecemos por etapas.',
            },
          ],
          whatsappMessage:
            'Hola Astra Dev, vi la página de inteligencia artificial y quiero una demo para mi negocio.',
        },
      },
    },
  },
  en: {
    servicePages: {
      details: 'See details',
      benefitsTitle: 'What’s included',
      idealTitle: 'Ideal for',
      projectTitle: 'See it in action',
      faqTitle: 'FAQ',
      ask: 'Ask Astra',
      pages: {
        pos: {
          seoTitle: 'Custom POS system with inventory | Astra Dev',
          seoDescription:
            'POS system for stores, restaurants, and hardware shops: charge fast, invoice, and track cash and inventory in real time. Get a free quote on WhatsApp.',
          eyebrow: 'POS system',
          title: 'Charge fast and control your business',
          highlight: 'without spreadsheets.',
          body: 'A point of sale built around the way you work: till, invoicing, real-time inventory, and daily reports, on desktop or tablet.',
          benefits: [
            {
              icon: 'point_of_sale',
              title: 'Till and invoicing',
              description: 'Charge in seconds and invoice every sale without mistakes.',
            },
            {
              icon: 'inventory_2',
              title: 'Real-time inventory',
              description: 'Every sale updates stock and warns you about low items.',
            },
            {
              icon: 'bar_chart',
              title: 'Daily reports',
              description: 'Know how much you sold, what sold most, and how your till is doing.',
            },
            {
              icon: 'group',
              title: 'Multiple users and tills',
              description:
                'Each employee with their own user and permissions, on one or more tills.',
            },
            {
              icon: 'devices',
              title: 'Desktop and tablet',
              description: 'Works on the devices you already have.',
            },
            {
              icon: 'link',
              title: 'Connected',
              description: 'With your website, your WhatsApp bot, or your invoicing.',
            },
          ],
          idealFor: ['Stores and retail', 'Restaurants', 'Hardware shops', 'Distributors'],
          faq: [
            {
              question: 'Can I bring my current products?',
              answer:
                'In most cases, yes: we can import your products from Excel or your current system.',
            },
            {
              question: 'Can I start with a single till?',
              answer:
                'Yes. Start with what you need today and add tills, users, or features as your business grows.',
            },
            {
              question: 'How much does it cost?',
              answer:
                'It depends on how many tills, users, and features you need. We send a proposal with price and stages before starting, no commitment.',
            },
          ],
          whatsappMessage:
            'Hi Astra Dev, I saw the POS system page and would like a quote for my business.',
        },
        bot: {
          seoTitle: 'AI WhatsApp bot for your business | Astra Dev',
          seoDescription:
            'AI-powered WhatsApp bot that answers, books, and sells 24/7 with your business’s real information. Get your free demo.',
          eyebrow: 'AI WhatsApp bot',
          title: 'Serve and sell on WhatsApp',
          highlight: '24 hours a day.',
          body: 'An AI assistant that answers questions, books appointments, and takes orders using only your business’s information, and hands the conversation to your team when needed.',
          benefits: [
            {
              icon: 'chat',
              title: 'Replies instantly',
              description: 'Prices, hours, availability, and FAQs, at any hour.',
            },
            {
              icon: 'event_available',
              title: 'Books appointments',
              description: 'Books, confirms, and sends reminders so customers show up.',
            },
            {
              icon: 'shopping_cart',
              title: 'Takes orders',
              description: 'Builds the order with the customer and leaves it ready to ship.',
            },
            {
              icon: 'verified',
              title: 'Only your information',
              description: 'Answers with your business’s data, never making things up.',
            },
            {
              icon: 'support_agent',
              title: 'Hands over to a person',
              description: 'When a case needs it, it passes the conversation to your team.',
            },
            {
              icon: 'link',
              title: 'Connected to your operation',
              description: 'With your inventory, calendar, or website.',
            },
          ],
          idealFor: ['Restaurants', 'Clinics and practices', 'Stores', 'Professional services'],
          faq: [
            {
              question: 'Does it replace my team?',
              answer:
                'No. It answers the frequent questions at any hour and hands the conversation to a person when needed.',
            },
            {
              question: 'Does it work with my WhatsApp number?',
              answer:
                'We review it with you based on how you use WhatsApp today, and the proposal explains the best option.',
            },
            {
              question: 'Can I try it first?',
              answer:
                'Yes. We build a demo with real questions from your business so you can see how it would answer.',
            },
          ],
          whatsappMessage:
            'Hi Astra Dev, I saw the WhatsApp bot page and would like a demo for my business.',
        },
        ia: {
          seoTitle: 'AI for business: payments, invoices, and more | Astra Dev',
          seoDescription:
            'AI that validates payments, issues invoices, helps run your store, and answers with your business data. Not just bots. Get your free demo.',
          eyebrow: 'Artificial intelligence',
          title: 'AI that does the repetitive work',
          highlight: 'for you.',
          body: 'Not just bots: we connect AI to your operation to validate payments, issue invoices, help in your store, and answer with your own information.',
          benefits: [
            {
              icon: 'chat',
              title: '24/7 customer service',
              description: 'Answers, books, and sells on WhatsApp or your website at any hour.',
            },
            {
              icon: 'price_check',
              title: 'Payment validation',
              description: 'Reads transfer receipts and confirms the payment arrived.',
            },
            {
              icon: 'receipt_long',
              title: 'Automatic invoicing',
              description: 'Creates and sends invoices from every sale or order.',
            },
            {
              icon: 'storefront',
              title: 'Store assistants',
              description: 'Checks inventory, recommends products, and takes orders.',
            },
            {
              icon: 'event_available',
              title: 'Bookings and reminders',
              description: 'Books appointments and reminds customers so they show up.',
            },
            {
              icon: 'insights',
              title: 'Answers from your data',
              description:
                'Ask about your sales or products and get answers from your real information.',
            },
          ],
          idealFor: ['Stores', 'Distributors', 'Restaurants', 'Service companies'],
          faq: [
            {
              question: 'Do I have to change my systems?',
              answer: 'Not necessarily. In most cases we connect the AI to what you already use.',
            },
            {
              question: 'Can the AI make mistakes?',
              answer:
                'We set it up to work only with your information and to hand cases it can’t solve to a person.',
            },
            {
              question: 'Where do I start?',
              answer:
                'With a task that takes up a lot of your time today, like validating payments or answering messages. We start there and grow in stages.',
            },
          ],
          whatsappMessage:
            'Hi Astra Dev, I saw the artificial intelligence page and would like a demo for my business.',
        },
      },
    },
  },
  pt: {
    servicePages: {
      details: 'Ver detalhes',
      benefitsTitle: 'O que inclui',
      idealTitle: 'Ideal para',
      projectTitle: 'Veja funcionando',
      faqTitle: 'Perguntas frequentes',
      ask: 'Pergunte à Astra',
      pages: {
        pos: {
          seoTitle: 'Sistema PDV com estoque sob medida | Astra Dev',
          seoDescription:
            'Sistema PDV para lojas, restaurantes e materiais de construção: cobre rápido, emita notas e controle caixa e estoque em tempo real. Orçamento grátis pelo WhatsApp.',
          eyebrow: 'Sistema PDV',
          title: 'Cobre rápido e controle seu negócio',
          highlight: 'sem planilhas.',
          body: 'Um ponto de venda feito do jeito que você trabalha: caixa, notas, estoque em tempo real e relatórios do dia, no computador ou no tablet.',
          benefits: [
            {
              icon: 'point_of_sale',
              title: 'Caixa e notas',
              description: 'Cobre em segundos e emita a nota de cada venda sem erros.',
            },
            {
              icon: 'inventory_2',
              title: 'Estoque em tempo real',
              description: 'Cada venda atualiza o estoque e avisa o que está acabando.',
            },
            {
              icon: 'bar_chart',
              title: 'Relatórios do dia',
              description: 'Saiba quanto vendeu, o que mais saiu e como está o caixa.',
            },
            {
              icon: 'group',
              title: 'Vários usuários e caixas',
              description: 'Cada funcionário com seu usuário e permissões, em um ou vários caixas.',
            },
            {
              icon: 'devices',
              title: 'Computador e tablet',
              description: 'Funciona nos equipamentos que você já tem.',
            },
            {
              icon: 'link',
              title: 'Conectado',
              description: 'Com seu site, seu bot de WhatsApp ou sua emissão de notas.',
            },
          ],
          idealFor: [
            'Lojas e comércio',
            'Restaurantes',
            'Materiais de construção',
            'Distribuidoras',
          ],
          faq: [
            {
              question: 'Posso trazer meus produtos atuais?',
              answer:
                'Na maioria dos casos, sim: podemos importar seus produtos do Excel ou do seu sistema atual.',
            },
            {
              question: 'Posso começar com um só caixa?',
              answer:
                'Sim. Você começa com o que precisa hoje e adiciona caixas, usuários ou funções quando o negócio crescer.',
            },
            {
              question: 'Quanto custa?',
              answer:
                'Depende de quantos caixas, usuários e funções você precisa. Enviamos uma proposta com preço e etapas antes de começar, sem compromisso.',
            },
          ],
          whatsappMessage:
            'Olá Astra Dev, vi a página do sistema PDV e quero um orçamento para o meu negócio.',
        },
        bot: {
          seoTitle: 'Bot de WhatsApp com IA para o seu negócio | Astra Dev',
          seoDescription:
            'Bot de WhatsApp com inteligência artificial que responde, agenda e vende 24/7 com as informações reais do seu negócio. Peça sua demo grátis.',
          eyebrow: 'Bot de WhatsApp com IA',
          title: 'Atenda e venda pelo WhatsApp',
          highlight: '24 horas por dia.',
          body: 'Um assistente com IA que responde perguntas, agenda horários e recebe pedidos usando só as informações do seu negócio, e passa a conversa para sua equipe quando precisa.',
          benefits: [
            {
              icon: 'chat',
              title: 'Responde na hora',
              description:
                'Preços, horários, disponibilidade e perguntas frequentes, a qualquer hora.',
            },
            {
              icon: 'event_available',
              title: 'Agenda horários',
              description: 'Marca, confirma e envia lembretes para que seus clientes não faltem.',
            },
            {
              icon: 'shopping_cart',
              title: 'Recebe pedidos',
              description: 'Monta o pedido com o cliente e deixa pronto para enviar.',
            },
            {
              icon: 'verified',
              title: 'Só as suas informações',
              description: 'Responde com os dados do seu negócio, sem inventar.',
            },
            {
              icon: 'support_agent',
              title: 'Passa para uma pessoa',
              description: 'Quando o caso pede, entrega a conversa para sua equipe.',
            },
            {
              icon: 'link',
              title: 'Conectado à sua operação',
              description: 'Com seu estoque, sua agenda ou seu site.',
            },
          ],
          idealFor: ['Restaurantes', 'Clínicas e consultórios', 'Lojas', 'Serviços profissionais'],
          faq: [
            {
              question: 'Ele substitui minha equipe?',
              answer:
                'Não. Ele responde o que é frequente a qualquer hora e passa a conversa para uma pessoa quando precisa.',
            },
            {
              question: 'Funciona com meu número de WhatsApp?',
              answer:
                'Avaliamos com você conforme o uso que você faz do WhatsApp hoje, e na proposta explicamos a melhor opção.',
            },
            {
              question: 'Posso testar antes?',
              answer:
                'Sim. Montamos uma demo com perguntas reais do seu negócio para você ver como ele responderia.',
            },
          ],
          whatsappMessage:
            'Olá Astra Dev, vi a página do bot de WhatsApp e quero uma demo para o meu negócio.',
        },
        ia: {
          seoTitle: 'Inteligência artificial para negócios: pagamentos, notas e mais | Astra Dev',
          seoDescription:
            'IA que valida pagamentos, emite notas fiscais, ajuda na sua loja e responde com os dados do seu negócio. Não só bots. Peça sua demo grátis.',
          eyebrow: 'Inteligência artificial',
          title: 'IA que faz o trabalho repetitivo',
          highlight: 'por você.',
          body: 'Não só bots: conectamos inteligência artificial à sua operação para validar pagamentos, emitir notas, ajudar na sua loja e responder com as suas próprias informações.',
          benefits: [
            {
              icon: 'chat',
              title: 'Atendimento 24/7',
              description: 'Responde, agenda e vende pelo WhatsApp ou no seu site a qualquer hora.',
            },
            {
              icon: 'price_check',
              title: 'Validação de pagamentos',
              description: 'Lê os comprovantes de transferência e confirma que o pagamento caiu.',
            },
            {
              icon: 'receipt_long',
              title: 'Notas fiscais automáticas',
              description: 'Gera e envia notas a partir de cada venda ou pedido.',
            },
            {
              icon: 'storefront',
              title: 'Assistentes para lojas',
              description: 'Consulta o estoque, recomenda produtos e recebe pedidos.',
            },
            {
              icon: 'event_available',
              title: 'Agenda e lembretes',
              description: 'Marca horários e avisa seus clientes para que não faltem.',
            },
            {
              icon: 'insights',
              title: 'Respostas com seus dados',
              description:
                'Pergunte sobre suas vendas ou produtos e receba respostas com suas informações reais.',
            },
          ],
          idealFor: ['Lojas', 'Distribuidoras', 'Restaurantes', 'Empresas de serviços'],
          faq: [
            {
              question: 'Preciso trocar meus sistemas?',
              answer:
                'Não necessariamente. Na maioria dos casos conectamos a IA ao que você já usa.',
            },
            {
              question: 'A IA pode errar?',
              answer:
                'Configuramos para trabalhar só com as suas informações e passar para uma pessoa os casos que não consegue resolver.',
            },
            {
              question: 'Por onde começo?',
              answer:
                'Por uma tarefa que hoje toma muito do seu tempo, como validar pagamentos ou responder mensagens. Começamos por ela e crescemos por etapas.',
            },
          ],
          whatsappMessage:
            'Olá Astra Dev, vi a página de inteligência artificial e quero uma demo para o meu negócio.',
        },
      },
    },
  },
};
