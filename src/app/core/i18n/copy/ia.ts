import { whatsappUrl } from '../../../shared/utils/whatsapp';
import { AppCopy, Lang } from '../i18n.models';

/** Home artificial intelligence section. */
export const IA_COPY: Record<Lang, Pick<AppCopy, 'ia'>> = {
  es: {
    ia: {
      eyebrow: 'Inteligencia artificial',
      title: 'IA que trabaja por tu negocio, no solo un bot',
      intro:
        'Atiende clientes, valida pagos, genera facturas y ayuda en tu tienda. Conectamos la IA a tu operación real para que haga el trabajo repetitivo por ti.',
      discoveryBody:
        'Te armamos una demo con un caso real de tu negocio. Escríbenos por WhatsApp y lo vemos juntos.',
      discoveryCta: 'Pedir una demo',
      discoveryHref: whatsappUrl(
        'Hola Astra Dev, quiero una demo de inteligencia artificial para mi negocio.',
      ),
      items: [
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
          description: 'Pregúntale por tus ventas o productos y responde con tu información real.',
        },
      ],
      tryNow: 'Pruébalo ahora con Astra',
      demoBusiness: 'Tu negocio',
      demos: [
        {
          label: 'Pagos',
          icon: 'payments',
          messages: [
            { from: 'client', text: 'Ya hice la transferencia, te envío el comprobante 📎' },
            {
              from: 'business',
              text: 'Recibido. Validé el pago de $85.000 ✅ Tu pedido #1042 queda confirmado.',
            },
            { from: 'client', text: '¡Perfecto! ¿Cuándo llega?' },
            {
              from: 'business',
              text: 'Sale hoy y llega mañana antes del mediodía. Te aviso por aquí cuando esté en camino.',
            },
          ],
        },
        {
          label: 'Facturas',
          icon: 'receipt_long',
          messages: [
            { from: 'client', text: '¿Me puedes enviar la factura de mi compra?' },
            {
              from: 'business',
              text: '¡Claro! Ya generé tu factura electrónica #FE-2318 por $240.000.',
            },
            { from: 'client', text: '¿Sale a nombre de mi empresa?' },
            {
              from: 'business',
              text: 'Sí, a nombre de Ferretería El Tornillo con su NIT. Te la envío en PDF 📄',
            },
          ],
        },
        {
          label: 'Tienda',
          icon: 'storefront',
          messages: [
            { from: 'client', text: '¿Tienen el taladro inalámbrico disponible?' },
            { from: 'business', text: 'Sí, nos quedan 4 unidades. ¿Quieres que te aparte uno?' },
            { from: 'client', text: 'Sí, paso en la tarde.' },
            { from: 'business', text: 'Apartado a tu nombre hasta las 6:00 p. m. 🙌' },
          ],
        },
        {
          label: 'Restaurante',
          icon: 'restaurant',
          messages: [
            { from: 'client', text: '¡Hola! ¿Tienen domicilio a esta hora?' },
            {
              from: 'business',
              text: '¡Hola! Sí, entregamos hasta las 10:00 p. m. ¿Te envío el menú?',
            },
            { from: 'client', text: 'Sí, y quiero una hamburguesa doble.' },
            {
              from: 'business',
              text: '¡Listo! Hamburguesa doble anotada 🍔 ¿A qué dirección la enviamos?',
            },
          ],
        },
      ],
    },
  },
  en: {
    ia: {
      eyebrow: 'Artificial intelligence',
      title: 'AI that works for your business, not just a bot',
      intro:
        'It serves customers, validates payments, issues invoices, and helps run your store. We connect AI to your real operation so it handles the repetitive work for you.',
      discoveryBody:
        'We can build a demo with a real case from your business. Write us on WhatsApp and we’ll look at it together.',
      discoveryCta: 'Request a demo',
      discoveryHref: whatsappUrl(
        'Hi Astra Dev, I would like an artificial intelligence demo for my business.',
      ),
      items: [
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
      tryNow: 'Try it now with Astra',
      demoBusiness: 'Your business',
      demos: [
        {
          label: 'Payments',
          icon: 'payments',
          messages: [
            { from: 'client', text: 'I just made the transfer, sending you the receipt 📎' },
            {
              from: 'business',
              text: 'Got it. I validated your $25 payment ✅ Order #1042 is confirmed.',
            },
            { from: 'client', text: 'Great! When will it arrive?' },
            {
              from: 'business',
              text: 'It ships today and arrives tomorrow before noon. I’ll message you here when it’s on its way.',
            },
          ],
        },
        {
          label: 'Invoices',
          icon: 'receipt_long',
          messages: [
            { from: 'client', text: 'Can you send me the invoice for my purchase?' },
            { from: 'business', text: 'Sure! I just issued your e-invoice #FE-2318 for $70.' },
            { from: 'client', text: 'Is it under my company’s name?' },
            {
              from: 'business',
              text: 'Yes, under Corner Hardware with its tax ID. Sending it as a PDF 📄',
            },
          ],
        },
        {
          label: 'Store',
          icon: 'storefront',
          messages: [
            { from: 'client', text: 'Do you have the cordless drill in stock?' },
            { from: 'business', text: 'Yes, we have 4 left. Want me to hold one for you?' },
            { from: 'client', text: 'Yes, I’ll stop by this afternoon.' },
            { from: 'business', text: 'Held under your name until 6:00 p.m. 🙌' },
          ],
        },
        {
          label: 'Restaurant',
          icon: 'restaurant',
          messages: [
            { from: 'client', text: 'Hi! Do you deliver at this hour?' },
            {
              from: 'business',
              text: 'Hi! Yes, we deliver until 10:00 p.m. Want me to send you the menu?',
            },
            { from: 'client', text: 'Yes, and I’d like a double burger.' },
            {
              from: 'business',
              text: 'Done! Double burger noted 🍔 What address should we send it to?',
            },
          ],
        },
      ],
    },
  },
  pt: {
    ia: {
      eyebrow: 'Inteligência artificial',
      title: 'IA que trabalha pelo seu negócio, não só um bot',
      intro:
        'Atende clientes, valida pagamentos, emite notas fiscais e ajuda na sua loja. Conectamos a IA à sua operação real para que ela faça o trabalho repetitivo por você.',
      discoveryBody:
        'Montamos uma demo com um caso real do seu negócio. Fale com a gente pelo WhatsApp e vemos juntos.',
      discoveryCta: 'Pedir uma demo',
      discoveryHref: whatsappUrl(
        'Olá Astra Dev, quero uma demo de inteligência artificial para o meu negócio.',
      ),
      items: [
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
      tryNow: 'Teste agora com a Astra',
      demoBusiness: 'Seu negócio',
      demos: [
        {
          label: 'Pagamentos',
          icon: 'payments',
          messages: [
            { from: 'client', text: 'Já fiz o Pix, te mando o comprovante 📎' },
            {
              from: 'business',
              text: 'Recebido. Validei o pagamento de R$ 120,00 ✅ Seu pedido #1042 está confirmado.',
            },
            { from: 'client', text: 'Perfeito! Quando chega?' },
            {
              from: 'business',
              text: 'Sai hoje e chega amanhã antes do meio-dia. Te aviso por aqui quando sair para entrega.',
            },
          ],
        },
        {
          label: 'Notas fiscais',
          icon: 'receipt_long',
          messages: [
            { from: 'client', text: 'Pode me enviar a nota fiscal da minha compra?' },
            {
              from: 'business',
              text: 'Claro! Já emiti sua nota fiscal eletrônica nº 2318 de R$ 350,00.',
            },
            { from: 'client', text: 'Sai no nome da minha empresa?' },
            {
              from: 'business',
              text: 'Sim, no nome da Loja Bom Preço com o CNPJ. Te envio em PDF 📄',
            },
          ],
        },
        {
          label: 'Loja',
          icon: 'storefront',
          messages: [
            { from: 'client', text: 'Vocês têm a furadeira sem fio disponível?' },
            { from: 'business', text: 'Temos sim, restam 4 unidades. Quer que eu separe uma?' },
            { from: 'client', text: 'Quero, passo aí à tarde.' },
            { from: 'business', text: 'Separada no seu nome até as 18h 🙌' },
          ],
        },
        {
          label: 'Restaurante',
          icon: 'restaurant',
          messages: [
            { from: 'client', text: 'Oi! Vocês fazem entrega a essa hora?' },
            {
              from: 'business',
              text: 'Oi! Fazemos sim, até as 22h. Quer que eu envie o cardápio?',
            },
            { from: 'client', text: 'Quero, e um hambúrguer duplo.' },
            {
              from: 'business',
              text: 'Pronto! Hambúrguer duplo anotado 🍔 Para qual endereço enviamos?',
            },
          ],
        },
      ],
    },
  },
};
