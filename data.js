// ============================================================================
// Advog.IA Segurança — Base de Dados Oficial
// Autor: Idarlan Rogerio Dias Magalhaes (AI Security Engineer)
// Regra: Somente dados oficiais da frente de segurança do projeto Advog.IA.
// Para atualizar o site, edite este arquivo e publique (git push).
// ============================================================================

const SITE_META = {
  author: "Idarlan Rogerio Dias Magalhaes",
  role: "AI Security Engineer",
  project: "Advog.IA (LexMind)",
  institution: "Residência SiDi / PECE Poli-USP",
  front: "Camada Anticorrupção & Segurança",
  date: "11/12/2026",
  scopeTags: ["ACL", "Anti-Prompt-Injection", "PII/LGPD", "LexML", "Groundedness ≥96%"]
};

const PILLARS = [
  {
    code: "a",
    title: "Guardrails anti-prompt-injection na ACL",
    tag: "ACL · CARD-07",
    description:
      "Blindagem da Camada Anticorrupção (ACL) contra tentativas de prompt injection direto (via chat) e indireto (instruções maliciosas ocultas em PDFs de autos), operando em modo fail-closed: se o guardrail não validar, bloqueia e explica."
  },
  {
    code: "b",
    title: "Anonimização de PII conforme LGPD e Rec. 01/2024 OAB",
    tag: "LGPD · OAB",
    description:
      "Detecção e mascaramento local de dados pessoais e sensíveis com tokens ([CPF_1], [CNJ_1]), proteção de menores e processos em segredo de justiça, garantindo aderência à LGPD e à Recomendação 01/2024 da OAB."
  },
  {
    code: "c",
    title: "Scraper LexML com validação de URN",
    tag: "LexML · URN",
    description:
      "Coleta e verificação de jurisprudência real no portal LexML com validação de URN oficial antes da incorporação em minutas, evitando citação de precedentes inexistentes ou inventados."
  },
  {
    code: "d",
    title: "Groundedness ≥96% com avaliação automatizada",
    tag: "QA · CARD-08",
    description:
      "Ancoragem verificável das respostas nos autos com citação exata de folha [Fls.] e suíte automatizada de avaliação para assegurar meta de groundedness ≥96%."
  }
];

const DELIVERABLES = [
  {
    id: "CARD-07",
    type: "Card",
    status: "Em Execução",
    urgency: "Urgente",
    title: "Blindar a ACL contra prompt injection e vazamento de PII",
    owner: "Idarlan Rogerio Dias Magalhaes",
    description:
      "Implementar e validar guardrails de entrada e saída na Camada Anticorrupção (ACL) com suíte de testes de prompt injection direto e indireto via PDF e zero exposição de PII."
  },
  {
    id: "CARD-08",
    type: "Card",
    status: "Ready",
    urgency: "Planejado",
    title: "Automatizar suíte de avaliação de groundedness ≥96%",
    owner: "Idarlan Rogerio Dias Magalhaes",
    description:
      "Estruturar avaliação automatizada de fidelidade probatória (groundedness ≥96%) com verificação de ancoragem nos autos e citação exata de folha [Fls.]."
  },
  {
    id: "ÉPICO 3",
    type: "Épico",
    status: "Ativo",
    urgency: "Estruturante",
    title: "Governança & Segurança",
    owner: "Frente Camada Anticorrupção & Segurança",
    description:
      "Épico que concentra requisitos de segurança, proteção de dados (LGPD), conformidade OAB, auditoria, isolamento multi-tenant e controles da ACL no Advog.IA."
  }
];

const GATES = [
  {
    name: "Code Review & Auditoria ACL",
    owners: "Co-dono: Idarlan & Antonio Daniel",
    criteria: [
      "Código revisado",
      "Rodando em Docker",
      "Zero exposição de PII",
      "Bloqueio de prompt injection"
    ]
  },
  {
    name: "QA Forense & Homologação OAB",
    owners: "Interface: Eduarda & Lucas",
    criteria: [
      "Groundedness ≥96%",
      "Latência <4s",
      "Página exata [Fls.]"
    ]
  }
];

const TOP_FIVE = [
  {
    rank: "01",
    title: "Subprocessadores do LLM",
    detail: "Resolver a contradição local × nuvem — definir explicitamente o que sai, retenção, treinamento, DPA e residência de dados.",
    doc: "DESK RESEARCH (19/10)"
  },
  {
    rank: "02",
    title: "Critérios de aceite do CARD-07",
    detail: "Suíte de prompt injection direto e via PDF, casos de vazamento de PII e definição de pronto da ACL.",
    doc: "SCRUMBAN + ARQUITETURA DDD"
  },
  {
    rank: "03",
    title: "Isolamento multi-tenant",
    detail: "RBAC e separação entre bancas no pgvector, com teste de acesso cruzado entre escritórios.",
    doc: "SCRUMBAN + ARQUITETURA DDD"
  },
  {
    rank: "04",
    title: "Logs de auditoria",
    detail: "Registrar quem acessou qual processo e o que foi enviado ao LLM, com retenção definida.",
    doc: "SCRUMBAN + ARQUITETURA DDD"
  },
  {
    rank: "05",
    title: "Quarentena do PDF + exclusão de sessão comprovável",
    detail: "Validação, antivírus e detecção de instrução escondida antes da indexação, além de exclusão comprovável de vetores e arquivos.",
    doc: "JORNADA FELIZ (16/11)"
  }
];

// ============================================================================
// AS 57 PROPOSTAS OFICIAIS (14 DOCUMENTAÇÕES) — NÃO ALTERAR TÍTULOS,
// DESCRIÇÕES NEM PRIORIDADES.
// ============================================================================
const PROPOSAL_DOCS = [
  {
    id: "planejamento-inicial",
    name: "PLANEJAMENTO INICIAL",
    shortName: "Planejamento Inicial",
    items: [
      {
        priority: "Alta",
        title: "Modelo de ameaças inicial",
        description: "mapear ativos, dados sensíveis, atores de ameaça e superfícies (upload, LLM, scraper, WhatsApp)"
      },
      {
        priority: "Alta",
        title: "Critérios de segurança mensuráveis",
        description: "além de groundedness ≥96%, metas testáveis de vazamento de PII, bloqueio de injection e tempo de exclusão de sessão"
      },
      {
        priority: "Média",
        title: "RACI de segurança",
        description: "quem responde por ACL, autenticação/infra, dados/RAG e incidentes"
      },
      {
        priority: "Média",
        title: "Lista de dados proibidos",
        description: "o que nunca entra ou nunca sai para terceiros (segredo de justiça, menores, saúde)"
      }
    ]
  },
  {
    id: "modelos-mentais",
    name: "MODELOS MENTAIS (07/10)",
    shortName: "Modelos Mentais (07/10)",
    items: [
      {
        priority: "Alta",
        title: "Busca sem vazamento",
        description: "expansão semântica não pode registrar termos sigilosos em logs nem sugerir termos de outros casos"
      },
      {
        priority: "Alta",
        title: "Erro seguro (fail closed)",
        description: "se o guardrail não validar, bloquear e explicar, nunca responder sem proteção"
      },
      {
        priority: "Média",
        title: "Autosave com transparência",
        description: "mostrar o que foi salvo, onde, por quanto tempo e como excluir"
      },
      {
        priority: "Média",
        title: "Feedback de mascaramento",
        description: "usuário vê que o PII foi mascarado antes do envio ao LLM"
      }
    ]
  },
  {
    id: "entrevistas",
    name: "ENTREVISTAS (13/10)",
    shortName: "Entrevistas (13/10)",
    items: [
      {
        priority: "Alta",
        title: "Perguntas sobre Shadow AI sem culpa",
        description: "entender por que usam IA genérica hoje para desenhar a alternativa segura"
      },
      {
        priority: "Alta",
        title: "Consentimento e retenção",
        description: "gravação/transcrição com consentimento registrado, prazo e controle de acesso"
      },
      {
        priority: "Média",
        title: "Anonimização das transcrições antes da análise compartilhada",
        description: ""
      },
      {
        priority: "Média",
        title: "Fluxo real de compartilhamento",
        description: "como os autos circulam hoje (e-mail, WhatsApp, nuvem pessoal)"
      }
    ]
  },
  {
    id: "questionarios",
    name: "QUESTIONÁRIOS (15/10)",
    shortName: "Questionários (15/10)",
    items: [
      {
        priority: "Alta",
        title: "Minimização de dados",
        description: "revisar o Q01–Q16 para não coletar identificador desnecessário"
      },
      {
        priority: "Alta",
        title: "Canal seguro de respostas",
        description: "onde ficam, quem acessa e por quanto tempo, antes da Fase 2"
      },
      {
        priority: "Média",
        title: "Consentimento LGPD versionado, com canal de revogação/exclusão",
        description: ""
      },
      {
        priority: "Baixa",
        title: "Teste de compreensão das perguntas de segurança/sigilo",
        description: ""
      }
    ]
  },
  {
    id: "desk-research",
    name: "DESK RESEARCH (19/10)",
    shortName: "Desk Research (19/10)",
    items: [
      {
        priority: "Alta",
        title: "Matriz regulatória viva",
        description: "LGPD, OAB nov/2024, PL 2338/2023 e segredo de justiça, com fonte e data de revisão"
      },
      {
        priority: "Alta",
        title: "Catálogo de ameaças de IA jurídica",
        description: "alucinação sancionada, injection via documento, Shadow AI, subprocessador"
      },
      {
        priority: "Alta",
        title: "Subprocessadores do LLM",
        description: "o que o provedor recebe, retenção, treinamento, residência e DPA"
      },
      {
        priority: "Média",
        title: "Evidência dos claims",
        description: "cada afirmação do pitch ligada a evidência ou marcada como meta"
      }
    ]
  },
  {
    id: "benchmarking",
    name: "BENCHMARKING (21/10)",
    shortName: "Benchmarking (21/10)",
    items: [
      {
        priority: "Alta",
        title: "Critérios de segurança comparáveis",
        description: "retenção, treinamento, DPA, residência, criptografia e certificações dos concorrentes"
      },
      {
        priority: "Média",
        title: 'Verificar claims "100% local" dos concorrentes de privacidade',
        description: ""
      },
      {
        priority: "Média",
        title: "Custo da segurança no preço",
        description: "quanto ACL, anonimização e auditoria custam por usuário nos planos de R$149/R$399"
      },
      {
        priority: "Baixa",
        title: "Matriz de confiança",
        description: "pontuar transparência, não só funcionalidade"
      }
    ]
  },
  {
    id: "pestel",
    name: "PESTEL (26/10)",
    shortName: "PESTEL (26/10)",
    items: [
      {
        priority: "Alta",
        title: "Plano de conformidade PL 2338/2023",
        description: "tratar como IA de alto risco desde já"
      },
      {
        priority: "Alta",
        title: "RIPD/DPIA inicial do fluxo de autos, antes do piloto com escritórios reais",
        description: ""
      },
      {
        priority: "Média",
        title: "Alternativa ao LLM em dólar, inclusive on-premise, para risco cambial e cliente que exige dado local",
        description: ""
      },
      {
        priority: "Baixa",
        title: "Retenção como pauta ESG",
        description: "exclusão e minimização como argumento ambiental e de custo"
      }
    ]
  },
  {
    id: "stakeholders",
    name: "STAKEHOLDERS (28/10)",
    shortName: "Stakeholders (28/10)",
    items: [
      {
        priority: "Alta",
        title: "Encarregado (DPO) e canal ANPD nomeados",
        description: ""
      },
      {
        priority: "Alta",
        title: "RACI de incidentes",
        description: "quem detecta, contém e comunica clientes e ANPD, com prazos"
      },
      {
        priority: "Média",
        title: "Programa anti-Shadow AI",
        description: "alternativa oficial tão fácil quanto o ChatGPT no celular"
      },
      {
        priority: "Média",
        title: "Fornecedores críticos e saída",
        description: "dependência de Gemini/LexML/nuvem com plano de troca"
      }
    ]
  },
  {
    id: "jtbd",
    name: "JTBD (03/11)",
    shortName: "JTBD (03/11)",
    items: [
      {
        priority: "Alta",
        title: "Job de segurança explícito",
        description: '"provar a origem de cada fato sem expor os autos"'
      },
      {
        priority: "Alta",
        title: "Selo do Auditor no fluxo",
        description: "verificação visível de URN antes da minuta"
      },
      {
        priority: "Média",
        title: "Métricas de confiança",
        description: "quanto o advogado verifica e onde relaxa a revisão"
      },
      {
        priority: "Média",
        title: "Testes adversariais com usuários",
        description: "documento malicioso e precedente falso"
      }
    ]
  },
  {
    id: "proto-persona",
    name: "PROTO-PERSONA E HIPÓTESES (05/11)",
    shortName: "Proto-Persona & Hipóteses (05/11)",
    items: [
      {
        priority: "Alta",
        title: "Hipótese de privacidade pagável",
        description: "testar se pagam mais por garantia de sigilo, e quanto"
      },
      {
        priority: "Alta",
        title: "Critérios de validação de segurança para cada hipótese crítica",
        description: ""
      },
      {
        priority: "Média",
        title: "Segmentar o Shadow AI",
        description: "quem usa, com que dados, o que faria migrar"
      },
      {
        priority: "Média",
        title: "Persona do comprador de risco",
        description: "o sócio como aprovador de segurança"
      }
    ]
  },
  {
    id: "scrumban-ddd",
    name: "SCRUMBAN + ARQUITETURA DDD",
    shortName: "Scrumban + Arquitetura DDD",
    items: [
      {
        priority: "Alta",
        title: "Critérios de aceite do CARD-07",
        description: "suíte de injection direto e indireto, casos de vazamento de PII, definição de pronto"
      },
      {
        priority: "Alta",
        title: "Card de isolamento multi-tenant no pgvector, com teste de acesso cruzado entre bancas",
        description: ""
      },
      {
        priority: "Alta",
        title: "Card de logs de auditoria com retenção definida",
        description: ""
      },
      {
        priority: "Média",
        title: "Prazos e gates com data, com gate ACL bloqueante para o piloto Beta",
        description: ""
      },
      {
        priority: "Média",
        title: "Fronteira de responsabilidades registrada",
        description: "JWT/Redis/Docker/segredos com dono de segurança nomeado, mesmo executados pelo Martony"
      }
    ]
  },
  {
    id: "scamper",
    name: "SCAMPER",
    shortName: "SCAMPER",
    items: [
      {
        priority: "Alta",
        title: "Tradutor + WhatsApp seguro",
        description: "consentimento, mascaramento, expiração e aviso de canal não sigiloso"
      },
      {
        priority: "Alta",
        title: "Extensão PJe/e-SAJ com permissão mínima e código auditável",
        description: ""
      },
      {
        priority: "Média",
        title: "Tokens mascarados reversíveis só com controle e registro de acesso",
        description: ""
      },
      {
        priority: "Média",
        title: "Score de Blindagem Probatória com metodologia auditável",
        description: ""
      }
    ]
  },
  {
    id: "jornada-feliz",
    name: "JORNADA FELIZ (16/11)",
    shortName: "Jornada Feliz (16/11)",
    items: [
      {
        priority: "Alta",
        title: "Quarentena do PDF",
        description: "validação, antivírus e detecção de instrução escondida antes da indexação"
      },
      {
        priority: "Alta",
        title: "Exclusão de sessão comprovável",
        description: "apagar vetores/arquivos e mostrar comprovante"
      },
      {
        priority: "Média",
        title: "Revisão humana registrada",
        description: "quem revisou, o que alterou e quando"
      },
      {
        priority: "Média",
        title: "Alertas sem conteúdo sigiloso",
        description: "notificação sem nome de cliente nem trecho dos autos"
      }
    ]
  },
  {
    id: "direcao-visual",
    name: "DIREÇÃO VISUAL E REFERÊNCIAS",
    shortName: "Direção Visual e Referências",
    items: [
      {
        priority: "Alta",
        title: "Selos de segurança honestos",
        description: 'só dizer "local" se for verdade no fluxo usado'
      },
      {
        priority: "Média",
        title: "Estados de bloqueio claros",
        description: "injection bloqueado, PII detectado, URN inválida"
      },
      {
        priority: "Média",
        title: "Revelar PII só por ação explícita, registrada em log",
        description: ""
      },
      {
        priority: "Baixa",
        title: "Acessibilidade dos alertas",
        description: "selo do Auditor também com texto/ícone, não só cor"
      }
    ]
  }
];

const RISKS = [
  {
    id: "R-01",
    severity: "Crítico",
    title: "Alucinação com sanção",
    detail: "Jurisprudência ou citações inventadas gerando punições judiciais e éticas — caso Mata v. Avianca, episódios no TJSP/TRT e condenações por litigância de má-fé."
  },
  {
    id: "R-02",
    severity: "Crítico",
    title: "Violação de sigilo/LGPD e segredo de justiça",
    detail: "Exposição indevida de autos sigilosos ou dados de clientes em desacordo com a LGPD, segredo de justiça e Rec. 01/2024 da OAB."
  },
  {
    id: "R-03",
    severity: "Crítico",
    title: "Envio a nuvem de terceiros",
    detail: "Contradição entre a promessa de operação 100% local e a chamada à API do Google Gemini na nuvem sem definição explícita de retenção, treinamento, DPA e residência de dados."
  },
  {
    id: "R-04",
    severity: "Crítico",
    title: "Prompt injection direto e indireto via PDF",
    detail: "Ataques via entrada direta do usuário ou instruções escondidas nos PDFs de até 150 MB capazes de burlar guardrails, alterar respostas ou exfiltrar informações."
  },
  {
    id: "R-05",
    severity: "Alto",
    title: "Dados sensíveis nos autos (saúde, família, bancários)",
    detail: "Processos judiciais concentram dados de saúde, direito de família, menores e extratos bancários que exigem proteção reforçada e mascaramento rigoroso."
  },
  {
    id: "R-06",
    severity: "Alto",
    title: "Shadow AI",
    detail: "Uso informal de IAs genéricas por advogados fora dos canais oficiais e sem governança, elevando o risco de vazamento de autos confidenciais."
  },
  {
    id: "R-07",
    severity: "Alto",
    title: "Dados sensíveis via WhatsApp",
    detail: "Compartilhamento de resumos, traduções ou trechos de processos por WhatsApp (canal não sigiloso) sem consentimento, mascaramento ou expiração."
  },
  {
    id: "R-08",
    severity: "Alto",
    title: "PL 2338/2023 (IA de alto risco no Judiciário)",
    detail: "Enquadramento regulatório de sistemas de IA ligados ao Judiciário como de alto risco, exigindo conformidade, governança e supervisão humana desde o início."
  },
  {
    id: "R-09",
    severity: "Médio",
    title: "Relaxamento da revisão humana",
    detail: "Excesso de confiança no co-piloto levando o advogado a reduzir a checagem crítica de folhas [Fls.], URNs e fundamentos antes de assinar a peça."
  },
  {
    id: "R-10",
    severity: "Médio",
    title: "Direitos autorais de peças geradas",
    detail: "Incertezas sobre autoria, originalidade e responsabilidade intelectual relacionadas a minutas e peças processuais produzidas com apoio de IA."
  }
];

const CHECKLIST_CLAIMED = [
  "RAG local com ChromaDB + PyMuPDF",
  "PDF restrito à sessão",
  "Mascaramento local com tokens [CPF_1]/[CNJ_1]",
  "Anonimização de menores e segredo de justiça",
  "Citações [Fls.] e URN LexML",
  "Human-in-the-loop obrigatório",
  "Termo de consentimento LGPD"
];

const CHECKLIST_GAPS = [
  "Criptografia e gestão de segredos",
  "RBAC/multi-tenancy",
  "MFA/SSO e rate limiting",
  "Logs de auditoria",
  "Retenção/exclusão, direitos do titular, bases legais, RIPD, DPO, resposta a incidentes e ANPD",
  "Validação de upload",
  "SSRF/limites do scraper",
  "SAST/DAST/pentest",
  "Backup/DR",
  "Segurança de WhatsApp e .docx",
  "Dataset e critério da groundedness"
];

const OPEN_QUESTIONS = [
  {
    num: "01",
    title: "Local × nuvem/Gemini",
    detail: "Qual é a decisão oficial do projeto sobre envio de trechos (mesmo mascarados) à API do Google Gemini na nuvem? Precisamos alinhar arquitetura, DPA/subprocessadores, retenção, residência de dados e discurso comercial."
  },
  {
    num: "02",
    title: "Fronteira de segurança Idarlan × Martony (autenticação/infra)",
    detail: "Onde termina o escopo da ACL/Segurança e começa o de Backend & Cloud para JWT, Redis, Docker, gestão de segredos e RBAC — garantindo dono de segurança nomeado mesmo quando a execução é do Martony."
  },
  {
    num: "03",
    title: "Lista única de personas (o quadro cita 4, 6 ou 7)",
    detail: "Consolidar a lista oficial de personas jurídicas do Advog.IA para definir permissões, guardrails e testes de prompt injection específicos para cada persona."
  },
  {
    num: "04",
    title: "Prazos das frentes",
    detail: "Definir datas para entregas e gates (especialmente o gate bloqueante da ACL para o piloto Beta e o RIPD/DPIA antes do uso com escritórios reais)."
  },
  {
    num: "05",
    title: "Dataset e critério de aprovação da groundedness ≥96%",
    detail: "Qual será o conjunto de documentos de referência, a metodologia de medição e o critério formal de aprovação para homologar o CARD-08 e o gate QA Forense & Homologação OAB."
  }
];

const TEAM = [
  {
    initials: "AL",
    name: "Antonio Daniel de Souza Linhares",
    role: "CEO/CTO & AI Tech Lead (Dono do projeto)",
    highlight: false,
    interfaceSecurity:
      "Decisão estratégica local × nuvem, aprovação das 57 propostas e prioridades no kanban, e co-dono do gate Code Review & Auditoria ACL."
  },
  {
    initials: "MS",
    name: "Martony Demes da Silva",
    role: "Arquiteto Backend & Cloud",
    highlight: false,
    interfaceSecurity:
      "Interface de execução em Docker, JWT, Redis, gestão de segredos, logs de auditoria, isolamento multi-tenant e hardening de infraestrutura."
  },
  {
    initials: "GP",
    name: "Gedionir Amaral Paim",
    role: "Engenheiro de Dados & RAG",
    highlight: false,
    interfaceSecurity:
      "Indexação RAG (ChromaDB / pgvector), quarentena do PDF antes da ingestão, separação entre bancas, exclusão de vetores de sessão e citações [Fls.]."
  },
  {
    initials: "IM",
    name: "Idarlan Rogerio Dias Magalhaes",
    role: "AI Security Engineer",
    highlight: true,
    interfaceSecurity:
      "Dono da frente Camada Anticorrupção & Segurança: guardrails anti-prompt-injection (CARD-07), anonimização de PII (LGPD/OAB), scraper LexML com validação de URN e avaliação de groundedness ≥96% (CARD-08)."
  },
  {
    initials: "RL",
    name: "Raylson Silva de Lima",
    role: "DDD & Billing",
    highlight: false,
    interfaceSecurity:
      "Fronteiras de domínio no DDD para segurança e impacto do custo de controles (ACL, anonimização e auditoria) nos planos de R$149/R$399."
  },
  {
    initials: "LH",
    name: "Lucas Jundi Hikazudani",
    role: "Frontend & UX/IHC",
    highlight: false,
    interfaceSecurity:
      "Selos de segurança honestos, feedback visual de mascaramento de PII, estados de bloqueio claros, acessibilidade do Selo do Auditor e co-responsável no gate QA Forense & Homologação OAB."
  },
  {
    initials: "ES",
    name: "Eduarda Silva Santos",
    role: "PM, Legal Ops & Growth",
    highlight: false,
    interfaceSecurity:
      "Conformidade OAB/LGPD, governança de pesquisa (entrevistas/questionários), alinhamento de claims do pitch com evidências e co-responsável no gate QA Forense & Homologação OAB."
  }
];
