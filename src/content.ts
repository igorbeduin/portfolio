// Todo o texto do site, em pt-BR e en. Regra do projeto: nenhum fato inventado.
// Cada fato sobre o Igor vem de uma fonte listada na página do Notion
// "Portfólio dev — igorbeduin.com" (LinkedIn, currículo de out/2024, e-mails, repositórios).

export type Locale = 'pt' | 'en';

export interface WallLabel {
  /** Nome do trabalho, como o título de uma obra. */
  title: string;
  year: string;
  /** O que é, numa frase. */
  what: string;
  /** "Técnica": stack e materiais. */
  medium: string;
  /** Detalhes que provam o trabalho (fatos verificados). */
  notes: string[];
  /** Crédito, estado ou contexto. */
  credit?: string;
  href?: string;
  hrefLabel?: string;
  image?: { src: string; alt: string };
}

export interface Role {
  org: string;
  role: string;
  period: string;
  context: string;
  notes: string[];
  stack: string;
}

export interface Copy {
  lang: string;
  path: string;
  meta: { title: string; description: string };
  skip: string;
  nav: { work: string; experience: string; origins: string; contact: string; other: string };
  hero: {
    name: string;
    lede: string;
    label: { line1: string; line2: string; line3: string; line4: string };
  };
  workTitle: string;
  workIntro: string;
  work: WallLabel[];
  experienceTitle: string;
  experienceIntro: string;
  experience: Role[];
  originsTitle: string;
  originsIntro: string;
  origins: { title: string; year: string; text: string }[];
  contactTitle: string;
  contactText: string;
  contact: { email: string; cv: string; cvHref: string; github: string; linkedin: string };
  colophon: { text: string; repo: string; measured: string };
  labelWords: { medium: string; year: string };
}

const email = 'beduinigor@gmail.com';

export const copy: Record<Locale, Copy> = {
  pt: {
    lang: 'pt-BR',
    path: '/',
    meta: {
      title: 'Igor Beduin, engenheiro de front-end',
      description:
        'Engenheiro de front-end em Brasília. Sites sob medida, rápidos e acessíveis, para artistas, estúdios e projetos culturais.',
    },
    skip: 'Pular para o conteúdo',
    nav: {
      work: 'Trabalhos',
      experience: 'Experiência',
      origins: 'Antes do front',
      contact: 'Contato',
      other: 'English',
    },
    hero: {
      name: 'Igor Beduin',
      lede: 'Construo interfaces em empresas de produto desde 2021. Agora faço sites sob medida para artistas, estúdios e projetos culturais, com o mesmo rigor de engenharia e espaço para criar.',
      label: {
        line1: 'Igor Beduin',
        line2: 'Engenheiro de front-end',
        line3: 'Brasília, Brasil',
        line4: 'Engenharia Mecatrônica (UnB). TypeScript, Angular, React, Astro e Cloudflare.',
      },
    },
    workTitle: 'Trabalhos',
    workIntro:
      'Projetos que fiz fora do emprego. Cada um vem com a sua ficha técnica, como uma obra na parede.',
    work: [
      {
        title: 'gabi.archive',
        year: '2026',
        what: 'Portfólio digital da designer gráfica Gabi.',
        medium:
          'Astro renderizado na borda (Cloudflare Workers), mídia no R2, GSAP, painel de administração atrás do Cloudflare Access.',
        notes: [
          'Navegação por intenção de rolagem, com transições entre páginas.',
          'Playground de colagens que exporta a composição em PNG de 2000 × 3000 px.',
          'Site bilíngue, ambiente beta com promoção manual para produção e métricas de uso reais.',
          'Lighthouse no celular com Acessibilidade 100 e SEO 100.',
        ],
        credit: 'Design de Gabi no Figma, desenvolvimento de Igor. Em beta fechado.',
      },
      {
        title: 'trama',
        year: '2026',
        what: 'Painel ao vivo do grafo de tarefas de um projeto no GitHub.',
        medium:
          'Cloudflare Workers, Durable Objects com WebSocket, Cytoscape, Cron. Ferramenta interna, código privado.',
        notes: [
          'Mostra em tempo real quais tarefas bloqueiam quais, e qual é a próxima da fila.',
          'Um relógio na borda acorda um agente de IA só quando há trabalho, e ele executa as tarefas com testes e revisão.',
        ],
        credit: 'Usado no desenvolvimento do gabi.archive.',
      },
      {
        title: 'alfred',
        year: '2026',
        what: 'Bot do Telegram que transforma um encontro combinado na conversa em evento do Google Agenda.',
        medium: 'Cloudflare Workers, Durable Objects, Gemini, API do Google Agenda.',
        notes: [
          'Lê a mensagem, extrai data, hora e lugar, e devolve um link do evento e um arquivo .ics.',
          'O estado de cada conversa fica num Durable Object, escolhido depois que a revisão encontrou condições de corrida.',
        ],
        credit: 'Em produção, uso pessoal.',
      },
    ],
    experienceTitle: 'Experiência',
    experienceIntro:
      'O código que escrevi nesses empregos pertence às empresas, então aqui vai o que eu fiz e o que mudou, sem telas.',
    experience: [
      {
        org: 'netLex',
        role: 'Software Engineer',
        period: '2025 até hoje',
        context: 'Plataforma de gestão de contratos. Trabalho remoto.',
        notes: [
          'Funcionalidades de front e back, e refatoração de componentes Angular para o modelo reativo moderno.',
          'Desempenho de renderização guiado pelo ciclo de vida do Angular.',
          'Registros de decisões técnicas, revisão de arquitetura e análise de viabilidade de novos designs de interface.',
        ],
        stack: 'Angular, TypeScript, PHP',
      },
      {
        org: 'Stone',
        role: 'Frontend Engineer',
        period: '2022 a 2025',
        context:
          'Time de Tesouraria de uma das maiores empresas de pagamentos do Brasil. Trabalho remoto.',
        notes: [
          'Páginas fiéis ao Figma, pixel a pixel, e aprovação técnica dos protótipos do time de design.',
          'Refatorei um formulário de mais de 30 campos com regras interdependentes: validação e renderização 30% mais rápidas, e um campo novo passou a levar 1 a 2 dias em vez de 1 a 2 semanas.',
          'Criei e mantive uma biblioteca própria de Web Components que conversam por um barramento de eventos.',
          'Testes com Jest, React Testing Library e Cypress, e melhorias no pipeline de CI/CD.',
        ],
        stack: 'React, TypeScript, Tailwind, React Query, Web Components',
      },
      {
        org: 'Core Consulting',
        role: 'Estagiário, depois desenvolvedor e líder do front',
        period: '2021 a 2022',
        context: 'Portal de saúde white-label.',
        notes: [
          'O tempo para entregar um portal novo para um cliente caiu de 3 meses para 1 semana.',
          'Adaptei toda a base de front ao design system do Governo Federal (Gov.BR) em 2 meses.',
          'Mantive e publiquei um app React Native na App Store e no Google Play, e mentorei os novos estagiários.',
        ],
        stack: 'React, JavaScript, React Native, CSS',
      },
    ],
    originsTitle: 'Antes do front',
    originsIntro: 'Vim da engenharia mecatrônica. Antes de interfaces, fiz robôs enxergarem.',
    origins: [
      {
        title: 'UnBall, futebol de robôs',
        year: '2017 a 2019',
        text: 'Sistema de visão computacional que lia posição, velocidade e orientação dos robôs em campo, integrado à estratégia, ao controle e à comunicação num ciclo de 30 quadros por segundo.',
      },
      {
        title: 'Brno University of Technology',
        year: '2019 a 2020',
        text: 'Pesquisa na República Tcheca: rede neural siamesa que reconhece pessoas por imagens térmicas sem precisar ser retreinada.',
      },
      {
        title: 'Trabalho de conclusão',
        year: '2019 a 2021',
        text: 'Deep learning para detectar COVID-19 em raio-X, com resultado comparável ao estado da arte da época.',
      },
      {
        title: 'Uma engine de jogos em C++',
        year: '2019',
        text: 'Da física à integração de assets, com a arquitetura do loop principal.',
      },
    ],
    contactTitle: 'Contato',
    contactText:
      'Aberto a projetos de sites sob medida, sozinho ou junto com quem desenha. Escreva contando a ideia.',
    contact: {
      email,
      cv: 'Currículo em PDF',
      cvHref: '/igor-beduin-curriculo.pdf',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    colophon: {
      text: 'Este site é estático, feito com Astro e servido pela Cloudflare.',
      repo: 'Código aberto no GitHub',
      measured: 'Lighthouse medido em',
    },
    labelWords: { medium: 'Técnica', year: 'Ano' },
  },
  en: {
    lang: 'en',
    path: '/en/',
    meta: {
      title: 'Igor Beduin, front-end engineer',
      description:
        'Front-end engineer in Brasília, Brazil. Custom websites, fast and accessible, for artists, studios and cultural projects.',
    },
    skip: 'Skip to content',
    nav: {
      work: 'Work',
      experience: 'Experience',
      origins: 'Before front-end',
      contact: 'Contact',
      other: 'Português',
    },
    hero: {
      name: 'Igor Beduin',
      lede: 'I have built interfaces at product companies since 2021. Now I make custom websites for artists, studios and cultural projects, with the same engineering rigor and room to create.',
      label: {
        line1: 'Igor Beduin',
        line2: 'Front-end engineer',
        line3: 'Brasília, Brazil',
        line4:
          'Mechatronics Engineering (University of Brasília). TypeScript, Angular, React, Astro and Cloudflare.',
      },
    },
    workTitle: 'Work',
    workIntro:
      'Projects I built outside my jobs. Each one comes with its wall label, like a piece in a gallery.',
    work: [
      {
        title: 'gabi.archive',
        year: '2026',
        what: 'Digital portfolio of graphic designer Gabi.',
        medium:
          'Astro rendered at the edge (Cloudflare Workers), media on R2, GSAP, admin panel behind Cloudflare Access.',
        notes: [
          'Scroll-intent navigation with page transitions.',
          'A collage playground that exports the composition as a 2000 × 3000 px PNG.',
          'Bilingual site, beta environment with manual promotion to production, and real usage metrics.',
          'Mobile Lighthouse with Accessibility 100 and SEO 100.',
        ],
        credit: 'Design by Gabi in Figma, development by Igor. In closed beta.',
      },
      {
        title: 'trama',
        year: '2026',
        what: 'Live dashboard of a GitHub project’s task graph.',
        medium:
          'Cloudflare Workers, Durable Objects with WebSocket, Cytoscape, Cron. Internal tool, private code.',
        notes: [
          'Shows in real time which tasks block which, and which one is next in the queue.',
          'A clock at the edge wakes an AI agent only when there is work, and it carries out the tasks with tests and review.',
        ],
        credit: 'Used to build gabi.archive.',
      },
      {
        title: 'alfred',
        year: '2026',
        what: 'Telegram bot that turns a meeting agreed in chat into a Google Calendar event.',
        medium: 'Cloudflare Workers, Durable Objects, Gemini, Google Calendar API.',
        notes: [
          'Reads the message, extracts date, time and place, and replies with an event link and an .ics file.',
          'Each conversation’s state lives in a Durable Object, chosen after review found race conditions.',
        ],
        credit: 'In production, personal use.',
      },
    ],
    experienceTitle: 'Experience',
    experienceIntro:
      'The code I wrote in these jobs belongs to the companies, so here is what I did and what changed, without screens.',
    experience: [
      {
        org: 'netLex',
        role: 'Software Engineer',
        period: '2025 to now',
        context: 'Contract management platform. Remote.',
        notes: [
          'Front-end and back-end features, and refactoring Angular components to the modern reactive approach.',
          'Rendering performance guided by Angular’s lifecycle.',
          'Technical decision records, architecture reviews and feasibility of new interface designs.',
        ],
        stack: 'Angular, TypeScript, PHP',
      },
      {
        org: 'Stone',
        role: 'Frontend Engineer',
        period: '2022 to 2025',
        context: 'Treasury team at one of Brazil’s largest payment companies. Remote.',
        notes: [
          'Pixel-perfect pages from Figma, and technical sign-off on the design team’s prototypes.',
          'Refactored a form of more than 30 interdependent fields: validation and rendering 30% faster, and a new field went from 1–2 weeks to 1–2 days.',
          'Built and maintained an in-house Web Components library whose parts talk through an event bus.',
          'Tests with Jest, React Testing Library and Cypress, and CI/CD pipeline improvements.',
        ],
        stack: 'React, TypeScript, Tailwind, React Query, Web Components',
      },
      {
        org: 'Core Consulting',
        role: 'Intern, then developer and front-end lead',
        period: '2021 to 2022',
        context: 'White-label health portal.',
        notes: [
          'Time to deliver a new client portal dropped from 3 months to 1 week.',
          'Adapted the whole front-end to the Brazilian Federal Government design system (Gov.BR) in 2 months.',
          'Maintained and published a React Native app on the App Store and Google Play, and mentored new interns.',
        ],
        stack: 'React, JavaScript, React Native, CSS',
      },
    ],
    originsTitle: 'Before front-end',
    originsIntro:
      'I come from mechatronics engineering. Before interfaces, I taught robots to see.',
    origins: [
      {
        title: 'UnBall, robot soccer',
        year: '2017 to 2019',
        text: 'Computer vision system that read the position, speed and heading of robots on the field, tied to strategy, control and communication in a 30 frames-per-second loop.',
      },
      {
        title: 'Brno University of Technology',
        year: '2019 to 2020',
        text: 'Research in the Czech Republic: a siamese neural network that recognizes people from thermal images without retraining.',
      },
      {
        title: 'Final thesis',
        year: '2019 to 2021',
        text: 'Deep learning to detect COVID-19 in chest X-rays, with results comparable to the state of the art at the time.',
      },
      {
        title: 'A game engine in C++',
        year: '2019',
        text: 'From physics to asset loading, including the main loop architecture.',
      },
    ],
    contactTitle: 'Contact',
    contactText:
      'Open to custom website projects, on my own or alongside a designer. Write and tell me the idea.',
    contact: {
      email,
      cv: 'Résumé (PDF)',
      cvHref: '/igor-beduin-resume.pdf',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    colophon: {
      text: 'This site is static, built with Astro and served by Cloudflare.',
      repo: 'Open source on GitHub',
      measured: 'Lighthouse measured on',
    },
    labelWords: { medium: 'Medium', year: 'Year' },
  },
};

export const links = {
  github: 'https://github.com/igorbeduin',
  linkedin: 'https://www.linkedin.com/in/igorbeduin/',
  repo: 'https://github.com/igorbeduin/portfolio',
};
