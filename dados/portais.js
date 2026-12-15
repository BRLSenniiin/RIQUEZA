// ══════════════════════════════════════════════════════════════════════════
// dados/portais.js — a LISTA de portais (cartões da página inicial, menu e páginas simples)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para criar, renomear ou mudar a descrição/tópicos de um portal.
// COMO: cada portal é um bloco { id, emoji, name, desc, lead, tags, topics... }. O "id" liga o portal ao menu (partes/menu-lateral.js), ao arquivo <id>.html e à pasta paginas/<id>/.
// Portais SEM pasta em paginas/ (ex.: programacao) são desenhados direto destes campos (lead, tags, topics, roadmap, resources, next).
// Portais COM pasta em paginas/ usam este bloco só para o cartão da página inicial.
// ══════════════════════════════════════════════════════════════════════════

const PORTAIS = [
  {
    id:'financas', emoji:'💰', name:'Finanças Pessoais',
    desc:'O coração do site. Da mentalidade ao primeiro milhão.',
    monetize: null,
    lead:'Finanças pessoais é a base de tudo. Sem controle do dinheiro que entra e sai, nenhuma estratégia de riqueza funciona. Aqui você aprende a pensar, organizar e agir com o dinheiro de forma inteligente.',
    tags:['Base Essencial','Sem Pré-requisito','Mentalidade'],
    roadmap:[
      { n:'1', label:'Diagnóstico', word:'Onde Estou', desc:'Mapear renda, gastos, dívidas e patrimônio atual.' },
      { n:'2', label:'Controle', word:'Orçamento', desc:'Criar um sistema de controle mensal — planilha, app ou caderno.' },
      { n:'3', label:'Proteção', word:'Reserva', desc:'Acumular 3–6 meses de despesas em liquidez diária.' },
      { n:'4', label:'Eliminação', word:'Quitar Dívidas', desc:'Priorizar dívidas caras: cartão, cheque especial, crédito pessoal.' },
      { n:'5', label:'Crescimento', word:'Investir', desc:'Alocar o excedente mensal consistentemente.' },
      { n:'6', label:'Independência', word:'Liberdade', desc:'Renda passiva cobrindo despesas. Trabalho opcional.' },
    ],
    resources:[
      { icon:'📚', title:'Livros Essenciais', body:'Pai Rico Pai Pobre (Kiyosaki), O Homem Mais Rico da Babilônia (Clason), Psicologia Financeira (Morgan Housel).' },
      { icon:'📱', title:'Ferramentas', body:'Planilha Google Sheets, apps Organizze, GuiaBolso ou Mobills para controle automático de gastos.' },
      { icon:'⚡', title:'Regra de Ouro', body:'Gaste menos do que ganha. Invista a diferença. Aumente a renda. Repita por anos.' },
      { icon:'🧠', title:'Mentalidade', body:'Dinheiro é ferramenta, não fim. O objetivo é liberdade de tempo e escolha, não acumulação por si só.' },
    ],
    next:['investimentos','patrimonio','ativos'],
    topics:[
      'O que é dinheiro e riqueza','Ativos e passivos','Juros compostos','Inflação e poder de compra',
      'Mentalidade financeira','Psicologia do dinheiro','Hábitos e controle emocional',
      'Controle diário, mensal e anual','Fluxo de caixa familiar','Método 50/30/20',
      'Orçamento base zero','Método envelope','Reserva de emergência',
      'Score e crédito saudável','Como sair das dívidas','Renegociação de dívidas',
      'Proteção contra fraudes','Primeiros R$10.000','Primeiros R$100.000','Independência financeira',
    ]
  },
  {
    id:'investimentos', emoji:'📈', name:'Investimentos',
    desc:'Do perfil de investidor ao portfólio diversificado.',
    monetize:'Renda passiva via dividendos, JCP, CDB e FIIs.',
    lead:'Investir é fazer seu dinheiro trabalhar por você. Do Tesouro Direto às ações, entender cada instrumento e montar um portfólio diversificado é o caminho para a renda passiva real.',
    tags:['Renda Passiva','Longo Prazo','Diversificação'],
    roadmap:[
      { n:'1', label:'Perfil', word:'Conhecer-se', desc:'Definir tolerância ao risco, horizonte de tempo e objetivos.' },
      { n:'2', label:'Base', word:'Renda Fixa', desc:'Tesouro Direto, CDBs — segurança antes de risco.' },
      { n:'3', label:'Diversificação', word:'FIIs', desc:'Fundos Imobiliários: exposição a imóveis com liquidez de ação.' },
      { n:'4', label:'Crescimento', word:'Ações', desc:'Buy and Hold de empresas sólidas com fundamentos.' },
      { n:'5', label:'Global', word:'ETFs', desc:'Exposição a índices brasileiros e internacionais.' },
      { n:'6', label:'Otimização', word:'Rebalancear', desc:'Revisar e rebalancear o portfólio anualmente.' },
    ],
    resources:[
      { icon:'📊', title:'Plataformas', body:'XP, Rico, Clear, Nu Invest, Inter. Compare taxas e custódia antes de escolher.' },
      { icon:'🔍', title:'Análise Fundamentalista', body:'P/L, ROE, Dívida/Ebitda, DY — os indicadores essenciais para avaliar ações.' },
      { icon:'📅', title:'Horizonte de Tempo', body:'Renda fixa: curto prazo. FIIs: médio prazo. Ações: mínimo 5 anos para resultados consistentes.' },
      { icon:'⚠️', title:'Erros Comuns', body:'Tentar timing de mercado, vender na queda, não diversificar, ignorar custos operacionais.' },
    ],
    next:['patrimonio','financas','cripto'],
    topics:[
      'Perfil de investidor','Risco, retorno e liquidez','Diversificação','Tesouro Direto',
      'CDB, LCI e LCA','Debêntures','Ações e análise fundamentalista','ETFs',
      'Fundos Imobiliários (FIIs)','Dividendos','Buy and Hold','Value Investing',
      'Growth Investing','Dividend Investing','Small Caps',
    ]
  },
  {
    id:'patrimonio', emoji:'🏦', name:'Patrimônio',
    desc:'Como os ricos pensam, protegem e multiplicam.',
    monetize:null,
    lead:'Acumular riqueza é uma coisa. Protegê-la e transmiti-la é outra. Patrimônio vai além do investimento: é estrutura jurídica, planejamento sucessório e diversificação real de ativos.',
    tags:['Alto Patrimônio','Proteção','Sucessão'],
    roadmap:[
      { n:'1', label:'Acumulação', word:'Construir', desc:'Disciplina de longo prazo: investir consistentemente por anos.' },
      { n:'2', label:'Estrutura', word:'Organizar', desc:'Separar pessoa física de jurídica. Holding familiar.' },
      { n:'3', label:'Diversificação', word:'Espalhar', desc:'Diferentes classes: ações, FIIs, renda fixa, imóveis, cripto.' },
      { n:'4', label:'Proteção', word:'Blindar', desc:'Seguros de vida, saúde, patrimônio. Planejamento tributário.' },
      { n:'5', label:'Sucessão', word:'Transmitir', desc:'Testamento, doação em vida, planejamento sucessório.' },
      { n:'6', label:'Legado', word:'Perpetuar', desc:'Estrutura que sobrevive a você e beneficia gerações.' },
    ],
    resources:[
      { icon:'🏢', title:'Holding Familiar', body:'Estrutura jurídica que protege patrimônio de ações judiciais e facilita sucessão com menos impostos.' },
      { icon:'📋', title:'Planejamento Tributário', body:'PGBL vs VGBL, previdência privada, declaração de investimentos — minimize legalmente o imposto.' },
      { icon:'🌍', title:'Diversificação Global', body:'Ativos no exterior: ETFs internacionais, conta em corretora americana (Avenue, Stake).' },
      { icon:'📜', title:'Documentação', body:'Testamento, inventário e partilha — evite deixar para depois. Custos e conflitos são maiores sem planejamento.' },
    ],
    next:['investimentos','financas','cripto'],
    topics:[
      'Acumulação de capital','Preservação patrimonial','Diversificação patrimonial',
      'Empresas como ativo','Imóveis para renda','Planejamento sucessório',
      'Holdings familiares','Proteção com seguros','Reserva estratégica',
    ]
  },
  {
    id:'consultoria', emoji:'🎯', name:'Consultoria',
    desc:'Venda seu conhecimento e julgamento diretamente, não sua execução.',
    monetize:'Preço fixo, retainer mensal, ou o modelo de maior teto: baseado em valor.',
    lead:'O modelo com maior teto de precificação por hora deste portal. Os quatro modelos de preço, faixas reais de mercado em 2026, e como migrar de hora para valor sem perder cliente.',
    tags:['Alto Ticket','Baseado em Valor','US$75-500+/hora'],
    roadmap:[
      { n:'1', label:'Modelo', word:'Escolha', desc:'Hora, fixo, retainer ou baseado em valor — cada um pra um cenário.' },
      { n:'2', label:'Preço', word:'Faixa Real', desc:'US$75-150 iniciante até US$300-500+/hora especialista de nicho.' },
      { n:'3', label:'Pacote', word:'Não Sessão Avulsa', desc:'Venda a transformação em pacote fechado, não horas soltas.' },
      { n:'4', label:'Migração', word:'De Hora pra Valor', desc:'No marco certo, sem se desculpar pelo novo preço.' },
      { n:'5', label:'Escala', word:'Grupo', desc:'Coaching em grupo multiplica receita por hora sem multiplicar hora trabalhada.' }
    ],
    resources:[
      { icon:'💵', title:'Precificação', body:'Value-Based Fees (Alan Weiss) — a referência teórica do modelo de maior teto.' },
      { icon:'📋', title:'Gestão de Prática', body:'Simply.Coach, consultfees.com para propostas e rastreamento de retainer.' }
    ]
  },
  {
    id:'afiliados', emoji:'🔗', name:'Afiliados',
    desc:'Ganhe comissão promovendo produtos de outras pessoas, sem estoque nem capital.',
    monetize:'Comissão por venda, recorrente em SaaS/IA, única em produto físico.',
    lead:'O modelo de negócio digital com menor barreira de entrada. Nichos mais lucrativos, comissão recorrente vs. única, e como escalar de zero a receita consistente.',
    tags:['Zero Capital Inicial','Baixo Risco','Escalável'],
    roadmap:[
      { n:'1', label:'Escolha', word:'Nicho', desc:'Específico o suficiente para ter menos concorrência e mais conversão.' },
      { n:'2', label:'Cadastro', word:'Programas', desc:'4-5 programas de afiliados no seu subnicho para começar.' },
      { n:'3', label:'Conteúdo', word:'Reviews', desc:'8 reviews de uso genuíno + posts comparativos nos primeiros 90 dias.' },
      { n:'4', label:'Métrica', word:'EPC', desc:'Ganho por clique — a métrica real de comparação entre nichos.' },
      { n:'5', label:'Escala', word:'Programa Próprio', desc:'Use o aprendizado de afiliado para criar seu próprio programa depois.' }
    ],
    resources:[
      { icon:'📊', title:'Rastreamento', body:'wecantrack, Post Affiliate Pro para atribuição e comparação de EPC entre programas.' },
      { icon:'🔍', title:'Pesquisa de Nicho', body:'Google Trends e Keyword Planner para validar volume de busca antes de escolher.' }
    ]
  },
  {
    id:'livros', emoji:'📚', name:'Livros',
    desc:'Escreva, publique e monetize conhecimento em formato de livro.',
    monetize:'Royalties KDP, ghostwriting, catálogo de ficção, audiobooks.',
    lead:'Um livro transforma o que você já sabe num ativo vendável indefinidamente, sem exigir audiência prévia. Estrutura de escrita, custos reais de publicação, ghostwriting como negócio e marketing na Amazon.',
    tags:['Conhecimento','Baixo Investimento Inicial','Autoridade'],
    roadmap:[
      { n:'1', label:'Escrita', word:'Estrutura', desc:'Promessa clara, progressão lógica, rascunho antes de edição.' },
      { n:'2', label:'Publicação', word:'KDP', desc:'70% de royalty entre US$2,99-9,99; custos reais de edição e capa.' },
      { n:'3', label:'Alternativa', word:'Ghostwriting', desc:'Monetize a habilidade de escrever sem construir marca própria.' },
      { n:'4', label:'Visibilidade', word:'Amazon Ads', desc:'Um manuscrito perfeito invisível na busca vale zero.' },
      { n:'5', label:'Escala', word:'Catálogo', desc:'Séries e múltiplos títulos sustentam renda recorrente real.' }
    ],
    resources:[
      { icon:'📖', title:'Publicar', body:'KDP (Kindle Direct Publishing), IngramSpark para distribuição impressa global.' },
      { icon:'✍️', title:'Ghostwriting', body:'Reedsy para encontrar escritores vetados, Upwork para freelancers.' },
      { icon:'💰', title:'Custos de Referência', body:'Editorial Freelancers Association (EFA) — tabela de preços de edição atualizada.' }
    ]
  },
  {
    id:'cripto', emoji:'₿', name:'Criptomoedas',
    desc:'Fundamentos, segurança e oportunidades no mercado cripto.',
    monetize:'Staking, DeFi e tokenização de ativos reais.',
    lead:'O mercado cripto é volátil, inovador e cheio de oportunidades e armadilhas. Aqui você aprende os fundamentos reais — blockchain, custódia, segurança — antes de qualquer especulação.',
    tags:['Alto Risco','Tecnologia','Descentralização'],
    roadmap:[
      { n:'1', label:'Fundamentos', word:'Blockchain', desc:'Como funciona, por que é imutável e para que serve.' },
      { n:'2', label:'Segurança', word:'Custódia', desc:'Carteiras, seed phrase, cold wallet — nunca confie em exchanges para guardar.' },
      { n:'3', label:'Base', word:'Bitcoin', desc:'O ativo mais seguro do ecossistema. Entenda antes de qualquer altcoin.' },
      { n:'4', label:'Ecossistema', word:'Ethereum', desc:'Smart contracts, DeFi, NFTs — o que é e o que tem valor real.' },
      { n:'5', label:'Rendimento', word:'Staking', desc:'Gerar renda com cripto: staking, yield farming, protocolos DeFi.' },
      { n:'6', label:'Gestão', word:'Risco', desc:'Nunca coloque mais do que pode perder. Diversifique fora do cripto.' },
    ],
    resources:[
      { icon:'🔐', title:'Segurança Primeiro', body:'Hardware wallet (Ledger/Trezor), seed phrase offline, nunca compartilhe chave privada.' },
      { icon:'📖', title:'Para Estudar', body:'Bitcoin Whitepaper (Satoshi), The Bitcoin Standard (Ammous), documentários no YouTube.' },
      { icon:'🏦', title:'Exchanges Nacionais', body:'Mercado Bitcoin, Foxbit, NovaDAX para BRL. Binance e Coinbase para acesso global.' },
      { icon:'⚠️', title:'Red Flags', body:'Promessa de retorno garantido, esquemas de pirâmide, tokens sem utilidade real. Fuja.' },
    ],
    next:['investimentos','especulativos','patrimonio'],
    topics:[
      'Blockchain e por que funciona','Bitcoin','Ethereum e smart contracts',
      'Stablecoins','Carteiras e custódia','Seed phrase e segurança',
      'Cold wallet','DeFi básico','Staking','Tokenização',
    ]
  },
  {
    id:'programacao', emoji:'💻', name:'Programação',
    desc:'Transformar código em renda. Do zero ao profissional.',
    monetize:'Freelance, sistemas por demanda, SaaS e templates.',
    lead:'Programação é a habilidade mais versátil da economia digital. Com ela você pode criar produtos, prestar serviços, automatizar processos e construir negócios escaláveis. O mercado ainda paga muito bem.',
    tags:['Alta Demanda','Skill Escalável','Mercado Global'],
    roadmap:[
      { n:'1', label:'Fundamentos', word:'Lógica', desc:'Variáveis, condicionais, loops, funções — base de qualquer linguagem.' },
      { n:'2', label:'Web Básico', word:'HTML/CSS', desc:'Estrutura e estilo de páginas. Primeiro produto visual.' },
      { n:'3', label:'Dinâmica', word:'JavaScript', desc:'Interatividade, DOM, eventos. A linguagem da web.' },
      { n:'4', label:'Back-End', word:'Node.js', desc:'APIs REST, banco de dados, autenticação.' },
      { n:'5', label:'Profissional', word:'Git & Deploy', desc:'Controle de versão, GitHub, publicar na internet.' },
      { n:'6', label:'Renda', word:'Primeiro Projeto', desc:'Portfolio, freelance ou produto próprio.' },
    ],
    resources:[
      { icon:'🎓', title:'Onde Estudar', body:'freeCodeCamp, The Odin Project, CS50 (Harvard gratuito), Rocketseat, Alura.' },
      { icon:'💻', title:'Ferramentas', body:'VSCode, Git, Node.js, Postman para APIs, Vercel/Netlify para deploy gratuito.' },
      { icon:'🗺️', title:'Roadmap Detalhado', body:'roadmap.sh — guias visuais completos para front-end, back-end e full stack.' },
      { icon:'💰', title:'Primeira Renda', body:'Workana, 99Freelas, Upwork para primeiros projetos. Portfolio > certificado.' },
    ],
    next:['web','apps','saas'],
    topics:[
      'HTML & CSS','JavaScript e TypeScript','React e Vue','Node.js e APIs REST',
      'Banco de Dados SQL e NoSQL','Git e GitHub','Arquitetura de software',
      'Clean Code','Testes automatizados','Deploy e CI/CD',
    ]
  },
  {
    id:'web', emoji:'🌐', name:'Desenvolvimento Web',
    desc:'Front-end, Back-end e Full Stack do zero ao mercado.',
    monetize:'Sites institucionais, e-commerces e plataformas por demanda.',
    lead:'O desenvolvimento web é a porta de entrada mais acessível para renda com tecnologia. Sites, sistemas e plataformas têm demanda constante de empresas de todos os tamanhos.',
    tags:['Alta Demanda','Freelance','Produto'],
    roadmap:[
      { n:'1', label:'Front-End', word:'Interface', desc:'HTML, CSS, JavaScript — o que o usuário vê e usa.' },
      { n:'2', label:'Framework', word:'React', desc:'Componentização, estado, hooks. Padrão do mercado.' },
      { n:'3', label:'Back-End', word:'API', desc:'Node/Express ou Python/FastAPI. Lógica do servidor.' },
      { n:'4', label:'Dados', word:'Banco', desc:'PostgreSQL, MongoDB — persistência e consulta de dados.' },
      { n:'5', label:'Deploy', word:'Publicar', desc:'Vercel, Railway, VPS — colocar no ar e manter rodando.' },
      { n:'6', label:'Produto', word:'Lançar', desc:'SaaS, e-commerce, sistema sob demanda.' },
    ],
    resources:[
      { icon:'⚛️', title:'Stack Recomendada 2025', body:'React + TypeScript + Node.js + PostgreSQL + Prisma. Versátil e bem valorizada no mercado.' },
      { icon:'🎨', title:'UI/UX', body:'Figma para protótipos, Tailwind CSS para velocidade, shadcn/ui para componentes prontos.' },
      { icon:'🚀', title:'Deploy Gratuito', body:'Vercel (front-end), Railway (back-end), Supabase (banco). Stack profissional sem custo inicial.' },
      { icon:'📦', title:'Projetos para Portfolio', body:'Landing page, blog, e-commerce simples, sistema de agendamento, clone de app famoso.' },
    ],
    next:['programacao','saas','apps'],
    topics:[
      'Front-End moderno','Back-End com Node/Python','Full Stack','Hospedagem e servidores',
      'SEO técnico','Performance web','UX/UI design','Acessibilidade','PWA e aplicações offline',
    ]
  },
  {
    id:'apps', emoji:'📱', name:'Aplicativos Mobile',
    desc:'Flutter, React Native e apps que geram receita.',
    monetize:'Assinaturas, publicidade in-app e compras internas.',
    lead:'Bilhões de pessoas usam smartphones. Apps são canais de distribuição poderosos — com assinaturas, publicidade ou vendas in-app, um bom app pode gerar renda passiva significativa.',
    tags:['Mobile First','Escala Global','Receita Recorrente'],
    roadmap:[
      { n:'1', label:'Escolha', word:'Framework', desc:'Flutter (Dart) para maior performance. React Native para quem já conhece JS.' },
      { n:'2', label:'Base', word:'UI Mobile', desc:'Componentes, navegação, gestos — interface que funciona no toque.' },
      { n:'3', label:'Backend', word:'API', desc:'Conectar o app a um servidor ou usar Firebase/Supabase.' },
      { n:'4', label:'Publicação', word:'Stores', desc:'Apple Developer ($99/ano) e Google Play ($25 único). Revisão e distribuição.' },
      { n:'5', label:'Monetização', word:'Receita', desc:'Assinatura, ads (AdMob), compras in-app, freemium.' },
      { n:'6', label:'Crescimento', word:'ASO', desc:'App Store Optimization — aparecer nas buscas orgânicas das stores.' },
    ],
    resources:[
      { icon:'📱', title:'Flutter vs React Native', body:'Flutter: melhor performance e aparência nativa. React Native: mais ecossistema JS. Ambos são boas escolhas.' },
      { icon:'🔥', title:'Firebase', body:'Autenticação, banco em tempo real, notificações push, analytics — tudo em uma plataforma.' },
      { icon:'💵', title:'Monetização', body:'Assinatura recorrente (RevenueCat simplifica), publicidade (AdMob), freemium com conversão.' },
      { icon:'📊', title:'Analytics', body:'Amplitude, Mixpanel ou Firebase Analytics para entender comportamento e reduzir churn.' },
    ],
    next:['programacao','saas','ia'],
    topics:[
      'Flutter','React Native','Kotlin (Android)','Swift (iOS)',
      'App financeiro do zero','App de hábitos','App fitness','App com IA',
      'Publicação na App Store e Google Play',
    ]
  },
  {
    id:'ia', emoji:'🤖', name:'Inteligência Artificial',
    desc:'LLMs, automações e monetização com IA.',
    monetize:'SaaS com IA, chatbots, ferramentas e automações por demanda.',
    lead:'IA é a maior transformação tecnológica desde a internet. Quem aprende a usar e construir com IA agora tem vantagem enorme no mercado — como produtor de ferramentas, não apenas usuário.',
    tags:['Tendência','Alta Demanda','Automação'],
    roadmap:[
      { n:'1', label:'Usuário', word:'Dominar', desc:'ChatGPT, Claude, Gemini — extrair valor máximo como usuário avançado.' },
      { n:'2', label:'Prompts', word:'Engenharia', desc:'Prompt engineering, chain-of-thought, few-shot — controlar outputs.' },
      { n:'3', label:'Integração', word:'APIs', desc:'OpenAI API, Anthropic API, Groq — integrar IA em qualquer sistema.' },
      { n:'4', label:'Agentes', word:'Automação', desc:'n8n, Zapier com IA, agentes autônomos para tarefas complexas.' },
      { n:'5', label:'Produto', word:'Construir', desc:'SaaS com IA: wrapper inteligente, ferramenta especializada.' },
      { n:'6', label:'Escala', word:'Fine-tuning', desc:'Modelos customizados para nichos específicos com dados próprios.' },
    ],
    resources:[
      { icon:'🔗', title:'APIs Principais', body:'OpenAI (GPT-4o), Anthropic (Claude), Google (Gemini), Groq (Llama ultra rápido). Compare preço e capacidade.' },
      { icon:'🛠️', title:'Stack de Automação', body:'n8n (self-hosted), Make.com, LangChain para agentes, Vector DBs (Pinecone, Weaviate) para RAG.' },
      { icon:'💡', title:'Ideias de Produto', body:'Chatbot para nicho, gerador de conteúdo especializado, análise de documentos, automação de vendas.' },
      { icon:'📚', title:'Estudar IA', body:'fast.ai (gratuito e prático), Hugging Face cursos, DeepLearning.ai, papers no ArXiv.' },
    ],
    next:['programacao','saas','web'],
    topics:[
      'Como funcionam os LLMs','Machine Learning prático','Prompt Engineering',
      'Agentes autônomos','Integração com APIs de IA','Fine-tuning',
      'IA para produtividade','Automação de processos','SaaS com IA',
    ]
  },
  {
    id:'jogos', emoji:'🎮', name:'Desenvolvimento de Jogos',
    desc:'Game design, engines e monetização no mercado indie.',
    monetize:'Steam, mobile, DLC, licenciamento e assets próprios.',
    lead:'O mercado de jogos independentes nunca foi tão acessível. Com Unity, Unreal ou Godot, um desenvolvedor solo pode criar e lançar na Steam ou mobile — com potencial de renda passiva real.',
    tags:['Criativo','Indie','Passivo'],
    roadmap:[
      { n:'1', label:'Engine', word:'Escolher', desc:'Godot (gratuito, leve), Unity (C#, mobile forte), Unreal (C++, AAA).' },
      { n:'2', label:'Protótipo', word:'Primeiro Jogo', desc:'Jogo simples completo — Pong, plataforma 2D, puzzle. Termine algo.' },
      { n:'3', label:'Design', word:'Mecânicas', desc:'Game feel, progressão, loop de jogo, retenção do jogador.' },
      { n:'4', label:'Arte', word:'Assets', desc:'Pixel art, 3D low poly ou usar assets gratuitos (itch.io, OpenGameArt).' },
      { n:'5', label:'Publicação', word:'Lançar', desc:'Steam ($100 taxa única), itch.io (gratuito), Google Play.' },
      { n:'6', label:'Renda', word:'Monetizar', desc:'Preço fixo, DLC, versão mobile grátis com ads ou compras.' },
    ],
    resources:[
      { icon:'🎯', title:'Godot para Iniciantes', body:'Gratuito, open-source, leve e com boa documentação. Melhor escolha para começar sem custo.' },
      { icon:'🎨', title:'Assets Gratuitos', body:'Kenney.nl, OpenGameArt, itch.io/game-assets — arte profissional para protótipos.' },
      { icon:'💰', title:'Steam Indie', body:'Taxa de $100 por jogo. Royalty: 70% para o dev. Jogos de nicho vendem bem com marketing direcionado.' },
      { icon:'📱', title:'Mobile Casual', body:'Unity + AdMob + IronSource. Hyper-casual games têm alta monetização por CPI baixo.' },
    ],
    next:['3d','assets','programacao'],
    topics:[
      'Game Design e mecânicas','Level Design','Narrativa interativa','Física para jogos',
      'IA em NPCs','Multiplayer','Unity (C#)','Unreal Engine (C++)','Godot (GDScript)',
      'Publicação na Steam','Monetização mobile',
    ]
  },
  {
    id:'3d', emoji:'🎨', name:'Modelagem 3D',
    desc:'Blender, Maya e como vender seu trabalho 3D.',
    monetize:'Assets, freelance, impressão 3D e visualização arquitetônica.',
    lead:'Modelagem 3D é uma habilidade com demanda crescente em jogos, filmes, arquitetura e impressão 3D. Com o Blender (gratuito), você pode entrar no mercado sem investimento inicial.',
    tags:['Visual','Freelance','Passivo'],
    roadmap:[
      { n:'1', label:'Software', word:'Blender', desc:'Interface, navegação, modelagem básica. 100% gratuito e poderoso.' },
      { n:'2', label:'Modelagem', word:'Formas', desc:'Modelagem low poly, hard surface, orgânica. Começar com objetos simples.' },
      { n:'3', label:'Texturas', word:'UV/Materiais', desc:'UV Unwrap, PBR materials, Substance Painter.' },
      { n:'4', label:'Renderização', word:'Cycles/EEVEE', desc:'Iluminação, câmera, render settings para resultado profissional.' },
      { n:'5', label:'Especialidade', word:'Nicho', desc:'Arquitetura, personagens, jogos, product viz — foque em um.' },
      { n:'6', label:'Venda', word:'Marketplace', desc:'Sketchfab, TurboSquid, ArtStation, Unity/Unreal Asset Store.' },
    ],
    resources:[
      { icon:'🎓', title:'Aprender Blender', body:'Blender Guru (donuts tutorial), CG Cookie, Grant Abbitt para estilos low poly.' },
      { icon:'💵', title:'Onde Vender', body:'TurboSquid, Sketchfab, CGTrader, ArtStation. Asset Store da Unity e Unreal para jogos.' },
      { icon:'🏗️', title:'Freelance 3D', body:'Visualização arquitetônica paga muito bem no Brasil. Product design 3D para e-commerce é crescente.' },
      { icon:'🖨️', title:'Impressão 3D', body:'Modelos para impressão vendem em Cults3D, MyMiniFactory, Printables (Prusa).' },
    ],
    next:['assets','jogos','impressao3d'],
    topics:[
      'Blender do zero','Modelagem orgânica e hard surface','UV Unwrapping e texturização',
      'Rigging e animação','Maya para produção','ZBrush para escultura',
      'Renderização com Cycles','Venda de modelos 3D','Freelance para estúdios',
    ]
  },
  {
    id:'assets', emoji:'🧩', name:'Assets para Jogos',
    desc:'Criar e vender personagens, ambientes, sons e muito mais.',
    monetize:'Asset Store (Unity/Unreal), Itch.io, GameDevMarket.',
    lead:'Cada jogo precisa de centenas de assets. Desenvolvedores solo e pequenos estúdios compram arte, sons e scripts prontos para economizar tempo. Criar assets é um negócio passivo sólido.',
    tags:['Passivo','Nicho','B2B'],
    roadmap:[
      { n:'1', label:'Escolha', word:'Especialidade', desc:'Arte 2D, 3D, sons, músicas, shaders, scripts — foque em um tipo.' },
      { n:'2', label:'Qualidade', word:'Padrão', desc:'Assets de qualidade profissional. Estude os mais vendidos para entender o padrão.' },
      { n:'3', label:'Pack', word:'Coleção', desc:'Vender packs temáticos (floresta medieval, sci-fi, RPG) vende mais que itens soltos.' },
      { n:'4', label:'Publicação', word:'Marketplaces', desc:'Unity Asset Store, Unreal Marketplace, itch.io, GameDevMarket.' },
      { n:'5', label:'SEO', word:'Visibilidade', desc:'Tags certas, título descritivo, vídeo demo. Aparecer na busca das stores.' },
      { n:'6', label:'Catálogo', word:'Volume', desc:'Quanto mais assets de qualidade, maior a renda passiva mensal.' },
    ],
    resources:[
      { icon:'🎵', title:'Áudio para Jogos', body:'Sons e músicas têm alta demanda e baixa concorrência. Freesound.org para referência, Audacity para criar.' },
      { icon:'🖼️', title:'Arte 2D', body:'Sprites, tilesets e UI kits em pixel art ou vector vendem bem. Aseprite para pixel art.' },
      { icon:'💰', title:'Receita Passiva', body:'Asset Store da Unity paga mensalmente. Um pack popular pode gerar renda por anos sem atualização.' },
      { icon:'📦', title:'Pack Temático', body:'Exemplo: "RPG Forest Pack" com 50 árvores, 10 pedras, 5 baús. Mais valor que itens separados.' },
    ],
    next:['jogos','3d','conteudo'],
    topics:[
      'Personagens e monstros','Armas e veículos','Ambientes e tiles',
      'Efeitos de partículas','Trilhas sonoras e SFX','Texturas e materiais',
      'Shaders personalizados','Packs temáticos','Como precificar assets',
    ]
  },
  {
    id:'conteudo', emoji:'🎥', name:'Criação de Conteúdo',
    desc:'YouTube, TikTok, podcast e como monetizar sua audiência.',
    monetize:'AdSense, patrocínio, afiliados, produtos e cursos.',
    lead:'Conteúdo é o ativo mais poderoso da era digital. Um canal, podcast ou perfil bem posicionado se transforma em negócio com múltiplas fontes de receita — e o conteúdo antigo continua trabalhando por você.',
    tags:['Audiência','Passivo','Marca Pessoal'],
    roadmap:[
      { n:'1', label:'Nicho', word:'Posicionar', desc:'Defina o tema, o público e o diferencial. Nicho específico cresce mais rápido.' },
      { n:'2', label:'Consistência', word:'Publicar', desc:'Frequência importa mais que perfeição. 1 vídeo/semana consistente bate 1 por mês perfeito.' },
      { n:'3', label:'Qualidade', word:'Melhorar', desc:'Áudio, iluminação, roteiro, edição — melhore um elemento por vez.' },
      { n:'4', label:'SEO', word:'Descoberta', desc:'Títulos, thumbnails, tags, descrição — YouTube e Google são buscadores.' },
      { n:'5', label:'Monetização', word:'Receita', desc:'AdSense (1k subs), afiliados, patrocínio, produtos próprios.' },
      { n:'6', label:'Escala', word:'Produto', desc:'Curso, mentoria, comunidade — o conteúdo é o funil, o produto é a receita real.' },
    ],
    resources:[
      { icon:'🎙️', title:'Equipamento Mínimo', body:'Microfone USB (Blue Yeti ou Razer Seiren Mini), iluminação Ring Light. Áudio > câmera.' },
      { icon:'✂️', title:'Edição de Vídeo', body:'DaVinci Resolve (gratuito e profissional), CapCut para mobile/reels rápidos.' },
      { icon:'📊', title:'Analytics', body:'YouTube Studio, TikTok Analytics — estude o que retém atenção e replique.' },
      { icon:'💡', title:'Monetização Diversificada', body:'Nunca dependa só de AdSense. Afiliados (Hotmart, Amazon), Patreon, produtos próprios.' },
    ],
    next:['marketing','newsletter'],
    topics:[
      'Estratégia de canal YouTube','TikTok e Reels','Instagram para criadores',
      'Twitch e live streaming','Podcast do zero','Storytelling','Edição de vídeo',
      'Crescimento de audiência','Monetização com patrocínio','Afiliados e comissões',
    ]
  },
  {
    id:'marketing', emoji:'📊', name:'Marketing Digital',
    desc:'Branding, tráfego e conversão para negócios digitais.',
    monetize:'Consultoria, gestão de tráfego e agência digital.',
    lead:'Marketing digital é a habilidade que faz produtos chegarem a pessoas. Tráfego pago, SEO, email marketing, branding — quem domina isso nunca falta clientes ou projetos.',
    tags:['Alta Demanda','Freelance','Agência'],
    roadmap:[
      { n:'1', label:'Base', word:'Fundamentos', desc:'Funil de marketing, persona, proposta de valor, jornada do cliente.' },
      { n:'2', label:'Tráfego', word:'Meta Ads', desc:'Facebook e Instagram Ads — maior alcance no Brasil com custo acessível.' },
      { n:'3', label:'Busca', word:'Google Ads', desc:'Intenção de compra. Usuário já quer o produto — capture-o.' },
      { n:'4', label:'Orgânico', word:'SEO', desc:'Tráfego gratuito e composto. Longo prazo mas altamente lucrativo.' },
      { n:'5', label:'Conversão', word:'CRO', desc:'Landing pages, A/B tests, copywriting que converte.' },
      { n:'6', label:'Negócio', word:'Agência', desc:'Gerenciar campanhas de clientes. Recorrência mensal de serviço.' },
    ],
    resources:[
      { icon:'🎯', title:'Meta Ads', body:'Biblioteca de Anúncios do Facebook para espionar concorrentes. Comece com R$30/dia para testar.' },
      { icon:'📝', title:'Copywriting', body:'A Bíblia do Copywriting (Joseph Sugarman). AIDA, PAS, storytelling — formatos que vendem.' },
      { icon:'📈', title:'Analytics', body:'Google Analytics 4, Meta Business Suite, Google Search Console — dados para decisões.' },
      { icon:'🏢', title:'Agência Solo', body:'Comece com 3 clientes de nicho (advocacia, clínica, e-commerce). Cobre R$1.500–3.000/cliente/mês.' },
    ],
    next:['conteudo','blogs'],
    topics:[
      'Branding e posicionamento','Copywriting','SEO On/Off Page','Google Ads',
      'Meta Ads (Facebook/Instagram)','Social Media Management',
      'CRO e testes A/B','Analytics e métricas','Email Marketing','Automação de marketing',
    ]
  },
  {
    id:'saas', emoji:'☁️', name:'SaaS',
    desc:'Criar software como serviço do MVP ao produto escalável.',
    monetize:'Assinaturas recorrentes, licenças e upsells.',
    lead:'SaaS é o modelo de negócio mais escalável da era digital. Uma assinatura mensal de 1.000 usuários a R$50 = R$50.000/mês recorrente. O produto trabalha 24h sem você.',
    tags:['Receita Recorrente','Escalável','Produto'],
    roadmap:[
      { n:'1', label:'Ideia', word:'Validar', desc:'Problema real, disposição para pagar, concorrência analisada. Não construa sem validar.' },
      { n:'2', label:'MVP', word:'Construir', desc:'Versão mínima que resolve o problema core. Rápido e feio é melhor que perfeito e demorado.' },
      { n:'3', label:'Usuários', word:'Primeiros 10', desc:'Encontre os primeiros usuários manualmente. LinkedIn, comunidades, fóruns.' },
      { n:'4', label:'Produto', word:'Iterar', desc:'Feedback constante. Construa o que os usuários pedem, não o que você acha bonito.' },
      { n:'5', label:'Receita', word:'Cobrar', desc:'Comece a cobrar cedo. Usuário que paga é cliente real, não só usuário.' },
      { n:'6', label:'Escala', word:'Crescer', desc:'Marketing de conteúdo, tráfego pago, partnerships, product-led growth.' },
    ],
    resources:[
      { icon:'🛠️', title:'Stack Recomendada', body:'Next.js + Supabase + Stripe + Vercel. Completo, barato e rápido de lançar.' },
      { icon:'💳', title:'Pagamentos', body:'Stripe (internacional), Hotmart/Kiwify (nacional). Configure antes de lançar.' },
      { icon:'📊', title:'Métricas SaaS', body:'MRR, Churn Rate, LTV, CAC, NPS — acompanhe semanalmente desde o dia 1.' },
      { icon:'💡', title:'Onde Achar Ideias', body:'Indie Hackers, Product Hunt, Reddit (busque "I wish there was a tool for"), seus próprios problemas.' },
    ],
    next:['programacao','web'],
    topics:[
      'Validação de ideia','MVP em 30 dias','Precificação SaaS','Funil de onboarding',
      'Churn e retenção','CRM próprio','Sistema financeiro','Plataforma educacional',
      'Ferramentas com IA','Escalabilidade e infra',
    ]
  },
  {
    id:'ecommerce', emoji:'🛒', name:'E-commerce',
    desc:'Do nicho à marca própria — a rota completa para vender online com margem real.',
    monetize:'Margem sobre produtos, upsells, recorrência e marca própria com fornecedor direto.',
    lead:'E-commerce não é abrir loja e esperar. É construir um sistema: cliente certo, oferta irrecusável, funil que converte, e operação que escala. Quem entende isso vende. Quem não entende, perde dinheiro em tráfego.',
    tags:['Produto Físico','Escalável','Margem Alta'],
    roadmap:[
      { n:'1', label:'Fundamento', word:'Escolher Modelo', desc:'Dropshipping (sem risco, margem baixa), Print on Demand (criativo), Marca Própria (mais margem, mais investimento), Afiliado (zero estoque, comissão). Cada modelo tem trade-off diferente — escolha com base na sua situação atual.' },
      { n:'2', label:'Mercado', word:'Starving Crowd', desc:'Hormozi: "Um hot dog ruim num jogo de futebol sem concorrência bate um produto excelente sem demanda." Valide que existe dor real, poder de compra e que o nicho é crescente. Evite mercados em declínio a qualquer custo.' },
      { n:'3', label:'Oferta', word:'Grand Slam Offer', desc:'Não venda produto — venda resultado. Empacote bônus, garantia, rapidez e facilidade. Quem tem oferta genérica compete por preço. Quem tem Grand Slam Offer vende a qualquer preço e ainda cresce mais rápido que a concorrência.' },
      { n:'4', label:'Loja', word:'Funil de Vendas', desc:'Site é brochura — funil é vendedor. Uma página com um objetivo. Sem menu, sem distração. Cada clique tem propósito. Brunson: "Uma mente confusa sempre diz não." Shopify + landing page convertem mais que catálogos.' },
      { n:'5', label:'Tráfego', word:'Comprar Atenção', desc:'Meta Ads para criar demanda, Google Shopping para capturar intenção. Comece com R$50/dia testando 3 criativos. Meça ROAS por criativo, desligue o que não converte em 72h, escale o vencedor com budget.' },
      { n:'6', label:'Conversão', word:'Maximizar por Visita', desc:'Aumento de preço médio sem mais tráfego: Order Bumps (adicionar ao carrinho), Upsells (oferta logo após compra), Cross-sells (produto complementar), e Email de recuperação de carrinho abandonado — 15–40% de recuperação.' },
      { n:'7', label:'Operação', word:'Sistema que Roda', desc:'E-Myth (Gerber): o negócio deve rodar sem você. Processos documentados, ERP (Bling, Tiny), frete automatizado (Melhor Envio, Frenet), SAC com roteiro. Operação fraca mata loja boa.' },
      { n:'8', label:'Escala', word:'Marca Própria', desc:'Com demanda validada, produza com fornecedor direto. Margem sobe de 20% para 60–70%. Label próprio, embalagem exclusiva, identidade. É aqui que o e-commerce vira patrimônio real.' },
    ],
    resources:[
      { icon:'🎯', title:'Modelos de Negócio com Margem Real', body:'Dropshipping: 10–25% de margem, nenhum estoque. Print on Demand: 20–40%, criativo puro. Afiliados: 20–60% de comissão, zero produto. Marca própria: 50–75% de margem, requer capital. Escolha pelo momento da sua vida, não pelo "melhor".' },
      { icon:'📦', title:'Fornecedores Testados', body:'BR: Bling ERP + Melhor Envio. Dropshipping BR: Dsers, CJ Dropshipping, Spocket, Aliexpress. Print: Printful, Printify, Gocase (BR). Marca própria: Alibaba (p/ importar) ou atacadistas nacionais via WhatsApp Business.' },
      { icon:'🏗️', title:'Stack Técnico para Começar', body:'Shopify (R$99/mês, melhor ecossistema) ou Nuvemshop (BR, mais simples). Pixel do Meta + Google Tag Manager + Hotjar (mapas de calor). Email: Klaviyo (melhor p/ e-commerce) ou Mailchimp. Analytics: GA4 + Shopify Reports.' },
      { icon:'💡', title:'Ogilvy: O Produto É o Herói', body:'"A maioria das campanhas publicitárias são muito complicadas... tente fazer com que cada anúncio seja uma história bem contada do seu produto." No e-commerce: foto de produto profissional, descrição que descreve a transformação, não o objeto. O cliente não compra a caneca, compra o café que toma de manhã.' },
      { icon:'🧠', title:'Cialdini: Os 7 Gatilhos para E-commerce', body:'1) Reciprocidade: amostra grátis, conteúdo de valor antes de pedir compra. 2) Compromisso: quiz, lista de desejo, cadastro. 3) Prova social: reviews reais, UGC, número de vendidos. 4) Autoridade: mídia, especialistas, certificações. 5) Afeição: storytelling da marca. 6) Escassez: estoque limitado real. 7) Unidade: comunidade de clientes.' },
      { icon:'📊', title:'Métricas que Importam', body:'CAC (Custo por Cliente) < LTV/3. ROAS mínimo 3x para escalar. Taxa de conversão: 1–3% é normal, +4% é excelente. Taxa de abandono de carrinho: 70–80% é normal — recupere por email e remarketing. Ticket médio: aumente por bundling e upsell antes de buscar mais clientes.' },
    ],
    next:['marketing','blogs'],
    topics:[
      'Fundamentos e mentalidade','Dropshipping nacional e internacional',
      'Print on Demand','Afiliados para e-commerce','Marca própria',
      'Escolha de produtos e validação','Pesquisa de mercado e nicho',
      'Fornecedores nacionais e importação','Branding e identidade visual',
      'Copywriting para páginas de produto','Páginas de venda que convertem',
      'Tráfego pago (Meta e Google Ads)','SEO para e-commerce',
      'Email marketing e automação','Otimização de conversão (CRO)',
      'Métricas e KPIs essenciais','Automação e operação','Escala e marca própria',
      'Estudos de caso reais','Erros fatais e como evitar','Biblioteca de referências',
    ]
  },
  {
    id:'freelance', emoji:'👨‍💻', name:'Freelance',
    desc:'Vender serviços e construir uma carreira independente.',
    monetize:'Projetos por demanda, contratos recorrentes e retainer.',
    lead:'Freelance é a forma mais rápida de transformar uma habilidade em renda. Sem produto, sem estoque, sem sócio — você vende seu trabalho diretamente para quem precisa.',
    tags:['Início Rápido','Flexível','Qualquer Skill'],
    roadmap:[
      { n:'1', label:'Skill', word:'Definir', desc:'Escolha uma habilidade vendável: design, código, marketing, escrita, IA.' },
      { n:'2', label:'Portfolio', word:'Mostrar', desc:'3–5 projetos mesmo que gratuitos ou fictícios. Portfólio > currículo.' },
      { n:'3', label:'Prospecção', word:'Encontrar', desc:'LinkedIn, grupos, indicação, Workana, 99Freelas. Ativo sempre.' },
      { n:'4', label:'Proposta', word:'Fechar', desc:'Proposta clara, prazo definido, contrato simples, 50% adiantado.' },
      { n:'5', label:'Entrega', word:'Executar', desc:'Prazo sagrado. Qualidade acima do esperado. Peça avaliação.' },
      { n:'6', label:'Recorrência', word:'Retainer', desc:'Cliente fixo mensal: R$2.000–5.000/mês por serviço recorrente.' },
    ],
    resources:[
      { icon:'💼', title:'Plataformas', body:'Workana e 99Freelas (nacional), Upwork e Fiverr (internacional). Comece nacional para feedback rápido.' },
      { icon:'📝', title:'Proposta Vencedora', body:'Mostre que entende o problema, proponha solução específica, apresente portfólio relevante.' },
      { icon:'💰', title:'Precificação', body:'Não cobre por hora — cobre por valor entregue. Projeto de R$5.000 feito em 10h = R$500/h.' },
      { icon:'🔄', title:'Retainer', body:'Ofereça pacote mensal após o projeto: manutenção, relatório, suporte. Receita previsível.' },
    ],
    next:['marketing','saas'],
    topics:[
      'Encontrar os primeiros clientes','Portfólio profissional','Precificação de serviços',
      'Contratos e propostas','Freelance de programação','Freelance de design',
      'Freelance de marketing','Freelance de IA','Upwork e Workana',
    ]
  },
  {
    id:'mercados', emoji:'🔗', name:'Mercados Digitais',
    desc:'Afiliados, SEO e tráfego orgânico — renda sem produto próprio.',
    monetize:'Comissões de afiliado, CPA, CPL, revenue share e SEO orgânico.',
    lead:'Mercados Digitais é o ecossistema onde você ganha dinheiro promovendo produtos de outros e dominando buscas orgânicas. Sem estoque, sem suporte, sem criação de produto — apenas o link certo para a audiência certa no momento certo.',
    tags:['Baixo Custo Inicial','Passivo','Escalável'],
    roadmap:[
      { n:'1', label:'Nicho', word:'Escolher Mercado', desc:'Pribyl: "Combine paixão com demanda de compra. Nichos evergreen (saúde, finanças, relacionamento, hobbies) resistem a crises e geram comissões por anos."' },
      { n:'2', label:'Plataforma', word:'Escolher Rede', desc:'Hotmart, Eduzz, Monetizze (Brasil), ClickBank, Amazon Associates, CJ Affiliate (global). Comece com 1 plataforma, domine antes de diversificar.' },
      { n:'3', label:'SEO', word:'Ranquear', desc:'Clarke: "SEO é o único canal de tráfego que cresce enquanto você dorme. Um artigo bem ranqueado gera cliques e comissões por anos sem custo adicional."' },
      { n:'4', label:'Conteúdo', word:'Publicar', desc:'Reviews, comparativos, listas "melhores X para Y" e artigos de problema/solução convertem visitantes em compradores. Quantidade + qualidade = domínio do nicho.' },
      { n:'5', label:'Monetização', word:'Converter', desc:'Links de afiliado estratégicos no corpo do artigo, tabelas de comparação, CTAs contextuais e email list integrada multiplicam comissões sem mais tráfego.' },
      { n:'6', label:'Escala', word:'Diversificar', desc:'Diversifique programas, nichos relacionados, canais (YouTube, email, redes) e explore produtos recorrentes para renda mensal previsível.' },
    ],
    resources:[
      { icon:'🔗', title:'Hotmart / Eduzz / Monetizze', body:'Principais plataformas brasileiras. Cursos, infoprodutos e assinaturas com comissões de 20–70%. Aprovação imediata na maioria dos produtos.' },
      { icon:'🌎', title:'Amazon Associates + ClickBank', body:'Amazon: comissões menores (1–10%) mas conversão altíssima. ClickBank: produtos digitais com 50–75% de comissão e histórico de pagamentos impecável.' },
      { icon:'📊', title:'Google Search Console + Ahrefs', body:'Search Console é gratuito e essencial — mostra quais buscas geram cliques. Ahrefs e Semrush para pesquisa de palavras-chave e análise de concorrência.' },
      { icon:'✍️', title:'WordPress + Rank Math', body:'A dupla padrão para blogs de afiliado. WordPress dá flexibilidade total. Rank Math otimiza cada artigo para SEO sem complexidade técnica.' },
    ],
  },
  {
    id:'blogs', emoji:'📝', name:'Blogs e SEO',
    desc:'Tráfego orgânico, autoridade e monetização via busca.',
    monetize:'AdSense, afiliados, lead gen e produtos próprios.',
    lead:'Um blog bem posicionado é uma máquina de tráfego gratuito que trabalha 24h. Artigos bem otimizados para SEO continuam trazendo visitantes por anos após publicados.',
    tags:['Orgânico','Passivo','Longo Prazo'],
    roadmap:[
      { n:'1', label:'Nicho', word:'Posicionar', desc:'Nicho específico ranqueia mais rápido. "Finanças" é difícil. "Investimentos para CLT" é viável.' },
      { n:'2', label:'Palavras', word:'Keyword Research', desc:'Ahrefs, Semrush, Google Search Console — encontre buscas com volume e baixa concorrência.' },
      { n:'3', label:'Conteúdo', word:'Escrever', desc:'Artigos longos (2.000+ palavras), E-E-A-T, responda a pergunta melhor que qualquer concorrente.' },
      { n:'4', label:'Técnico', word:'On-Page', desc:'Título, URL, H1/H2, imagens otimizadas, velocidade. WordPress + Rank Math.' },
      { n:'5', label:'Autoridade', word:'Backlinks', desc:'Guest posts, menções, parcerias. Links de sites relevantes elevam ranking.' },
      { n:'6', label:'Receita', word:'Monetizar', desc:'AdSense (volume), afiliados (conversão), lead gen (B2B), produto próprio (margem).' },
    ],
    resources:[
      { icon:'🔧', title:'Ferramentas SEO', body:'Google Search Console (gratuito), Ahrefs ou Semrush (pago), Ubersuggest (freemium).' },
      { icon:'🏃', title:'Core Web Vitals', body:'PageSpeed Insights. Blog lento perde ranking. Hostinger ou Cloudways para boa performance.' },
      { icon:'💰', title:'Afiliados', body:'Amazon Associates, Hotmart, Monetizze, Lomadee. Artigos de "melhor X" convertem muito bem.' },
      { icon:'📊', title:'Programmatic SEO', body:'Gerar centenas de páginas com template + dados. Poderoso para nichos com muita variação.' },
    ],
    next:['newsletter','marketing'],
    topics:[
      'Keyword Research','SEO On Page','SEO Off Page e link building',
      'SEO Técnico','Programmatic SEO','Conteúdo de pillar e cluster',
      'Guest posting','Core Web Vitals','Analytics e GSC',
    ]
  },
  {
    id:'newsletter', emoji:'📧', name:'Newsletter',
    desc:'Construir e monetizar uma lista de emails fiel.',
    monetize:'Patrocínio, produtos próprios e upsell de serviços.',
    lead:'Email é o canal com maior taxa de conversão da internet. Uma lista de 10.000 assinantes engajados vale mais que 100.000 seguidores em redes sociais — é um ativo que você controla.',
    tags:['Audiência Própria','Alta Conversão','Recorrente'],
    roadmap:[
      { n:'1', label:'Plataforma', word:'Escolher', desc:'Beehiiv (gratuito até 2.500), Substack (integrado), ConvertKit (automação).' },
      { n:'2', label:'Atração', word:'Lead Magnet', desc:'eBook, template, mini-curso, checklist — algo valioso em troca do email.' },
      { n:'3', label:'Formato', word:'Frequência', desc:'Semanal é o ideal. Defina formato fixo: curadoria, análise, tutoriais.' },
      { n:'4', label:'Crescimento', word:'Lista', desc:'Cross-promotion, redes sociais, SEO, ads para captação. Orgânico é mais fiel.' },
      { n:'5', label:'Engajamento', word:'Reter', desc:'Open rate acima de 40% é excelente. Segmente, personalize, peça resposta.' },
      { n:'6', label:'Receita', word:'Monetizar', desc:'Patrocínio (R$500–5k por edição), newsletter paga, produto para lista.' },
    ],
    resources:[
      { icon:'🐝', title:'Beehiiv', body:'Melhor plataforma gratuita em 2025. Analytics detalhado, ads integrado, boost para crescer.' },
      { icon:'📊', title:'Métricas', body:'Open Rate (meta: 40%+), Click Rate (meta: 5%+), Churn (meta: <2%/mês).' },
      { icon:'💡', title:'Lead Magnet', body:'Quanto mais específico e acionável, melhor. "50 Prompts de IA para Marketing" > "Guia de IA".' },
      { icon:'💰', title:'Patrocínio', body:'Com 5.000+ assinantes engajados, marcas pagam R$500–2.000 por menção. Beehiiv Ads automatiza.' },
    ],
    next:['blogs','conteudo','marketing'],
    topics:[
      'Escolher uma plataforma (Beehiiv, Substack)','Crescimento orgânico da lista',
      'Frequência e formato ideal','Newsletters pagas','Captação por lead magnet',
      'Segmentação de audiência','Patrocínio e publicidade',
    ]
  },
  {
    id:'comunidades', emoji:'👥', name:'Comunidades',
    desc:'Discord, fóruns e memberships como produto.',
    monetize:'Membership pago, eventos e conteúdo premium exclusivo.',
    lead:'Comunidades são o negócio mais resiliente da internet. Pessoas pagam para pertencer, aprender e se conectar. Um Discord bem estruturado pode gerar renda recorrente significativa.',
    tags:['Recorrente','Relacionamento','Pertencimento'],
    roadmap:[
      { n:'1', label:'Tema', word:'Nicho', desc:'Quanto mais específico o nicho, mais disposto o membro está a pagar.' },
      { n:'2', label:'Plataforma', word:'Estrutura', desc:'Discord (gratuito), Circle (profissional), Hotmart Sparkle (BR).' },
      { n:'3', label:'Conteúdo', word:'Valor', desc:'Lives semanais, materiais exclusivos, mentoria em grupo — razão para pagar.' },
      { n:'4', label:'Crescimento', word:'Aquisição', desc:'Comunidade gratuita como funil para a paga. Conteúdo nas redes como aquisição.' },
      { n:'5', label:'Retenção', word:'Engajamento', desc:'Desafios, rankings, badges, eventos. Comunidade sem atividade vira cemitério.' },
      { n:'6', label:'Escalada', word:'Parceiros', desc:'Co-criar com membros ativos, parcerias externas, eventos presenciais.' },
    ],
    resources:[
      { icon:'💬', title:'Discord Setup', body:'Canais organizados por tópico, bots de boas-vindas, MEE6 para gamificação, cargos por nível.' },
      { icon:'🎯', title:'Circle', body:'Plataforma profissional para comunidades pagas. Integra cursos, eventos, posts. Mais sério que Discord.' },
      { icon:'💰', title:'Pricing', body:'R$50–300/mês por membro dependendo do nicho e valor entregue. Comece baixo e suba com valor.' },
      { icon:'📅', title:'Calendário', body:'Live toda semana, conteúdo toda semana, evento mensal. Previsibilidade retém membros.' },
    ],
    next:['conteudo','newsletter'],
    topics:[
      'Estrutura de Discord lucrativa','Fóruns e plataformas','Regras e moderação',
      'Engajamento e retenção','Memberships pagos','Conteúdo exclusivo',
      'Eventos online e workshops','Parcerias dentro da comunidade',
    ]
  },
  {
    id:'ativos', emoji:'🏗️', name:'Criação de Ativos Digitais',
    desc:'A diferença entre trocar tempo por dinheiro e construir riqueza.',
    monetize:'Ativos que geram renda enquanto você dorme.',
    lead:'Um ativo digital é qualquer coisa que gera renda sem sua presença constante. É a diferença fundamental entre trabalhar por dinheiro e ter o dinheiro trabalhando por você.',
    tags:['Renda Passiva','Liberdade','Longo Prazo'],
    roadmap:[
      { n:'1', label:'Conceito', word:'Entender', desc:'Ativo digital = algo que gera renda repetida com esforço pontual de criação.' },
      { n:'2', label:'Escolha', word:'Qual Ativo', desc:'Conteúdo (blog/YouTube), software (SaaS/app), conhecimento (curso), comunidade.' },
      { n:'3', label:'Construção', word:'Criar', desc:'Investir tempo/dinheiro inicial para criar o ativo com qualidade.' },
      { n:'4', label:'Distribuição', word:'Alcançar', desc:'SEO, tráfego pago, social — o ativo precisa ser encontrado para gerar renda.' },
      { n:'5', label:'Otimização', word:'Melhorar', desc:'Analisar o que funciona, melhorar, escalar o que converte.' },
      { n:'6', label:'Portfólio', word:'Multiplicar', desc:'Múltiplos ativos = múltiplas fontes de renda passiva.' },
    ],
    resources:[
      { icon:'📊', title:'Tipos de Ativos', body:'Blog monetizado, canal YouTube, SaaS, curso online, comunidade paga, app, plugin, template.' },
      { icon:'⚡', title:'Melhor Primeiro Ativo', body:'Depende da sua habilidade: escritor → blog. Dev → SaaS ou plugin. Especialista → curso.' },
      { icon:'🔄', title:'Renda Passiva Real', desc:'Passivo não é zero esforço — é esforço desacoplado do tempo. Você cria uma vez, recebe várias.' },
      { icon:'📈', title:'Compounding Digital', body:'Ativos digitais crescem com o tempo: SEO aumenta, catálogo de cursos cresce, SaaS acumula usuários.' },
    ],
    next:['saas','blogs'],
    topics:[
      'O que é um ativo digital','Sites monetizados','Blogs e portais de nicho',
      'Apps independentes','Jogos indie','SaaS solo','Cursos evergreen',
      'Comunidades pagas','Assets digitais','Ferramentas e plugins',
    ]
  },
  {
    id:'especulativos', emoji:'⚠️', name:'Mercados Especulativos',
    desc:'Conteúdo educacional. Alto risco, não recomendado para iniciantes.',
    monetize:null,
    lead:'Este portal existe para educar, não para incentivar. Mercados especulativos destroem o patrimônio de 90%+ dos participantes. Entender os mecanismos é diferente de participar deles.',
    tags:['Alto Risco','Educacional','Não Recomendado Iniciante'],
    roadmap:[
      { n:'1', label:'Alerta', word:'Entender o Risco', desc:'90%+ perde dinheiro. Isso não é pessimismo — são dados de reguladores.' },
      { n:'2', label:'Estudo', word:'Fundamentos', desc:'Análise técnica básica, order book, liquidez — sem isso, você está jogando.' },
      { n:'3', label:'Gestão', word:'Risco', desc:'Stop loss, position sizing, nunca usar dinheiro que precisa. Regras antes de trades.' },
      { n:'4', label:'Psicologia', word:'Emoções', desc:'FOMO, revenge trade, overconfidence — os maiores inimigos do trader.' },
      { n:'5', label:'Realidade', word:'Estatísticas', desc:'Leia relatórios da CVM: a maioria dos day traders perde consistentemente.' },
      { n:'6', label:'Alternativa', word:'Produção', desc:'Crie um produto, construa um negócio — retorno maior com risco controlado.' },
    ],
    resources:[
      { icon:'📊', title:'Day Trade', body:'B3 divulga: 97% dos day traders perdem dinheiro no primeiro ano. O mercado é um jogo de soma zero.' },
      { icon:'⚡', title:'Alavancagem', body:'Alavancagem amplifica ganhos E perdas. Uma posição alavancada pode liquidar sua conta em minutos.' },
      { icon:'₿', title:'Memecoins', body:'Tokens sem utilidade real, criados para manipulação. Se está no TikTok, os criadores já estão saindo.' },
      { icon:'🎓', title:'O Que Estudar', body:'Se quiser aprender, leia: "Flash Boys" (Michael Lewis), "Reminiscências de um Operador" (Edwin Lefèvre).' },
    ],
    next:['investimentos','cripto','financas'],
    topics:[
      'Day Trade: o que é e por que 90% perde','Análise técnica básica','Forex',
      'Opções e derivativos','Memecoins e risco extremo','Alavancagem e liquidação',
      'Gestão de risco especulativo','Por que diversificar é sempre melhor',
    ]
  },
  {
    id:'impressao3d', emoji:'🖨️', name:'Impressão 3D',
    desc:'Do modelo STL ao produto físico vendável.',
    monetize:'Venda de STLs, produtos físicos e produção sob demanda.',
    lead:'Impressão 3D é a convergência entre digital e físico. Você pode vender arquivos digitais (STLs) para impressão ou produzir e vender fisicamente — com margens excelentes em nichos certos.',
    tags:['Físico e Digital','Nicho','Maker'],
    roadmap:[
      { n:'1', label:'Hardware', word:'Impressora', desc:'FDM (Ender 3, Bambu Lab) para plástico. Resina (Elegoo Saturn) para detalhes finos.' },
      { n:'2', label:'Software', word:'Fatiamento', desc:'Cura (FDM), Chitubox (resina). Configurar suportes, temperatura, velocidade.' },
      { n:'3', label:'Modelagem', word:'Criar', desc:'Blender para orgânicos, Fusion 360 para mecânicos. Ou comprar modelos prontos.' },
      { n:'4', label:'Nicho', word:'Especializar', desc:'Miniaturas RPG, peças para cosplay, customização de mesa, acessórios técnicos.' },
      { n:'5', label:'STLs', word:'Vender Digital', desc:'Cults3D, MyMiniFactory, Printables, Patreon para criadores de miniaturas.' },
      { n:'6', label:'Físico', word:'Produção', desc:'Etsy, Elo7, MercadoLivre — vender o produto impresso sob demanda.' },
    ],
    resources:[
      { icon:'🖨️', title:'Bambu Lab', body:'Melhor relação custo-benefício para FDM em 2025. Velocidade e facilidade superiores à Ender 3.' },
      { icon:'🎲', title:'Miniaturas RPG', body:'Nicho enorme e fiel. Patreon com miniaturas mensais pode gerar R$5.000–20.000/mês para bons artistas.' },
      { icon:'💻', title:'Fusion 360', body:'Gratuito para makers e estudantes. Melhor para peças funcionais com encaixes precisos.' },
      { icon:'🌐', title:'Cults3D', body:'Principal marketplace de STLs. Comissão de 20%. Bons modelos de nicho vendem anos.' },
    ],
    next:['3d','assets','ecommerce'],
    topics:[
      'Impressoras FDM e Resina','Softwares de fatiamento','Modelagem para impressão',
      'Miniaturas para RPG e jogos','Produtos customizados','Venda de arquivos STL',
      'Produção sob demanda','Revendas e marketplace',
    ]
  },
  {
    id:'sistemas', emoji:'🧪', name:'Sistemas',
    desc:'Sistemas de prática para o que você estuda: testar, registrar e medir.',
    monetize: null,
    lead:'Onde o que você estuda vira prática.',
    tags:['Laboratório','Diário','Estatística'],
    topics:['Opções binárias e mercado financeiro']
  },
  {
    id:'estrategia', emoji:'📓', name:'Central de Estratégia',
    desc:'Um sistema único: registros, calendário, estatísticas, notas, aprendizados e ideias ligados aos seus estudos.',
    monetize: null,
    lead:'Registros, calendário, estatísticas, anotações, aprendizados e ideias conectados entre si e aos estudos do site.',
    tags:['Calendário','Estatísticas','Ideias','Busca Ctrl K'],
    topics:[
      'Contexto global por sistema','Calendário de resultados','Registros de acertos e erros','Estatísticas e curva de resultado',
      'Anotações e aprendizados','Quadro de ideias','Busca em tudo (Ctrl K)','Backup dos dados',
    ]
  }
];
