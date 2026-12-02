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
        credit: 'Design de Gabi no Figma, desenvolvimento de Igor.',
      },
      {
        // Texto tirado do estudo de caso aprovado pelo Igor em 02/12/2026 (PORT-25).
        title: 'trama',
        year: '2026',
        what: 'Painel ao vivo do grafo de issues do GitHub, feito para acompanhar um agente autônomo.',
        medium:
          'Cloudflare Workers, Durable Objects, WebSocket, API GraphQL do GitHub, TypeScript e SVG.',
        notes: [
          'Toda requisição passa pela validação do token do Cloudflare Access antes de qualquer outra coisa.',
          'Consulta o GitHub só enquanto alguém está olhando.',
          'Quando o grafo muda, manda a versão nova pelo WebSocket para todas as abas abertas.',
        ],
        credit: 'Em uso desde outubro de 2026. Código privado, demo pública.',
        href: '/projetos/trama/',
        hrefLabel: 'Ler o estudo de caso',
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
        credit: 'Design by Gabi in Figma, development by Igor.',
      },
      {
        // Text taken from the case study the owner approved on 2026-12-02 (PORT-25).
        title: 'trama',
        year: '2026',
        what: 'Live dashboard of the GitHub issue graph, built to follow an autonomous agent.',
        medium:
          'Cloudflare Workers, Durable Objects, WebSocket, GitHub GraphQL API, TypeScript and SVG.',
        notes: [
          'Every request goes through the Cloudflare Access token check before anything else.',
          'Queries GitHub only while someone is watching.',
          'When the graph changes, it pushes the new version over the WebSocket to every open tab.',
        ],
        credit: 'In use since October 2026. Private code, public demo.',
        href: '/en/projects/trama/',
        hrefLabel: 'Read the case study',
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

// Estudo de caso do trama (/projetos/trama e /en/projects/trama). Fontes: ADRs 002, 003, 005,
// 006, 017 e 018 e o AGENTS.md do repositório privado igorbeduin/trama, lidos em 02/12/2026.
// Mídia só da demo pública (dados fictícios). Nenhum identificador de conta, e-mail, hostname
// privado ou nome de repositório privado. Rascunho: cada frase precisa do OK do Igor (PORT-25).
export interface CaseStep {
  name: string;
  role: string;
}

export interface CaseTrama {
  lang: string;
  path: string;
  meta: { title: string; description: string };
  skip: string;
  nav: { home: string; demo: string; other: string; sections: string };
  title: string;
  lede: string;
  label: { what: string; medium: string; state: string; year: string };
  demo: { label: string; note: string };
  video: { caption: string; summary: string; steps: string[]; fallback: string };
  problem: { title: string; paragraphs: string[] };
  arch: {
    title: string;
    intro: string;
    flowLabel: string;
    flow: CaseStep[];
    flowNote: string;
    decisionsTitle: string;
    decisions: { choice: string; why: string }[];
  };
  security: { title: string; intro: string; items: { rule: string; detail: string }[] };
  agent: { title: string; intro: string; flowLabel: string; flow: CaseStep[]; notes: string[] };
  numbers: { title: string; intro: string; items: { value: string; label: string }[] };
  gallery: { title: string; banner: string };
  closing: { title: string; text: string; back: string };
  labelWords: { medium: string; state: string; year: string };
  shots: { grafo: string; painel: string; mobile: string };
  captions: { grafo: string; painel: string; mobile: string };
}

export const caseTrama: Record<Locale, CaseTrama> = {
  pt: {
    lang: 'pt-BR',
    path: '/projetos/trama/',
    meta: {
      title: 'trama, o grafo das issues ao vivo · Igor Beduin',
      description:
        'Estudo de caso do trama, um painel ao vivo do grafo de issues do GitHub que acompanha um agente autônomo. Cloudflare Workers, Durable Objects e WebSocket, com demo pública de dados fictícios.',
    },
    skip: 'Pular para o conteúdo',
    nav: { home: 'Início', demo: 'Demo', other: 'English', sections: 'Navegação' },
    title: 'trama',
    lede: 'Um painel que mostra ao vivo o grafo de issues do GitHub: o que está pronto, o que está bloqueado e qual issue o agente autônomo vai pegar em seguida. É de uso pessoal e o código é privado, então esta página mostra como ele funciona e leva a uma demo com dados inventados.',
    label: {
      what: 'Painel ao vivo do grafo de issues do GitHub, feito para acompanhar um agente autônomo.',
      medium:
        'Cloudflare Workers, Durable Objects, WebSocket, API GraphQL do GitHub, TypeScript e SVG.',
      state: 'Em uso desde outubro de 2026. Código privado, demo pública.',
      year: '2026',
    },
    demo: {
      label: 'Abrir a demo (dados fictícios)',
      note: 'A demo roda só no navegador, com repositórios inventados de uma padaria. A versão de verdade fica atrás de login e não é aberta ao público.',
    },
    video: {
      caption:
        'A demo pública em 41 segundos, sem som. Os dados são fictícios e mudam sozinhos, como mudariam no GitHub.',
      summary: 'O que aparece no vídeo',
      steps: [
        'A visão geral mostra os repositórios lado a lado, cada um com uma corda por estado (prontas, bloqueadas, esperando resposta) e um nó por issue.',
        'Um repositório abre o Grafo. Cada épico é uma corda presa na corda principal, cada issue é um nó nela, e a forma do nó diz o estado.',
        'Um clique abre outro épico e mostra os bloqueios entre as issues.',
        'O botão "Próxima do agente" aponta a issue que o agente vai pegar e muda sozinho quando um estado muda.',
        '"Mostrar fechadas" traz as issues já entregues, e "Atualizar agora" pede uma leitura na hora.',
        'O passeio termina de volta na visão geral.',
      ],
      fallback: 'Seu navegador não toca este vídeo. Abra a demo para ver o painel funcionando.',
    },
    problem: {
      title: 'O problema',
      paragraphs: [
        'Tenho um agente autônomo que pega issues da fila sozinho, escreve o código, abre o PR e leva até o merge. Para confiar nele, eu precisava ver de relance o que está pronto para ele, o que está bloqueado e o que espera uma decisão minha, sem abrir o GitHub issue por issue.',
        'E sem expor nada. Os repositórios são privados, e o painel não podia virar uma porta de entrada para eles.',
      ],
    },
    arch: {
      title: 'Como funciona',
      intro: 'Um caminho só, do navegador ao GitHub, sem nenhum atalho fora dele.',
      flowLabel: 'Caminho de uma requisição, do navegador ao GitHub',
      flow: [
        { name: 'Navegador', role: 'Abre a página e uma conexão WebSocket.' },
        { name: 'Cloudflare Access', role: 'Pede login antes de qualquer coisa.' },
        {
          name: 'Worker',
          role: 'Valida o token do Access em toda requisição, inclusive nos arquivos. Sem token válido, responde 403 e para.',
        },
        {
          name: 'Durable Object, um por repositório',
          role: 'Guarda o grafo e as conexões abertas. Consulta o GitHub só enquanto alguém está olhando.',
        },
        { name: 'API GraphQL do GitHub', role: 'Lida com um token que só pode ler.' },
      ],
      flowNote:
        'Quando o grafo muda, o Durable Object manda a versão nova pelo WebSocket para todas as abas abertas. Ninguém precisa recarregar a página.',
      decisionsTitle: 'Decisões',
      decisions: [
        {
          choice: 'Polling em vez de webhook.',
          why: 'Webhook pede uma rota que o GitHub consiga alcançar, ou seja, uma porta aberta. Preferi um atraso de até 15 segundos a ter uma rota pública.',
        },
        {
          choice: 'Um "mudou?" barato antes de ler tudo.',
          why: 'A cada 15 segundos, uma consulta de 1 ponto da cota confere se algo mudou, e a leitura completa só roda quando mudou ou a cada 5 minutos. Pela conta feita com o custo medido de cada consulta, um repositório de 500 issues caiu de cerca de 5.040 para cerca de 500 pontos por hora, dentro do limite de 5.000 do GitHub.',
        },
        {
          choice: 'Um Durable Object por repositório.',
          why: 'Um único ponto consulta o GitHub por repositório, não importa quantas abas estejam abertas. Sem ninguém olhando, ele para de consultar e não custa nada.',
        },
        {
          choice: 'SVG próprio em vez de biblioteca de grafo.',
          why: 'O Cytoscape era cerca de 535 dos 625 kB de JavaScript e desenhava num canvas que o leitor de tela não lê. No desenho novo, cada nó é um botão, com foco, teclado e leitor de tela.',
        },
      ],
    },
    security: {
      title: 'Segurança',
      intro:
        'Estas regras valem para a versão privada e só mudam com um novo registro de decisão de arquitetura.',
      items: [
        {
          rule: 'Falha fechada.',
          detail:
            'Toda requisição passa pela validação do token do Cloudflare Access antes de qualquer outra coisa. Sem token, com token inválido ou com e-mail fora da lista, a resposta é um 403 genérico, sem motivo.',
        },
        {
          rule: 'Nenhuma rota pública.',
          detail:
            'Sem webhook, sem health check aberto, sem exceção. Cada rota nova tem um teste que prova o 403 sem login.',
        },
        {
          rule: 'Tokens com papéis separados.',
          detail:
            'Um só lê. Outro só escreve issues, numa lista fechada de repositórios, e só para a triagem. Nenhum aparece em código, log ou resposta.',
        },
        {
          rule: 'Dados do GitHub nunca viram HTML.',
          detail:
            'A interface monta o texto com textContent, e os links externos só levam ao GitHub.',
        },
        {
          rule: 'CSP sem unsafe-inline.',
          detail: 'Os testes de ponta a ponta falham se houver qualquer violação.',
        },
        {
          rule: 'WebSocket só da mesma origem,',
          detail: 'com limite de conexões por repositório.',
        },
        {
          rule: 'A demo é outro artefato.',
          detail:
            'Só arquivos estáticos, sem servidor, sem segredo e sem chamada a nenhum endpoint real. O deploy dela confere o build e para se encontrar qualquer vestígio da configuração privada.',
        },
      ],
    },
    agent: {
      title: 'Como o agente trabalha',
      intro:
        'O painel nasceu para acompanhar o agente, então os dois usam a mesma regra. A issue que o painel mostra como próxima é exatamente a que o agente vai pegar.',
      flowLabel: 'Ciclo do agente, do relógio ao merge',
      flow: [
        { name: 'Relógio', role: 'Um Worker sem rotas acorda a cada 5 minutos e lê a fila.' },
        {
          name: 'Disparo',
          role: 'Só chama o agente quando há trabalho pronto, nenhuma execução em andamento e o grafo mudou.',
        },
        { name: 'Agente na nuvem', role: 'Pega uma issue, escreve o código e abre o PR.' },
        {
          name: 'Revisão',
          role: 'Outro agente revisa o código. Se o PR toca na segurança, há também uma revisão de segurança.',
        },
        {
          name: 'Merge',
          role: 'Só depois das revisões e do CI verde, preso ao commit revisado.',
        },
      ],
      notes: [
        'Com a fila vazia, nenhuma sessão é aberta. Antes do relógio, o agente rodava de hora em hora e chegava a abrir 24 sessões vazias por dia em cada repositório.',
        'O trabalho também sai em lotes. Algumas issues pequenas do mesmo tema viram um PR, um CI e um deploy.',
        'Eu decido o que entra na fila e o que muda nas regras, e o agente executa. Texto de issue ou de log nunca é autoridade para ele mexer em segurança, em segredos ou fora do repositório.',
      ],
    },
    numbers: {
      title: 'Em números',
      intro: 'Contados no repositório privado em 2 de dezembro de 2026.',
      items: [
        { value: '18', label: 'registros de decisão de arquitetura' },
        { value: '126', label: 'commits desde 23 de outubro de 2026' },
        { value: '15 s', label: 'entre uma verificação e outra, só enquanto alguém está olhando' },
        { value: '5 min', label: 'entre um tique e outro do relógio do agente' },
      ],
    },
    gallery: {
      title: 'Telas da demo',
      banner: 'Todas com a faixa "Demonstração, dados fictícios.", como na demo.',
    },
    closing: {
      title: 'Por que o código é privado',
      text: 'O histórico do repositório tem identificadores da minha conta, então ele continua privado. A demo é o mesmo front, construído com dados inventados que rodam só no navegador.',
      back: 'Voltar ao início',
    },
    labelWords: { medium: 'Técnica', state: 'Estado', year: 'Ano' },
    shots: {
      grafo:
        'Grafo de um repositório fictício de padaria. O épico Pagamento na retirada aparece aberto como uma corda presa na corda principal, com um nó por issue e cordas finas mostrando os bloqueios. No alto, o botão Próxima do agente: #10.',
      painel:
        'Visão geral com os repositórios fictícios lado a lado, cada um com uma corda por estado e nós coloridos contando as issues.',
      mobile:
        'O mesmo grafo no celular, com o seletor de repositório, o botão da próxima issue e o épico Pedidos agendados.',
    },
    captions: { grafo: 'Grafo, no desktop.', painel: 'Visão geral.', mobile: 'No celular.' },
  },
  en: {
    lang: 'en',
    path: '/en/projects/trama/',
    meta: {
      title: 'trama, a live graph of issues · Igor Beduin',
      description:
        'Case study of trama, a live dashboard of the GitHub issue graph that follows an autonomous agent. Cloudflare Workers, Durable Objects and WebSocket, with a public demo on fictional data.',
    },
    skip: 'Skip to content',
    nav: { home: 'Home', demo: 'Demo', other: 'Português', sections: 'Navigation' },
    title: 'trama',
    lede: 'A dashboard that shows the GitHub issue graph live: what is ready, what is blocked and which issue the autonomous agent will pick up next. It is for my own use and the code is private, so this page shows how it works and links to a demo with made-up data.',
    label: {
      what: 'Live dashboard of the GitHub issue graph, built to follow an autonomous agent.',
      medium:
        'Cloudflare Workers, Durable Objects, WebSocket, GitHub GraphQL API, TypeScript and SVG.',
      state: 'In use since October 2026. Private code, public demo.',
      year: '2026',
    },
    demo: {
      label: 'Open the demo (fictional data)',
      note: 'The demo runs only in the browser, with made-up repositories of a bakery. The real version sits behind a login and is not open to the public.',
    },
    video: {
      caption:
        'The public demo in 41 seconds, without sound. The data is fictional and changes on its own, as it would on GitHub.',
      summary: 'What the video shows',
      steps: [
        'The demo is in Portuguese. The overview shows the repositories side by side, each with one cord per state (ready, blocked, waiting for an answer) and one knot per issue.',
        'A repository opens the Grafo (graph). Each epic is a cord tied to the main cord, each issue is a knot on it, and the shape of the knot tells its state.',
        'A click opens another epic and shows the blocking links between issues.',
        'The "Próxima do agente" (next for the agent) button points to the issue the agent will pick up and changes on its own when a state changes.',
        '"Mostrar fechadas" (show closed) brings back the delivered issues, and "Atualizar agora" (refresh now) asks for a read right away.',
        'The tour ends back on the overview.',
      ],
      fallback: 'Your browser cannot play this video. Open the demo to see the dashboard working.',
    },
    problem: {
      title: 'The problem',
      paragraphs: [
        'I have an autonomous agent that picks issues from the queue on its own, writes the code, opens the PR and takes it to the merge. To trust it, I needed to see at a glance what is ready for it, what is blocked and what is waiting for a decision from me, without opening GitHub issue by issue.',
        'And without exposing anything. The repositories are private, and the dashboard could not become a way into them.',
      ],
    },
    arch: {
      title: 'How it works',
      intro: 'A single path, from the browser to GitHub, with no shortcut around it.',
      flowLabel: 'Path of a request, from the browser to GitHub',
      flow: [
        { name: 'Browser', role: 'Opens the page and a WebSocket connection.' },
        { name: 'Cloudflare Access', role: 'Asks for a login before anything else.' },
        {
          name: 'Worker',
          role: 'Validates the Access token on every request, assets included. Without a valid token, it answers 403 and stops.',
        },
        {
          name: 'Durable Object, one per repository',
          role: 'Keeps the graph and the open connections. Queries GitHub only while someone is watching.',
        },
        { name: 'GitHub GraphQL API', role: 'Read with a token that can only read.' },
      ],
      flowNote:
        'When the graph changes, the Durable Object pushes the new version over the WebSocket to every open tab. Nobody has to reload the page.',
      decisionsTitle: 'Decisions',
      decisions: [
        {
          choice: 'Polling instead of webhooks.',
          why: 'A webhook needs a route GitHub can reach, which means an open door. I chose a delay of up to 15 seconds over a public route.',
        },
        {
          choice: 'A cheap "did it change?" before reading everything.',
          why: 'Every 15 seconds, a query that costs 1 point of the quota checks whether anything changed, and the full read runs only when it did or every 5 minutes. By the math done with the measured cost of each query, a repository with 500 issues went from about 5,040 to about 500 points per hour, within GitHub’s limit of 5,000.',
        },
        {
          choice: 'One Durable Object per repository.',
          why: 'A single point queries GitHub per repository, no matter how many tabs are open. With nobody watching, it stops querying and costs nothing.',
        },
        {
          choice: 'Custom SVG instead of a graph library.',
          why: 'Cytoscape was about 535 of the 625 kB of JavaScript and drew on a canvas that screen readers cannot read. In the new drawing, each knot is a button, with focus, keyboard and screen reader support.',
        },
      ],
    },
    security: {
      title: 'Security',
      intro:
        'These rules apply to the private version and only change with a new architecture decision record.',
      items: [
        {
          rule: 'Fail closed.',
          detail:
            'Every request goes through the Cloudflare Access token check before anything else. No token, an invalid token or an e-mail outside the list gets a generic 403, with no reason.',
        },
        {
          rule: 'No public route.',
          detail:
            'No webhook, no open health check, no exception. Every new route has a test that proves the 403 without a login.',
        },
        {
          rule: 'Tokens with separate roles.',
          detail:
            'One only reads. Another only writes issues, on a closed list of repositories, and only for triage. Neither shows up in code, logs or responses.',
        },
        {
          rule: 'GitHub data never becomes HTML.',
          detail:
            'The interface builds text with textContent, and external links only lead to GitHub.',
        },
        {
          rule: 'CSP without unsafe-inline.',
          detail: 'The end-to-end tests fail on any violation.',
        },
        {
          rule: 'WebSocket from the same origin only,',
          detail: 'with a cap on connections per repository.',
        },
        {
          rule: 'The demo is a separate artifact.',
          detail:
            'Static files only, no server, no secret and no call to any real endpoint. Its deploy checks the build and stops if it finds any trace of the private configuration.',
        },
      ],
    },
    agent: {
      title: 'How the agent works',
      intro:
        'The dashboard was born to follow the agent, so both use the same rule. The issue the dashboard shows as next is exactly the one the agent will pick up.',
      flowLabel: 'The agent cycle, from the clock to the merge',
      flow: [
        {
          name: 'Clock',
          role: 'A Worker with no routes wakes up every 5 minutes and reads the queue.',
        },
        {
          name: 'Trigger',
          role: 'It only calls the agent when there is ready work, no run in progress and the graph changed.',
        },
        {
          name: 'Cloud agent',
          role: 'Picks an issue, writes the code and opens the PR.',
        },
        {
          name: 'Review',
          role: 'Another agent reviews the code. If the PR touches security, there is also a security review.',
        },
        {
          name: 'Merge',
          role: 'Only after the reviews and a green CI, pinned to the reviewed commit.',
        },
      ],
      notes: [
        'With an empty queue, no session is opened. Before the clock, the agent ran every hour and could open 24 empty sessions a day in each repository.',
        'Work also ships in batches. A few small issues on the same theme become one PR, one CI run and one deploy.',
        'I decide what goes into the queue and what changes in the rules, and the agent carries it out. Text in an issue or a log is never authority for it to touch security, secrets or anything outside the repository.',
      ],
    },
    numbers: {
      title: 'In numbers',
      intro: 'Counted in the private repository on December 2, 2026.',
      items: [
        { value: '18', label: 'architecture decision records' },
        { value: '126', label: 'commits since October 23, 2026' },
        { value: '15 s', label: 'between checks, only while someone is watching' },
        { value: '5 min', label: 'between ticks of the agent clock' },
      ],
    },
    gallery: {
      title: 'Demo screens',
      banner: 'All with the "Demonstração, dados fictícios." banner, as in the demo.',
    },
    closing: {
      title: 'Why the code is private',
      text: 'The repository history carries identifiers of my account, so it stays private. The demo is the same front end, built with made-up data that runs only in the browser.',
      back: 'Back to the start',
    },
    labelWords: { medium: 'Medium', state: 'Status', year: 'Year' },
    shots: {
      grafo:
        'Graph of a fictional bakery repository. The epic Pagamento na retirada (pay on pickup) is open as a cord tied to the main cord, with one knot per issue and thin cords showing the blocking links. At the top, the button Próxima do agente: #10 (next for the agent).',
      painel:
        'Overview with the fictional repositories side by side, each with one cord per state and colored knots counting the issues.',
      mobile:
        'The same graph on a phone, with the repository picker, the next-issue button and the epic Pedidos agendados (scheduled orders).',
    },
    captions: { grafo: 'Graph, on desktop.', painel: 'Overview.', mobile: 'On a phone.' },
  },
};

export const tramaDemo = 'https://trama-demo.igorbeduin.com/';
