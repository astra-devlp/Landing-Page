import { AppCopy, Lang } from '../i18n.models';

/** Home work process and about us. */
export const COMPANY_COPY: Record<Lang, Pick<AppCopy, 'process' | 'about'>> = {
  es: {
    process: {
      eyebrow: 'Cómo trabajamos',
      title: 'De la idea a tu sistema funcionando, en 4 pasos',
      intro: 'Sin tecnicismos y sin sorpresas: siempre sabes en qué va tu proyecto.',
      cta: 'Empezar con el paso 1',
      steps: [
        {
          icon: 'forum',
          title: 'Hablamos',
          description:
            'Nos cuentas cómo funciona tu negocio y qué quieres resolver, por WhatsApp o en una llamada.',
          deliverable: 'Diagnóstico sin costo',
        },
        {
          icon: 'request_quote',
          title: 'Te proponemos',
          description: 'Recibes una propuesta con alcance, etapas y precio antes de empezar.',
          deliverable: 'Propuesta por escrito',
        },
        {
          icon: 'construction',
          title: 'Construimos por etapas',
          description:
            'Ves avances reales, das tu opinión y empiezas a usar partes del sistema desde temprano.',
          deliverable: 'Avances que puedes usar',
        },
        {
          icon: 'rocket_launch',
          title: 'Lanzamos y acompañamos',
          description: 'Lo ponemos en marcha con tu equipo y seguimos mejorándolo contigo.',
          deliverable: 'Soporte continuo',
        },
      ],
    },
    about: {
      eyebrow: 'Por qué AstraDev',
      title: 'Una empresa de software que responde por lo que entrega.',
      body: 'Somos un equipo dedicado a construir y operar software para negocios. Trabajamos con propuesta formal, entregas medibles y soporte continuo, para que tengas un aliado tecnológico y no solo un proveedor.',
      cta: 'Hablar con un asesor',
      stack: 'Tecnologías que usamos',
      pillars: [
        {
          icon: 'code',
          title: 'Desarrollo propio',
          description:
            'Diseñamos, programamos y mantenemos cada sistema con nuestro equipo. Sin plantillas ni intermediarios.',
        },
        {
          icon: 'request_quote',
          title: 'Acuerdos claros',
          description:
            'Antes de empezar recibes por escrito el alcance, las etapas, las fechas y el precio.',
        },
        {
          icon: 'deployed_code',
          title: 'Productos propios en operación',
          description:
            'Además de proyectos a la medida, operamos nuestros propios productos, como Table Assistant y nuestro sistema de inventario.',
        },
        {
          icon: 'support_agent',
          title: 'Soporte después de lanzar',
          description:
            'Seguimos contigo con ajustes, mejoras y soporte técnico cuando el sistema ya está en uso.',
        },
      ],
    },
  },
  en: {
    process: {
      eyebrow: 'How we work',
      title: 'From idea to a working system, in 4 steps',
      intro: 'No jargon and no surprises: you always know where your project stands.',
      cta: 'Start with step 1',
      steps: [
        {
          icon: 'forum',
          title: 'We talk',
          description:
            'You tell us how your business works and what you want to solve, on WhatsApp or a call.',
          deliverable: 'Free assessment',
        },
        {
          icon: 'request_quote',
          title: 'We propose',
          description: 'You get a proposal with scope, stages, and price before any work starts.',
          deliverable: 'Written proposal',
        },
        {
          icon: 'construction',
          title: 'We build in stages',
          description:
            'You see real progress, give feedback, and start using parts of the system early.',
          deliverable: 'Progress you can use',
        },
        {
          icon: 'rocket_launch',
          title: 'We launch and support',
          description: 'We roll it out with your team and keep improving it with you.',
          deliverable: 'Ongoing support',
        },
      ],
    },
    about: {
      eyebrow: 'Why AstraDev',
      title: 'A software company that stands behind what it delivers.',
      body: 'We are a team dedicated to building and running software for businesses. We work with a formal proposal, measurable deliveries and ongoing support, so you get a technology partner, not just a vendor.',
      cta: 'Talk to an advisor',
      stack: 'Technologies we use',
      pillars: [
        {
          icon: 'code',
          title: 'In-house development',
          description:
            'We design, code and maintain every system with our own team. No templates, no middlemen.',
        },
        {
          icon: 'request_quote',
          title: 'Clear agreements',
          description: 'Before we start, you get the scope, stages, dates and price in writing.',
        },
        {
          icon: 'deployed_code',
          title: 'Our own products, live',
          description:
            'Beyond custom projects, we run our own products, such as Table Assistant and our inventory system.',
        },
        {
          icon: 'support_agent',
          title: 'Support after launch',
          description:
            'We stay with you for adjustments, improvements and technical support once the system is in use.',
        },
      ],
    },
  },
  pt: {
    process: {
      eyebrow: 'Como trabalhamos',
      title: 'Da ideia ao seu sistema funcionando, em 4 passos',
      intro: 'Sem termos técnicos e sem surpresas: você sempre sabe em que pé está o seu projeto.',
      cta: 'Começar pelo passo 1',
      steps: [
        {
          icon: 'forum',
          title: 'Conversamos',
          description:
            'Você conta como seu negócio funciona e o que quer resolver, pelo WhatsApp ou em uma chamada.',
          deliverable: 'Diagnóstico sem custo',
        },
        {
          icon: 'request_quote',
          title: 'Fazemos a proposta',
          description: 'Você recebe uma proposta com escopo, etapas e preço antes de começar.',
          deliverable: 'Proposta por escrito',
        },
        {
          icon: 'construction',
          title: 'Construímos por etapas',
          description:
            'Você vê avanços reais, dá sua opinião e começa a usar partes do sistema desde cedo.',
          deliverable: 'Avanços que você pode usar',
        },
        {
          icon: 'rocket_launch',
          title: 'Lançamos e acompanhamos',
          description: 'Colocamos em funcionamento com sua equipe e seguimos melhorando com você.',
          deliverable: 'Suporte contínuo',
        },
      ],
    },
    about: {
      eyebrow: 'Por que a AstraDev',
      title: 'Uma empresa de software que responde pelo que entrega.',
      body: 'Somos uma equipe dedicada a construir e operar software para negócios. Trabalhamos com proposta formal, entregas mensuráveis e suporte contínuo, para que você tenha um parceiro de tecnologia e não apenas um fornecedor.',
      cta: 'Falar com um consultor',
      stack: 'Tecnologias que usamos',
      pillars: [
        {
          icon: 'code',
          title: 'Desenvolvimento próprio',
          description:
            'Projetamos, programamos e mantemos cada sistema com a nossa equipe. Sem modelos prontos nem intermediários.',
        },
        {
          icon: 'request_quote',
          title: 'Acordos claros',
          description:
            'Antes de começar você recebe por escrito o escopo, as etapas, os prazos e o preço.',
        },
        {
          icon: 'deployed_code',
          title: 'Produtos próprios em operação',
          description:
            'Além de projetos sob medida, operamos nossos próprios produtos, como o Table Assistant e o nosso sistema de estoque.',
        },
        {
          icon: 'support_agent',
          title: 'Suporte depois do lançamento',
          description:
            'Seguimos com você em ajustes, melhorias e suporte técnico quando o sistema já está em uso.',
        },
      ],
    },
  },
};
