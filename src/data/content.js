// ============================================================
// TODO O TEXTO DO SITE FICA AQUI.
// Mude qualquer frase neste arquivo e o site acompanha.
// ============================================================

export const content = {
  // Nome do grupo e assinatura (aparecem no topo e no rodapé)
  brand: {
    name: "Touch of Midas",
    lines: "Innovation · Technology · Intelligence",
    tagline: "Transforming ideas into gold",
  },

  // Links do menu: label = texto exibido, href = seção do site (#startups, #contato...)
  nav: [
    { label: "Startups", href: "#startups" },
    { label: "Munttron", href: "#munttron" },
    { label: "Tese", href: "#tese" },
    { label: "Método", href: "#metodo" },
    { label: "Contato", href: "#contato" },
  ],

  // Botão de destaque no topo do site
  headerCta: { label: "Falar com o grupo", href: "#contato" },

  // Primeira dobra do site: título, descrição, linha de status e botões
  hero: {
    eyebrow: "Grupo de ventures",
    title: "O erro vira",
    titleAccent: "empresa",
    description:
      "O Touch of Midas analisa os problemas recorrentes das pessoas e transforma cada um deles em solução. Sempre. É daí que nascem as nossas startups: dos erros que a inteligência artificial comete e dos problemas que já deveriam ter sido resolvidos há muito tempo.",
    status: ["engine: munttron", "status: building"],
    actions: [
      { label: "Ver as startups", href: "#startups", primary: true },
      { label: "Construir com a gente", href: "#contato", primary: false },
    ],
  },

  // Seção "O que já construímos" — o portfólio de startups
  ventures: {
    eyebrow: "// o portfólio",
    title: "O que já construímos",
    description:
      "Cada venture começou como um incômodo observado de perto. Nada aqui nasceu de tendência: nasceu de algo que estava errado e ninguém estava resolvendo.",
    footer: "+ novas frentes em observação",
    // Cada bloco abaixo é uma startup.
    // Para adicionar outra, copie um bloco inteiro { ... } e mude os dados.
    // id = número exibido, lens = origem do problema, status = situação atual,
    // engine = qual motor/IA resolve, problem = o problema, solution = a solução
    items: [
      {
        id: "01",
        name: "Veritas",
        lens: "Erro de IA",
        status: "Em operação",
        engine: "Munttron",
        problem:
          "Modelos de linguagem respondem com total confiança mesmo quando estão errados.",
        solution:
          "Uma camada de verificação que ancora cada afirmação em uma fonte — ou assume que não sabe.",
      },
      {
        id: "02",
        name: "Fricção Zero",
        lens: "Problema mal resolvido",
        status: "MVP",
        engine: "Munttron",
        problem:
          "Tarefas que todo mundo repete à mão todos os dias porque sempre foi assim.",
        solution:
          "Automação que assume o trabalho repetitivo antes que ele chegue até a pessoa.",
      },
      {
        id: "03",
        name: "Ponte",
        lens: "Erro de IA",
        status: "Em validação",
        engine: "Camada própria",
        problem:
          "Ferramentas de IA não entendem o contexto de quem está fora da tecnologia.",
        solution:
          "Uma camada de tradução que coloca a IA na linguagem de quem só quer resolver o problema.",
      },
    ],
  },

  // Seção do Munttron (a IA do grupo): texto, capacidades e linhas do terminal
  munttron: {
    eyebrow: "// o motor",
    name: "Munttron",
    description:
      "Munttron é a inteligência artificial do Touch of Midas. Ela lê o problema, isola o erro e propõe a primeira versão da solução. A maior parte dos nossos projetos nasce e roda em cima dela.",
    capabilities: [
      {
        label: "detecta o erro",
        body: "Lê a resposta, o processo ou o fluxo e aponta exatamente onde a falha acontece.",
      },
      {
        label: "cruza fontes",
        body: "Confere cada afirmação contra dados reais antes de qualquer coisa chegar ao usuário.",
      },
      {
        label: "gera o protótipo",
        body: "Monta a primeira versão da solução em dias, não em meses.",
      },
      {
        label: "aprende com a falha",
        body: "Todo erro corrigido vira regra para o próximo projeto do grupo.",
      },
    ],
    sessionTitle: "munttron · sessão de exemplo",
    session: [
      { symbol: "$", text: 'munttron scan --fonte "resposta gerada"' },
      { symbol: "→", text: "erro isolado: citação inventada em 2 de 5 afirmações" },
      { symbol: "→", text: "camada de verificação gerada: 3 arquivos" },
      { symbol: "✓", text: "solução validada · 0 fontes inventadas" },
    ],
    footer: "mesmo motor · problemas diferentes · ventures diferentes",
  },

  // Seção "Tese" — as duas lentes usadas para escolher problemas
  thesis: {
    eyebrow: "// a tese",
    title: ["Duas lentes,", "a mesma origem"],
    description:
      "A gente não escolhe problema por tamanho de mercado. Escolhe por incômodo: o que continua errado mesmo com tanta tecnologia disponível.",
    lenses: [
      {
        id: "I",
        title: "Erros de IA",
        body: "A inteligência artificial erra com convicção. Alucina, inventa fontes, ignora contexto e some com o que importa. Cada um desses erros é um problema cotidiano que alguém está pagando para resolver — e é aí que a gente começa.",
        points: ["Alucinação", "Falta de contexto", "Confiança indevida"],
      },
      {
        id: "II",
        title: "Problemas que já deveriam estar resolvidos",
        body: "Filas, formulários repetidos, retrabalho, burocracia que ninguém questiona. Coisas que continuam acontecendo só porque sempre aconteceram. Não falta tecnologia: falta alguém disposto a resolver de verdade.",
        points: ["Retrabalho", "Processo manual", "Fricção invisível"],
      },
    ],
  },

  // Seção "Método" — as 4 etapas do processo (title + fn = nome estilo código)
  method: {
    eyebrow: "// o método",
    title: "Do incômodo à startup",
    description:
      "O mesmo caminho para todo venture do grupo. Curto, repetível e sem atalhos.",
    steps: [
      {
        id: "01",
        title: "Observar",
        fn: "observe()",
        body: "Vivemos o problema antes de opinar sobre ele. Nada entra na lista sem ter incomodado alguém de verdade.",
      },
      {
        id: "02",
        title: "Isolar",
        fn: "isolate()",
        body: "Reduzimos o incômodo a uma falha concreta, pequena o suficiente para ser medida e provada.",
      },
      {
        id: "03",
        title: "Construir",
        fn: "build()",
        body: "Prototipamos em semanas, com o menor time possível e o menor escopo que já resolve alguma coisa.",
      },
      {
        id: "04",
        title: "Provar",
        fn: "prove()",
        body: "Só vira startup quando alguém usa, paga ou pede por mais. Antes disso, é hipótese.",
      },
    ],
  },

  // Seção de contato: textos, formulário e mensagem de sucesso
  contact: {
    eyebrow: "// contato",
    title: ["Quer construir", "com a gente?"],
    description:
      "O grupo cresce com quem quer construir junto. Se você já viveu um problema de perto — ou quer entrar numa venture desde o primeiro dia — a conversa começa aqui.",
    listLabel: "Quem a gente procura",
    list: [
      "Gente que constrói, não só opina",
      "Quem viveu um problema de perto e quer resolvê-lo",
      "Produto, engenharia e negócio para as próximas ventures",
    ],
    form: {
      nome: "Nome",
      nomePlaceholder: "Seu nome",
      email: "E-mail",
      emailPlaceholder: "voce@email.com",
      mensagem: "O problema",
      mensagemPlaceholder:
        "Descreva o que está errado e por que ninguém resolveu ainda.",
      submit: "Enviar para o grupo",
      sending: "Enviando...",
      error: "Não conseguimos enviar agora. Tente novamente em instantes.",
    },
    success: {
      label: "Recebido",
      title: "A gente lê tudo.",
      body: "Sua mensagem chegou ao grupo. Se fizer sentido construir junto, a gente te chama para conversar.",
      action: "Enviar outra mensagem",
    },
  },

  // Rodapé do site
  footer: {
    copyrightName: "Touch of Midas",
    note: "Grupo de ventures",
  },
};