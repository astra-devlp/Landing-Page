import { whatsappUrl } from '../../../shared/utils/whatsapp';
import { AppCopy, Lang } from '../i18n.models';

/** Closing call to action, contact form, announcement bar and mobile bar. */
export const CONTACT_COPY: Record<
  Lang,
  Pick<AppCopy, 'finalCta' | 'contact' | 'announcement' | 'mobileBar'>
> = {
  es: {
    finalCta: {
      title: '¿Listo para que tu negocio',
      highlight: 'trabaje por ti?',
      body: 'Cuéntanos tu idea hoy y recibe una propuesta con alcance, etapas y precio, sin compromiso.',
      secondary: 'Hablar con Astra (IA)',
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Cuéntanos qué necesitas.',
      body: 'Llena estos datos y se abre WhatsApp con tu mensaje listo para enviar. También puedes escribirnos directamente.',
      formTitle: 'Pide tu cotización',
      formIntro: 'Toma menos de un minuto.',
      name: 'Tu nombre',
      namePlaceholder: 'Ej: Laura Gómez',
      company: 'Empresa o negocio',
      companyPlaceholder: 'Ej: Ferretería El Tornillo',
      optional: 'opcional',
      solution: '¿Qué necesitas?',
      description: 'Cuéntanos un poco más',
      descriptionPlaceholder:
        'Ej: tengo una tienda y quiero controlar el inventario y vender por WhatsApp.',
      submit: 'Continuar en WhatsApp',
      reassurance: 'Sin compromiso · Te respondemos por WhatsApp',
      success: 'Abrimos WhatsApp con tu mensaje. Solo falta que lo envíes.',
      message: {
        greeting: 'Hola Astra Dev, soy {name}',
        company: ' de {company}',
        interest: 'Me interesa: {solution}.',
      },
      channels: [
        {
          icon: 'chat',
          label: 'WhatsApp',
          value: '313 560 0641',
          href: whatsappUrl('Hola Astra Dev, quiero cotizar un proyecto.'),
        },
        {
          icon: 'alternate_email',
          label: 'Correo',
          value: 'astra.dev.tech@gmail.com',
          href: 'mailto:astra.dev.tech@gmail.com',
        },
      ],
      solutions: [
        { value: 'pos', label: 'Sistema POS' },
        { value: 'erp', label: 'ERP' },
        { value: 'crm', label: 'CRM' },
        { value: 'bot', label: 'Bot de WhatsApp' },
        { value: 'ai', label: 'Integración de IA' },
        { value: 'saas', label: 'Plataforma SaaS' },
        { value: 'web', label: 'Página web o landing page' },
        { value: 'custom', label: 'Sistema a la medida' },
        { value: 'unsure', label: 'Aún no sé, quiero asesoría' },
      ],
    },
    announcement: {
      badge: 'Nuevo',
      text: 'IA que valida pagos y genera facturas automáticamente.',
      cta: 'Pide tu demo gratis',
      href: whatsappUrl(
        'Hola Astra Dev, vi el anuncio y quiero una demo de la IA que valida pagos y genera facturas.',
      ),
      close: 'Cerrar anuncio',
    },
    mobileBar: {
      quote: 'Cotiza gratis',
      ask: 'Pregúntale a Astra',
    },
  },
  en: {
    finalCta: {
      title: 'Ready for your business to',
      highlight: 'work for you?',
      body: 'Tell us your idea today and get a proposal with scope, stages, and price, no commitment.',
      secondary: 'Talk to Astra (AI)',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Tell us what you need.',
      body: 'Fill in these details and WhatsApp opens with your message ready to send. You can also write to us directly.',
      formTitle: 'Request your quote',
      formIntro: 'It takes less than a minute.',
      name: 'Your name',
      namePlaceholder: 'E.g. Laura Gómez',
      company: 'Company or business',
      companyPlaceholder: 'E.g. Corner Hardware',
      optional: 'optional',
      solution: 'What do you need?',
      description: 'Tell us a bit more',
      descriptionPlaceholder:
        'E.g. I run a store and want to track inventory and sell on WhatsApp.',
      submit: 'Continue on WhatsApp',
      reassurance: 'No commitment · We reply on WhatsApp',
      success: 'We opened WhatsApp with your message. Just hit send.',
      message: {
        greeting: 'Hi Astra Dev, I’m {name}',
        company: ' from {company}',
        interest: 'I’m interested in: {solution}.',
      },
      channels: [
        {
          icon: 'chat',
          label: 'WhatsApp',
          value: '313 560 0641',
          href: whatsappUrl('Hi Astra Dev, I would like a quote for a project.'),
        },
        {
          icon: 'alternate_email',
          label: 'Email',
          value: 'astra.dev.tech@gmail.com',
          href: 'mailto:astra.dev.tech@gmail.com',
        },
      ],
      solutions: [
        { value: 'pos', label: 'POS system' },
        { value: 'erp', label: 'ERP' },
        { value: 'crm', label: 'CRM' },
        { value: 'bot', label: 'WhatsApp bot' },
        { value: 'ai', label: 'AI integration' },
        { value: 'saas', label: 'SaaS platform' },
        { value: 'web', label: 'Website or landing page' },
        { value: 'custom', label: 'Custom system' },
        { value: 'unsure', label: 'Not sure yet, I’d like advice' },
      ],
    },
    announcement: {
      badge: 'New',
      text: 'AI that validates payments and issues invoices automatically.',
      cta: 'Get your free demo',
      href: whatsappUrl(
        'Hi Astra Dev, I saw the announcement and would like a demo of the AI that validates payments and issues invoices.',
      ),
      close: 'Close announcement',
    },
    mobileBar: {
      quote: 'Free quote',
      ask: 'Ask Astra',
    },
  },
  pt: {
    finalCta: {
      title: 'Pronto para o seu negócio',
      highlight: 'trabalhar por você?',
      body: 'Conte sua ideia hoje e receba uma proposta com escopo, etapas e preço, sem compromisso.',
      secondary: 'Falar com a Astra (IA)',
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Conte o que você precisa.',
      body: 'Preencha estes dados e o WhatsApp abre com a sua mensagem pronta para enviar. Você também pode falar direto com a gente.',
      formTitle: 'Peça seu orçamento',
      formIntro: 'Leva menos de um minuto.',
      name: 'Seu nome',
      namePlaceholder: 'Ex.: Ana Souza',
      company: 'Empresa ou negócio',
      companyPlaceholder: 'Ex.: Loja Bom Preço',
      optional: 'opcional',
      solution: 'O que você precisa?',
      description: 'Conte um pouco mais',
      descriptionPlaceholder:
        'Ex.: tenho uma loja e quero controlar o estoque e vender pelo WhatsApp.',
      submit: 'Continuar no WhatsApp',
      reassurance: 'Sem compromisso · Respondemos pelo WhatsApp',
      success: 'Abrimos o WhatsApp com a sua mensagem. Só falta enviar.',
      message: {
        greeting: 'Olá Astra Dev, sou {name}',
        company: ' da {company}',
        interest: 'Tenho interesse em: {solution}.',
      },
      channels: [
        {
          icon: 'chat',
          label: 'WhatsApp',
          value: '313 560 0641',
          href: whatsappUrl('Olá Astra Dev, quero um orçamento para um projeto.'),
        },
        {
          icon: 'alternate_email',
          label: 'E-mail',
          value: 'astra.dev.tech@gmail.com',
          href: 'mailto:astra.dev.tech@gmail.com',
        },
      ],
      solutions: [
        { value: 'pos', label: 'Sistema PDV' },
        { value: 'erp', label: 'ERP' },
        { value: 'crm', label: 'CRM' },
        { value: 'bot', label: 'Bot de WhatsApp' },
        { value: 'ai', label: 'Integração de IA' },
        { value: 'saas', label: 'Plataforma SaaS' },
        { value: 'web', label: 'Site ou landing page' },
        { value: 'custom', label: 'Sistema sob medida' },
        { value: 'unsure', label: 'Ainda não sei, quero consultoria' },
      ],
    },
    announcement: {
      badge: 'Novo',
      text: 'IA que valida pagamentos e emite notas fiscais automaticamente.',
      cta: 'Peça sua demo grátis',
      href: whatsappUrl(
        'Olá Astra Dev, vi o anúncio e quero uma demo da IA que valida pagamentos e emite notas fiscais.',
      ),
      close: 'Fechar anúncio',
    },
    mobileBar: {
      quote: 'Orçamento grátis',
      ask: 'Pergunte à Astra',
    },
  },
};
