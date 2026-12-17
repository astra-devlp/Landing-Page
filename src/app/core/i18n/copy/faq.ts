import { whatsappUrl } from '../../../shared/utils/whatsapp';
import { AppCopy, Lang } from '../i18n.models';

/** Home frequently asked questions. */
export const FAQ_COPY: Record<Lang, Pick<AppCopy, 'faq'>> = {
  es: {
    faq: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Lo que nos preguntan antes de empezar',
      intro: '¿Tienes otra duda? Escríbenos y te respondemos.',
      cta: 'Preguntar por WhatsApp',
      href: whatsappUrl('Hola Astra Dev, tengo una pregunta.'),
      items: [
        {
          question: '¿Cuánto cuesta un sistema?',
          answer:
            'Depende de lo que necesites: una página web no cuesta lo mismo que un ERP. Después de hablar contigo te enviamos una propuesta con el precio y las etapas, antes de empezar cualquier trabajo.',
        },
        {
          question: '¿Cuánto tiempo tarda?',
          answer:
            'Depende del alcance. Una página web se entrega mucho más rápido que un sistema completo. En la propuesta te damos las fechas de cada etapa.',
        },
        {
          question: '¿Puedo empezar con algo pequeño?',
          answer:
            'Sí. Puedes empezar con lo que necesitas hoy, por ejemplo un POS o un bot, y ampliarlo cuando tu negocio lo pida.',
        },
        {
          question: '¿Se conecta con lo que ya uso?',
          answer:
            'En la mayoría de los casos, sí. Podemos conectar tu página, tu inventario, tu agenda o WhatsApp para que la información no quede regada.',
        },
        {
          question: '¿El bot de WhatsApp reemplaza a mi equipo?',
          answer:
            'No. Responde lo frecuente a cualquier hora y le pasa la conversación a una persona cuando hace falta.',
        },
        {
          question: '¿Qué pasa después de la entrega?',
          answer:
            'No entregamos y desaparecemos. Te acompañamos para resolver dudas, ajustar lo que haga falta y seguir mejorando.',
        },
      ],
      askAiTitle: '¿Prefieres preguntarle a nuestra IA?',
      askAiBody: 'Astra responde al instante, de día o de noche, con la información de Astra Dev.',
      askAiCta: 'Preguntarle a Astra',
    },
  },
  en: {
    faq: {
      eyebrow: 'FAQ',
      title: 'What people ask us before starting',
      intro: 'Have another question? Write us and we’ll answer.',
      cta: 'Ask on WhatsApp',
      href: whatsappUrl('Hi Astra Dev, I have a question.'),
      items: [
        {
          question: 'How much does a system cost?',
          answer:
            'It depends on what you need: a website doesn’t cost the same as an ERP. After talking with you we send a proposal with the price and stages, before any work starts.',
        },
        {
          question: 'How long does it take?',
          answer:
            'It depends on the scope. A website ships much faster than a full system. The proposal includes dates for each stage.',
        },
        {
          question: 'Can I start small?',
          answer:
            'Yes. Start with what you need today, like a POS or a bot, and expand it when your business asks for more.',
        },
        {
          question: 'Does it connect with what I already use?',
          answer:
            'In most cases, yes. We can connect your website, inventory, calendar, or WhatsApp so your information isn’t scattered.',
        },
        {
          question: 'Does the WhatsApp bot replace my team?',
          answer:
            'No. It answers the frequent questions at any hour and hands the conversation to a person when needed.',
        },
        {
          question: 'What happens after delivery?',
          answer:
            'We don’t hand it over and disappear. We stay with you to answer questions, adjust what’s needed, and keep improving.',
        },
      ],
      askAiTitle: 'Rather ask our AI?',
      askAiBody: 'Astra answers instantly, day or night, with Astra Dev’s information.',
      askAiCta: 'Ask Astra',
    },
  },
  pt: {
    faq: {
      eyebrow: 'Perguntas frequentes',
      title: 'O que nos perguntam antes de começar',
      intro: 'Tem outra dúvida? Escreva para a gente e respondemos.',
      cta: 'Perguntar pelo WhatsApp',
      href: whatsappUrl('Olá Astra Dev, tenho uma pergunta.'),
      items: [
        {
          question: 'Quanto custa um sistema?',
          answer:
            'Depende do que você precisa: um site não custa o mesmo que um ERP. Depois de conversar com você, enviamos uma proposta com o preço e as etapas, antes de começar qualquer trabalho.',
        },
        {
          question: 'Quanto tempo demora?',
          answer:
            'Depende do escopo. Um site fica pronto bem mais rápido que um sistema completo. Na proposta informamos as datas de cada etapa.',
        },
        {
          question: 'Posso começar com algo pequeno?',
          answer:
            'Sim. Você pode começar com o que precisa hoje, por exemplo um PDV ou um bot, e ampliar quando o seu negócio pedir.',
        },
        {
          question: 'Conecta com o que eu já uso?',
          answer:
            'Na maioria dos casos, sim. Podemos conectar seu site, seu estoque, sua agenda ou o WhatsApp para que as informações não fiquem espalhadas.',
        },
        {
          question: 'O bot de WhatsApp substitui minha equipe?',
          answer:
            'Não. Ele responde o que é frequente a qualquer hora e passa a conversa para uma pessoa quando precisa.',
        },
        {
          question: 'O que acontece depois da entrega?',
          answer:
            'Não entregamos e sumimos. Acompanhamos você para tirar dúvidas, ajustar o que for preciso e seguir melhorando.',
        },
      ],
      askAiTitle: 'Prefere perguntar para a nossa IA?',
      askAiBody: 'A Astra responde na hora, de dia ou de noite, com as informações da Astra Dev.',
      askAiCta: 'Perguntar para a Astra',
    },
  },
};
