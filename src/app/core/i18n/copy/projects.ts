import { whatsappUrl } from '../../../shared/utils/whatsapp';
import { AppCopy, Lang } from '../i18n.models';

/** Home client projects. */
export const PROJECTS_COPY: Record<Lang, Pick<AppCopy, 'projects'>> = {
  es: {
    projects: {
      eyebrow: 'Clientes',
      includes: 'Incluye',
      spec: 'Cotizar algo similar',
      live: 'Ver sitio en vivo',
      clientBadge: 'Cliente real',
      productBadge: 'Producto propio',
      offerBadge: 'Solución',
      delivered: 'Lo que entregamos',
      nextTitle: 'Tu negocio puede ser el siguiente',
      nextBody: 'Cuéntanos qué necesitas y te respondemos con una propuesta clara.',
      nextCta: 'Solicitar cotización',
      items: {
        'dr-cristian': {
          kind: 'client',
          code: 'SALUD // 01',
          sector: 'Odontología · Armenia, Quindío',
          title: 'Sitio web del Dr. Cristian Valencia',
          description:
            'Sitio web para el consultorio odontológico del Dr. Cristian Valencia. Presenta sus especialidades, muestra lo que dicen sus pacientes y facilita pedir una cita por WhatsApp.',
          features: [
            'Una página por especialidad',
            'Testimonios de pacientes',
            'Citas por WhatsApp y redes',
            'SEO para aparecer en Google',
            'Español e inglés',
            'Diseño para celular',
          ],
          image: '/projects/dr-cristian-valencia-sitio.jpg',
          imageAlt: 'Sitio web del Dr. Cristian Valencia en un portátil y un celular',
          imageFit: 'contain',
          cover: '/projects/dr-cristian-valencia-home.jpg',
          liveUrl: 'https://drcristianvalencia.com/',
          href: whatsappUrl(
            'Hola Astra Dev, vi el sitio del Dr. Cristian Valencia y quiero una página web para mi negocio.',
          ),
        },
        'table-assistant': {
          kind: 'product',
          code: 'RESTAURANTES // 02',
          sector: 'Restaurantes · Producto SaaS',
          title: 'Table Assistant',
          description:
            'Nuestro asistente con IA para restaurantes. Desde la mesa, el cliente explora el menú, pide recomendaciones y hace su pedido sin esperar al mesero. Responde solo con el menú real del restaurante, sin inventar platos ni precios.',
          features: [
            'Mesero virtual con IA',
            'Responde solo con tu menú real',
            'Menú digital por categorías',
            'Pedidos desde la mesa',
            'Recomendaciones según los gustos',
            'Varios restaurantes y mesas',
          ],
          image: '/projects/table-assistant.jpg',
          imageAlt:
            'Table Assistant en un portátil y un celular mostrando el menú y el asistente de mesa',
          href: whatsappUrl('Hola Astra Dev, me interesa Table Assistant para mi restaurante.'),
        },
        chatbot: {
          kind: 'offer',
          code: 'IA // 03',
          sector: 'Atención al cliente',
          title: 'Chatbot con IA para WhatsApp y tu web',
          description:
            'Un asistente que atiende a tus clientes a cualquier hora con la información real de tu negocio. Usa la misma tecnología de Table Assistant.',
          features: [
            'Responde preguntas frecuentes 24/7',
            'Usa solo la información de tu negocio',
            'Agenda citas y toma pedidos',
            'Funciona en WhatsApp o en tu web',
            'Pasa a una persona cuando hace falta',
            'Se conecta a tu inventario o agenda',
          ],
          image: '/projects/chatbot-whatsapp.jpg',
          imageAlt:
            'Celular con un chat de WhatsApp de Astra Dev respondiendo sobre un punto de venta',
          imageAnchor: 'center',
          href: whatsappUrl('Hola Astra Dev, quiero un chatbot con IA para mi negocio.'),
        },
        pos: {
          kind: 'offer',
          code: 'COMERCIO // 04',
          sector: 'Ventas e inventario',
          title: 'Sistema POS con inventario',
          description:
            'Un sistema para vender en tienda, controlar tus productos y ver el día a día sin hojas de cálculo.',
          features: [
            'Caja y facturación',
            'Inventario en tiempo real',
            'Reportes del día',
            'Alertas de productos por agotarse',
            'Varios usuarios y cajas',
            'Funciona en computador y tablet',
          ],
          image: '/projects/sistema-pos.jpg',
          imageAlt:
            'Cajera usando el punto de venta de Astra Dev, con inventario, total y botón de cobro',
          imageAnchor: 'right',
          href: whatsappUrl('Hola Astra Dev, quiero cotizar un sistema POS con inventario.'),
        },
      },
    },
  },
  en: {
    projects: {
      eyebrow: 'Clients',
      includes: 'Includes',
      spec: 'Quote something similar',
      live: 'See the live site',
      clientBadge: 'Real client',
      productBadge: 'Our product',
      offerBadge: 'Solution',
      delivered: 'What we delivered',
      nextTitle: 'Your business could be next',
      nextBody: 'Tell us what you need and we will reply with a clear proposal.',
      nextCta: 'Request a quote',
      items: {
        'dr-cristian': {
          kind: 'client',
          code: 'HEALTH // 01',
          sector: 'Dentistry · Armenia, Colombia',
          title: 'Website for Dr. Cristian Valencia',
          description:
            'A website for Dr. Cristian Valencia’s dental practice. It presents his specialties, shows what his patients say, and makes it easy to book an appointment on WhatsApp.',
          features: [
            'A page for each specialty',
            'Patient testimonials',
            'Booking via WhatsApp and social media',
            'SEO to show up on Google',
            'Spanish and English',
            'Built for mobile',
          ],
          image: '/projects/dr-cristian-valencia-sitio.jpg',
          imageAlt: 'Dr. Cristian Valencia’s website on a laptop and a phone',
          imageFit: 'contain',
          cover: '/projects/dr-cristian-valencia-home.jpg',
          liveUrl: 'https://drcristianvalencia.com/',
          href: whatsappUrl(
            'Hi Astra Dev, I saw Dr. Cristian Valencia’s website and I would like a website for my business.',
          ),
        },
        'table-assistant': {
          kind: 'product',
          code: 'RESTAURANTS // 02',
          sector: 'Restaurants · SaaS product',
          title: 'Table Assistant',
          description:
            'Our AI assistant for restaurants. From the table, guests browse the menu, ask for recommendations, and place their order without waiting for a server. It answers only with the restaurant’s real menu, never inventing dishes or prices.',
          features: [
            'AI virtual waiter',
            'Answers only with your real menu',
            'Digital menu by category',
            'Orders from the table',
            'Recommendations based on taste',
            'Multiple restaurants and tables',
          ],
          image: '/projects/table-assistant.jpg',
          imageAlt:
            'Table Assistant on a laptop and a phone showing the menu and the table assistant',
          href: whatsappUrl('Hi Astra Dev, I am interested in Table Assistant for my restaurant.'),
        },
        chatbot: {
          kind: 'offer',
          code: 'AI // 03',
          sector: 'Customer support',
          title: 'AI chatbot for WhatsApp and your website',
          description:
            'An assistant that serves your customers at any hour with your business’s real information. Built on the same technology as Table Assistant.',
          features: [
            'Answers frequent questions 24/7',
            'Uses only your business’s information',
            'Books appointments and takes orders',
            'Works on WhatsApp or your website',
            'Hands over to a person when needed',
            'Connects to your inventory or calendar',
          ],
          image: '/projects/chatbot-whatsapp.jpg',
          imageAlt: 'Phone showing an Astra Dev WhatsApp chat answering about a point of sale',
          imageAnchor: 'center',
          href: whatsappUrl('Hi Astra Dev, I would like an AI chatbot for my business.'),
        },
        pos: {
          kind: 'offer',
          code: 'RETAIL // 04',
          sector: 'Sales and inventory',
          title: 'POS system with inventory',
          description:
            'A system to sell in-store, track your products, and see the day-to-day without spreadsheets.',
          features: [
            'Till and invoicing',
            'Real-time inventory',
            'Daily reports',
            'Low-stock alerts',
            'Multiple users and tills',
            'Works on desktop and tablet',
          ],
          image: '/projects/sistema-pos.jpg',
          imageAlt:
            'Cashier using the Astra Dev point of sale, with inventory, total, and checkout',
          imageAnchor: 'right',
          href: whatsappUrl('Hi Astra Dev, I would like a quote for a POS system with inventory.'),
        },
      },
    },
  },
  pt: {
    projects: {
      eyebrow: 'Clientes',
      includes: 'Inclui',
      spec: 'Orçar algo parecido',
      live: 'Ver site no ar',
      clientBadge: 'Cliente real',
      productBadge: 'Produto próprio',
      offerBadge: 'Solução',
      delivered: 'O que entregamos',
      nextTitle: 'Seu negócio pode ser o próximo',
      nextBody: 'Conte o que você precisa e respondemos com uma proposta clara.',
      nextCta: 'Solicitar orçamento',
      items: {
        'dr-cristian': {
          kind: 'client',
          code: 'SAÚDE // 01',
          sector: 'Odontologia · Armenia, Colômbia',
          title: 'Site do Dr. Cristian Valencia',
          description:
            'Site para o consultório odontológico do Dr. Cristian Valencia. Apresenta suas especialidades, mostra o que dizem seus pacientes e facilita marcar uma consulta pelo WhatsApp.',
          features: [
            'Uma página por especialidade',
            'Depoimentos de pacientes',
            'Consultas pelo WhatsApp e redes',
            'SEO para aparecer no Google',
            'Espanhol e inglês',
            'Pensado para celular',
          ],
          image: '/projects/dr-cristian-valencia-sitio.jpg',
          imageAlt: 'Site do Dr. Cristian Valencia em um notebook e um celular',
          imageFit: 'contain',
          cover: '/projects/dr-cristian-valencia-home.jpg',
          liveUrl: 'https://drcristianvalencia.com/',
          href: whatsappUrl(
            'Olá Astra Dev, vi o site do Dr. Cristian Valencia e quero um site para o meu negócio.',
          ),
        },
        'table-assistant': {
          kind: 'product',
          code: 'RESTAURANTES // 02',
          sector: 'Restaurantes · Produto SaaS',
          title: 'Table Assistant',
          description:
            'Nosso assistente com IA para restaurantes. Da mesa, o cliente explora o cardápio, pede recomendações e faz o pedido sem esperar o garçom. Responde só com o cardápio real do restaurante, sem inventar pratos nem preços.',
          features: [
            'Garçom virtual com IA',
            'Responde só com seu cardápio real',
            'Cardápio digital por categorias',
            'Pedidos direto da mesa',
            'Recomendações conforme o gosto',
            'Vários restaurantes e mesas',
          ],
          image: '/projects/table-assistant.jpg',
          imageAlt:
            'Table Assistant em um notebook e um celular mostrando o cardápio e o assistente de mesa',
          href: whatsappUrl(
            'Olá Astra Dev, tenho interesse no Table Assistant para o meu restaurante.',
          ),
        },
        chatbot: {
          kind: 'offer',
          code: 'IA // 03',
          sector: 'Atendimento ao cliente',
          title: 'Chatbot com IA para WhatsApp e seu site',
          description:
            'Um assistente que atende seus clientes a qualquer hora com as informações reais do seu negócio. Usa a mesma tecnologia do Table Assistant.',
          features: [
            'Responde perguntas frequentes 24/7',
            'Usa só as informações do seu negócio',
            'Agenda horários e recebe pedidos',
            'Funciona no WhatsApp ou no seu site',
            'Passa para uma pessoa quando precisa',
            'Conecta ao seu estoque ou agenda',
          ],
          image: '/projects/chatbot-whatsapp.jpg',
          imageAlt:
            'Celular com um chat de WhatsApp da Astra Dev respondendo sobre um ponto de venda',
          imageAnchor: 'center',
          href: whatsappUrl('Olá Astra Dev, quero um chatbot com IA para o meu negócio.'),
        },
        pos: {
          kind: 'offer',
          code: 'COMÉRCIO // 04',
          sector: 'Vendas e estoque',
          title: 'Sistema PDV com estoque',
          description:
            'Um sistema para vender na loja, controlar seus produtos e acompanhar o dia a dia sem planilhas.',
          features: [
            'Caixa e emissão de notas',
            'Estoque em tempo real',
            'Relatórios do dia',
            'Alertas de produtos acabando',
            'Vários usuários e caixas',
            'Funciona no computador e no tablet',
          ],
          image: '/projects/sistema-pos.jpg',
          imageAlt:
            'Operadora de caixa usando o ponto de venda da Astra Dev, com estoque, total e botão de cobrar',
          imageAnchor: 'right',
          href: whatsappUrl('Olá Astra Dev, quero um orçamento de sistema PDV com estoque.'),
        },
      },
    },
  },
};
