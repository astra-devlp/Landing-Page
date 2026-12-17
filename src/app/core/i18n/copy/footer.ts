import { AppCopy, Lang } from '../i18n.models';

/** Footer and legal links. */
export const FOOTER_COPY: Record<Lang, Pick<AppCopy, 'footer' | 'legal'>> = {
  es: {
    footer: {
      blurb:
        'Diseñamos, lanzamos y mantenemos software para negocios: POS, bots de WhatsApp con IA, web y sistemas a la medida.',
      solutions: 'Servicios',
      company: 'Empresa',
      contact: 'Contacto',
      rights: 'Todos los derechos reservados.',
      proposal: 'Cotizar por WhatsApp',
    },
    legal: {
      policyLink: 'Política de datos',
      requestsLink: 'Solicitudes de datos',
      termsLink: 'Términos y condiciones',
      cookiesLink: 'Política de cookies',
      cookieSettings: 'Configurar cookies',
      cookieTitle: 'Usamos cookies',
      cookieBody:
        'Usamos almacenamiento necesario para que el sitio funcione y recordar tu idioma y tema. Con tu permiso, también usamos cookies de analítica para saber cómo se usa el sitio y mejorarlo.',
      cookieMore: 'Ver política de cookies',
      cookieAccept: 'Aceptar todas',
      cookieReject: 'Solo las necesarias',
      policyEyebrow: 'Legal',
      requestsEyebrow: 'Tus datos',
      spanishOnly: '',
      consentBefore: 'Autorizo a Astra Dev a usar mis datos para responder mi solicitud, según la ',
      consentLink: 'Política de Tratamiento de Datos',
      consentAfter: '.',
    },
  },
  en: {
    footer: {
      blurb:
        'We design, launch and maintain software for businesses: POS, AI WhatsApp bots, web and custom systems.',
      solutions: 'Services',
      company: 'Company',
      contact: 'Contact',
      rights: 'All rights reserved.',
      proposal: 'Get a quote on WhatsApp',
    },
    legal: {
      policyLink: 'Privacy policy',
      requestsLink: 'Data requests',
      termsLink: 'Terms and conditions',
      cookiesLink: 'Cookie policy',
      cookieSettings: 'Cookie settings',
      cookieTitle: 'We use cookies',
      cookieBody:
        'We use necessary storage so the site works and remembers your language and theme. With your permission, we also use analytics cookies to understand how the site is used and improve it.',
      cookieMore: 'Read the cookie policy',
      cookieAccept: 'Accept all',
      cookieReject: 'Necessary only',
      policyEyebrow: 'Legal',
      requestsEyebrow: 'Your data',
      spanishOnly:
        'This page is published in Spanish, the governing language under Colombian data protection law. You can send your request in English.',
      consentBefore: 'I authorize Astra Dev to use my data to answer my request, under the ',
      consentLink: 'Data Processing Policy',
      consentAfter: ' (in Spanish).',
    },
  },
  pt: {
    footer: {
      blurb:
        'Projetamos, lançamos e mantemos software para negócios: PDV, bots de WhatsApp com IA, web e sistemas sob medida.',
      solutions: 'Serviços',
      company: 'Empresa',
      contact: 'Contato',
      rights: 'Todos os direitos reservados.',
      proposal: 'Orçamento pelo WhatsApp',
    },
    legal: {
      policyLink: 'Política de dados',
      requestsLink: 'Solicitações de dados',
      termsLink: 'Termos e condições',
      cookiesLink: 'Política de cookies',
      cookieSettings: 'Configurar cookies',
      cookieTitle: 'Usamos cookies',
      cookieBody:
        'Usamos armazenamento necessário para o site funcionar e lembrar seu idioma e tema. Com sua permissão, também usamos cookies de análise para entender como o site é usado e melhorá-lo.',
      cookieMore: 'Ver política de cookies',
      cookieAccept: 'Aceitar todos',
      cookieReject: 'Somente necessários',
      policyEyebrow: 'Legal',
      requestsEyebrow: 'Seus dados',
      spanishOnly:
        'Esta página está publicada em espanhol, idioma que rege a lei colombiana de proteção de dados. Você pode enviar sua solicitação em português.',
      consentBefore:
        'Autorizo a Astra Dev a usar meus dados para responder minha solicitação, conforme a ',
      consentLink: 'Política de Tratamento de Dados',
      consentAfter: ' (em espanhol).',
    },
  },
};
