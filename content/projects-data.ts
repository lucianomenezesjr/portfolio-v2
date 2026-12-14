import type { Project, UseCase } from "../lib/projects/types";

const l = (pt: string, en: string) => ({ pt, en });

export const projects: Project[] = [
  {
    slug: "ai-fraud-detection",
    id: "CASE / 001",
    title: l("AI Fraud Detection", "AI Fraud Detection"),
    category: l(
      "Antifraude · dados · investigação",
      "Fraud prevention · data · investigation",
    ),
    summary: l(
      "MVP local para detectar e investigar padrões de Card Testing e Pix Smurfing.",
      "Local MVP for detecting and investigating Card Testing and Pix Smurfing patterns.",
    ),
    value: l(
      "Transforma sinais persistidos em incidentes explicáveis, evidências e caminhos de relacionamento.",
      "Turns persisted signals into explainable incidents, evidence and relationship paths.",
    ),
    role: l(
      "Histórico documenta implementação, testes, bootstrap local e documentação do MVP.",
      "History documents implementation, tests, local bootstrap and MVP documentation.",
    ),
    cover: "fraud",
    technologies: [
      {
        label: "FastAPI",
        group: l("Backend", "Backend"),
        note: l(
          "API protegida por Bearer para catálogo, execuções, incidentes, evidências, caminhos de grafo e análises opcionais.",
          "Bearer-protected API for catalog, executions, incidents, evidence, graph paths and optional analyses.",
        ),
      },
      {
        label: "PostgreSQL",
        group: l("Dados", "Data"),
        note: l(
          "Armazena execuções, incidentes, evidências, análises e estado do grafo no perfil operacional local.",
          "Stores executions, incidents, evidence, analyses and graph state in the local operational profile.",
        ),
      },
      {
        label: "React + Vite",
        group: l("Frontend", "Frontend"),
        note: l(
          "Interface Vite para monitorar incidentes, abrir evidências e consultar caminhos de 1–3 saltos.",
          "Vite interface for monitoring incidents, opening evidence and querying 1–3 hop paths.",
        ),
      },
      {
        label: "NetworkX",
        group: l("Análise", "Analysis"),
        note: l(
          "Isola componentes conexos, ranqueia centralidade de grau e classifica papéis dentro do subgrafo.",
          "Isolates connected components, ranks degree centrality and classifies roles inside the subgraph.",
        ),
      },
    ],
    sources: [
      {
        id: "case-readme",
        label: "CASE README",
        path: "/home/lucianojr/pi-c1/README.md",
        kind: "readme",
      },
      {
        id: "case-api",
        label: "API README",
        path: "/home/lucianojr/pi-c1/api/README.md",
        kind: "readme",
      },
      {
        id: "case-graph",
        label: "Graph analysis",
        path: "/home/lucianojr/pi-c1/src/graph/ring_detection.py",
        kind: "source",
      },
      {
        id: "case-compose",
        label: "Local Compose",
        path: "/home/lucianojr/pi-c1/docker-compose.yml",
        kind: "config",
      },
    ],
    architecture: {
      context: {
        nodes: [
          {
            id: "case-operator",
            label: l("Operador forense", "Forensic operator"),
            type: l("Ator", "Actor"),
            responsibility: l(
              "Consulta incidentes e investiga evidências.",
              "Queries incidents and investigates evidence.",
            ),
            references: ["case-readme"],
            level: "context",
            position: { x: 40, y: 140 },
          },
          {
            id: "case-system",
            label: l("CASE Antifraude", "CASE Antifraud"),
            type: l("Sistema principal", "Main system"),
            responsibility: l(
              "Coordena detecção, persistência e investigação local.",
              "Coordinates local detection, persistence and investigation.",
            ),
            references: ["case-readme"],
            level: "context",
            position: { x: 330, y: 140 },
          },
          {
            id: "case-db-external",
            label: l("Fontes externas futuras", "Future external sources"),
            type: l(
              "Integração não executada localmente",
              "Integration not run locally",
            ),
            responsibility: l(
              "BigQuery e Property Graph aparecem como referência futura, não como runtime atual.",
              "BigQuery and Property Graph are documented as future references, not current runtime.",
            ),
            references: ["case-readme"],
            level: "context",
            position: { x: 680, y: 140 },
          },
        ],
        edges: [
          {
            id: "case-e1",
            source: "case-operator",
            target: "case-system",
            label: l("consulta", "query"),
            references: ["case-readme"],
          },
          {
            id: "case-e2",
            source: "case-system",
            target: "case-db-external",
            label: l("futuro", "future"),
            references: ["case-readme"],
          },
        ],
      },
      containers: {
        nodes: [
          {
            id: "case-frontend",
            label: l("Interface CASE", "CASE interface"),
            type: l("Aplicação web", "Web application"),
            technology: "React + Vite / Nginx",
            responsibility: l(
              "Login, monitor, filtros, evidências e Graph Explorer.",
              "Login, monitor, filters, evidence and Graph Explorer.",
            ),
            references: ["case-readme", "case-api"],
            level: "containers",
            position: { x: 30, y: 100 },
          },
          {
            id: "case-api-container",
            label: l("API operacional", "Operational API"),
            type: l("API", "API"),
            technology: "FastAPI",
            responsibility: l(
              "Expõe incidentes, evidências, execuções e caminhos de grafo.",
              "Exposes incidents, evidence, executions and graph paths.",
            ),
            references: ["case-api"],
            level: "containers",
            position: { x: 360, y: 100 },
          },
          {
            id: "case-postgres",
            label: l("Banco operacional", "Operational database"),
            type: l("Persistência", "Persistence"),
            technology: "PostgreSQL",
            responsibility: l(
              "Persiste dados operacionais; dados sintéticos ficam identificados por cenário.",
              "Persists operational data; synthetic data stays identified by scenario.",
            ),
            references: ["case-readme", "case-compose"],
            level: "containers",
            position: { x: 700, y: 100 },
          },
          {
            id: "case-worker",
            label: l("Execuções", "Executions"),
            type: l("Processo assíncrono", "Async process"),
            technology: "FastAPI worker",
            responsibility: l(
              "Executa detecções persistidas com quality gate bloqueante.",
              "Runs persisted detections with a blocking quality gate.",
            ),
            references: ["case-readme"],
            level: "containers",
            position: { x: 360, y: 280 },
          },
        ],
        edges: [
          {
            id: "case-c1",
            source: "case-frontend",
            target: "case-api-container",
            label: l("REST + Bearer", "REST + Bearer"),
            references: ["case-api"],
          },
          {
            id: "case-c2",
            source: "case-api-container",
            target: "case-postgres",
            label: l("persistência", "persistence"),
            references: ["case-readme"],
          },
          {
            id: "case-c3",
            source: "case-api-container",
            target: "case-worker",
            label: l("ciclo do worker", "worker cycle"),
            references: ["case-readme"],
          },
          {
            id: "case-c4",
            source: "case-worker",
            target: "case-postgres",
            label: l("resultados", "results"),
            references: ["case-readme"],
          },
        ],
      },
      components: {
        nodes: [
          {
            id: "case-rf01",
            label: l("RF01 · Card Testing", "RF01 · Card Testing"),
            type: l("Regra determinística", "Deterministic rule"),
            technology: "Detection module",
            responsibility: l(
              "Procura rajadas de pequenas autorizações no mesmo contexto de estabelecimento, cartão, dispositivo e IP; o contrato de cenário espera alerta RF01.",
              "Looks for bursts of small authorizations sharing merchant, card, device and IP context; the scenario contract expects an RF01 alert.",
            ),
            details: l(
              "Regra determinística separada da análise assistida. Dados sintéticos permanecem identificados pelo cenário.",
              "Deterministic rule kept separate from assisted analysis. Synthetic data remains identified by scenario.",
            ),
            inputs: [
              l("transações de cartão", "card transactions"),
              l("cenário CARD_TESTING_001", "CARD_TESTING_001 scenario"),
            ],
            outputs: [
              l("detecção e incidente RF01", "RF01 detection and incident"),
            ],
            dependencies: [
              l("catálogo de regras", "rule catalog"),
              l("quality gate B05", "B05 quality gate"),
            ],
            status: "implemented",
            relatedUseCases: ["CASE-UC02"],
            references: ["case-readme"],
            level: "components",
            position: { x: 40, y: 100 },
          },
          {
            id: "case-rf03",
            label: l("RF03 · Pix Smurfing", "RF03 · Pix Smurfing"),
            type: l("Regra determinística", "Deterministic rule"),
            technology: "Detection module",
            responsibility: l(
              "Avalia pulverização de Pix a partir de uma origem para múltiplas chaves em janela controlada; o contrato de cenário espera alerta RF03.",
              "Evaluates Pix dispersion from one origin to multiple keys within a controlled window; the scenario contract expects an RF03 alert.",
            ),
            details: l(
              "A regra opera sobre o contrato canônico de Pix e mantém a decisão determinística antes de qualquer chamada ao Gemini.",
              "The rule operates on the canonical Pix contract and keeps the decision deterministic before any Gemini call.",
            ),
            inputs: [
              l("eventos Pix", "Pix events"),
              l("cenário PIX_SMURFING_001", "PIX_SMURFING_001 scenario"),
            ],
            outputs: [
              l("detecção e incidente RF03", "RF03 detection and incident"),
            ],
            dependencies: [
              l("staging Pix", "Pix staging"),
              l("quality gate B05", "B05 quality gate"),
            ],
            status: "implemented",
            relatedUseCases: ["CASE-UC03"],
            references: ["case-readme"],
            level: "components",
            position: { x: 40, y: 280 },
          },
          {
            id: "case-evidence",
            label: l("Evidence repository", "Evidence repository"),
            type: l("Componente de domínio", "Domain component"),
            responsibility: l(
              "Relaciona incidentes e evidências para revisão.",
              "Relates incidents and evidence for review.",
            ),
            inputs: [
              l("resultado de detecção", "detection result"),
              l("metadados da execução", "execution metadata"),
            ],
            outputs: [
              l("evidência persistida", "persisted evidence"),
              l("trilha do incidente", "incident trail"),
            ],
            status: "implemented",
            references: ["case-api"],
            level: "components",
            position: { x: 390, y: 100 },
          },
          {
            id: "case-graph",
            label: l("Graph paths", "Graph paths"),
            type: l("Consulta de relações", "Relationship query"),
            technology: "NetworkX / graph modules",
            responsibility: l(
              "Explora caminhos de 1 a 3 saltos e relações entre entidades.",
              "Explores 1–3 hop paths and relationships between entities.",
            ),
            details: l(
              "O módulo de anéis usa componentes conexos com mínimo configurável, centralidade de grau e IDs canônicos por tipo de entidade.",
              "The ring module uses connected components with a configurable minimum, degree centrality and canonical IDs by entity type.",
            ),
            inputs: [
              l("subgrafo de entidades", "entity subgraph"),
              l("max_hops ≤ 3 na API", "max_hops ≤ 3 in API"),
            ],
            outputs: [l("caminhos, pivô e anéis", "paths, pivot and rings")],
            dependencies: [
              l("NetworkX", "NetworkX"),
              l("IDs canônicos", "canonical IDs"),
            ],
            status: "implemented",
            relatedUseCases: ["CASE-UC01", "CASE-UC04"],
            references: ["case-api", "case-graph"],
            level: "components",
            position: { x: 390, y: 280 },
          },
          {
            id: "case-analysis",
            label: l("Gemini analysis", "Gemini analysis"),
            type: l("Integração opcional", "Optional integration"),
            responsibility: l(
              "Documentada como dependente de configuração explícita; não é fallback do runtime.",
              "Documented as requiring explicit configuration; it is not a runtime fallback.",
            ),
            details: l(
              "O cliente sanitiza campos sensíveis, limita texto, exige JSON com summary/signals/confidence/gaps/recommendations/references e persiste cada análise validada.",
              "The client sanitizes sensitive fields, bounds text, requires JSON with summary/signals/confidence/gaps/recommendations/references and persists each validated analysis.",
            ),
            inputs: [
              l("incidente agregado", "aggregated incident"),
              l("evidências e grafo", "evidence and graph"),
            ],
            outputs: [
              l("análise assistida versionada", "versioned assisted analysis"),
            ],
            dependencies: [
              l("GEMINI_API_KEY + modelo", "GEMINI_API_KEY + model"),
              l("schema de resposta", "response schema"),
            ],
            status: "optional",
            relatedUseCases: ["CASE-UC04"],
            references: ["case-api"],
            level: "components",
            position: { x: 740, y: 190 },
          },
        ],
        edges: [
          {
            id: "case-k1",
            source: "case-rf01",
            target: "case-evidence",
            references: ["case-readme"],
          },
          {
            id: "case-k2",
            source: "case-rf03",
            target: "case-evidence",
            references: ["case-readme"],
          },
          {
            id: "case-k3",
            source: "case-evidence",
            target: "case-graph",
            references: ["case-api"],
          },
          {
            id: "case-k4",
            source: "case-evidence",
            target: "case-analysis",
            references: ["case-api"],
          },
        ],
      },
    },
    useCases: [
      {
        id: "CASE-UC01",
        title: l("Investigar um incidente", "Investigate an incident"),
        objective: l(
          "Sair de um sinal detectado para evidências e relações explicáveis.",
          "Move from a detected signal to explainable evidence and relationships.",
        ),
        actor: l("Operador forense", "Forensic operator"),
        preconditions: [
          l(
            "API e PostgreSQL locais estão disponíveis.",
            "Local API and PostgreSQL are available.",
          ),
          l("Existe um incidente persistido.", "A persisted incident exists."),
        ],
        trigger: l(
          "O operador abre um incidente no monitor.",
          "The operator opens an incident in the monitor.",
        ),
        outcome: l(
          "O incidente é revisado e seus caminhos relacionados são consultáveis.",
          "The incident is reviewed and related paths can be queried.",
        ),
        references: ["case-api", "case-readme"],
        steps: [
          {
            id: "case-step-1",
            label: l("Selecionar incidente", "Select incident"),
            description: l(
              "A interface consulta incidentes retornados pela fonte operacional local.",
              "The interface queries incidents returned by the local operational source.",
            ),
            components: ["case-frontend", "case-api-container"],
            kind: "input",
          },
          {
            id: "case-step-2",
            label: l("Carregar evidências", "Load evidence"),
            description: l(
              "A API recupera evidências persistidas para o incidente selecionado.",
              "The API retrieves persisted evidence for the selected incident.",
            ),
            components: [
              "case-api-container",
              "case-postgres",
              "case-evidence",
            ],
            kind: "process",
          },
          {
            id: "case-step-3",
            label: l("Explorar relações", "Explore relationships"),
            description: l(
              "O operador solicita caminhos de 1 a 3 saltos por entidades relacionadas.",
              "The operator requests 1–3 hop paths through related entities.",
            ),
            components: ["case-graph", "case-postgres"],
            kind: "process",
          },
          {
            id: "case-step-4",
            label: l("Formar um caso rastreável", "Form a traceable case"),
            description: l(
              "A combinação de regra, evidência e grafo cria uma trilha de investigação; não é uma métrica de produção.",
              "Rule, evidence and graph create an investigation trail; this is not a production metric.",
            ),
            components: ["case-evidence", "case-graph"],
            kind: "output",
          },
        ],
      },
    ],
    decisions: [
      {
        title: l(
          "PostgreSQL como runtime operacional local",
          "PostgreSQL as the local operational runtime",
        ),
        context: l(
          "O README diferencia execução local de integrações futuras.",
          "The README distinguishes local execution from future integrations.",
        ),
        decision: l(
          "Usar PostgreSQL local no fluxo demonstrável e manter BigQuery/Property Graph como evolução.",
          "Use local PostgreSQL for the demonstrable flow and keep BigQuery/Property Graph as future evolution.",
        ),
        tradeoff: l(
          "A demonstração é executável e rastreável, mas não representa uma implantação de produção.",
          "The demo is executable and traceable, but does not represent a production deployment.",
        ),
        status: "verified",
        references: ["case-readme", "case-compose"],
      },
      {
        title: l(
          "Regras e IA não são misturadas",
          "Rules and AI are not conflated",
        ),
        context: l(
          "RF01/RF03 estão descritas como detecções implementadas; Gemini requer configuração explícita.",
          "RF01/RF03 are described as implemented detections; Gemini requires explicit configuration.",
        ),
        decision: l(
          "Apresentar as regras determinísticas separadamente da integração Gemini opcional.",
          "Present deterministic rules separately from the optional Gemini integration.",
        ),
        tradeoff: l(
          "A separação deixa explícito o que pertence ao runtime e o que depende de configuração.",
          "The separation makes clear what belongs to the runtime and what depends on configuration.",
        ),
        status: "verified",
        references: ["case-readme", "case-api"],
      },
    ],
    sections: [
      {
        id: "context",
        title: l("Contexto e problema", "Context & problem"),
        body: l(
          "Fraudes como Card Testing e Pix Smurfing exigem conectar sinais que aparecem em entidades e transações diferentes. Este projeto organiza a investigação em torno de incidentes, evidências e relações.",
          "Fraud patterns such as Card Testing and Pix Smurfing require connecting signals that appear across different entities and transactions. This project organizes investigation around incidents, evidence and relationships.",
        ),
        references: ["case-readme"],
      },
      {
        id: "solution",
        title: l("Solução desenvolvida", "Developed solution"),
        body: l(
          "O MVP separa o fluxo em catálogo e execução, detecção determinística, persistência operacional, evidências, investigação por grafo e análise assistida opcional. A interface consulta contratos da API; não carrega uma lista fixa de incidentes ou regras.",
          "The MVP separates catalog and execution, deterministic detection, operational persistence, evidence, graph investigation and optional assisted analysis. The interface consumes API contracts instead of embedding a fixed list of incidents or rules.",
        ),
        references: ["case-api", "case-readme"],
      },
      {
        id: "detection-engine",
        title: l("Motor de detecção", "Detection engine"),
        body: l(
          "RF01 cobre Card Testing e RF03 cobre Pix Smurfing. Os cenários CARD_TESTING_001 e PIX_SMURFING_001 definem entradas controladas, regra-alvo e expectativa de alerta; o baseline NORMAL explicita o comportamento negativo. O quality gate B05 bloqueia as etapas posteriores quando falha.",
          "RF01 covers Card Testing and RF03 covers Pix Smurfing. CARD_TESTING_001 and PIX_SMURFING_001 define controlled inputs, target rule and alert expectation; the NORMAL baseline makes the negative behavior explicit. Quality gate B05 blocks later stages when it fails.",
        ),
        references: ["case-api", "case-readme"],
      },
      {
        id: "data-pipeline",
        title: l("Pipeline de dados", "Data pipeline"),
        body: l(
          "A execução recebe um contrato com tipo, regras e idempotency key; valida o catálogo, registra o run e processa de forma assíncrona. Após o gate, os resultados alimentam incidentes e evidências no PostgreSQL local. Fixtures sintéticas são carregadas deliberadamente e permanecem marcadas por scenario_id.",
          "An execution receives a contract with type, rules and idempotency key; validates the catalog, records the run and processes asynchronously. After the gate, results feed incidents and evidence in local PostgreSQL. Synthetic fixtures are loaded deliberately and remain marked by scenario_id.",
        ),
        references: ["case-api", "case-compose"],
      },
      {
        id: "graph-intelligence",
        title: l("Graph intelligence", "Graph intelligence"),
        body: l(
          "O Graph Explorer trabalha com IDs canônicos por tipo de entidade e limita a consulta da API a até três saltos. O módulo NetworkX isola componentes conexos, ranqueia centralidade de grau e identifica pivôs, contas vítima, mulas e infraestrutura dentro de subgrafos elegíveis.",
          "Graph Explorer works with canonical IDs by entity type and limits API queries to up to three hops. The NetworkX module isolates connected components, ranks degree centrality and identifies pivots, victim accounts, mules and infrastructure inside eligible subgraphs.",
        ),
        references: ["case-graph", "case-api"],
      },
      {
        id: "ai",
        title: l("IA assistiva e análise", "Assistive AI and analysis"),
        body: l(
          "Gemini não decide RF01/RF03. Quando configurado, recebe somente um payload agregado e sanitizado de incidente, evidências e grafo; a resposta precisa cumprir um schema JSON, ter confidence entre 0 e 1 e passar por redaction antes de ser persistida. Sem configuração explícita, a API retorna GEMINI_NOT_CONFIGURED.",
          "Gemini does not decide RF01/RF03. When configured, it receives only a sanitized, aggregated payload of incident, evidence and graph; the response must satisfy a JSON schema, keep confidence between 0 and 1 and pass redaction before persistence. Without explicit configuration, the API returns GEMINI_NOT_CONFIGURED.",
        ),
        references: ["case-api"],
      },
      {
        id: "contribution",
        title: l("Minha contribuição", "My contribution"),
        body: l(
          "Implementei e refinei a API de execuções e incidentes, o bootstrap local com PostgreSQL/Compose, contratos de detecção e a documentação do fluxo. Também contribuí com testes de integração para idempotência, cancelamento resiliente, quality gate, RF01/RF03, caminhos de grafo e fronteiras de segurança. O produto foi desenvolvido em equipe; esta atribuição cobre apenas as áreas confirmadas no histórico e nos arquivos do projeto.",
          "I implemented and refined the execution and incident API, the local PostgreSQL/Compose bootstrap, detection contracts and flow documentation. I also contributed integration tests for idempotency, resilient cancellation, quality gate, RF01/RF03, graph paths and security boundaries. The product was developed by a team; this attribution covers only areas confirmed by project history and files.",
        ),
        references: ["case-readme"],
      },
      {
        id: "validation",
        title: l("Resultados verificáveis", "Verifiable results"),
        body: l(
          "O runtime local documenta incidentes, evidências, execuções e exploração de grafos. Não há evidência suficiente para afirmar volume, precisão ou impacto em produção.",
          "The local runtime documents incidents, evidence, executions and graph exploration. There is not enough evidence to claim volume, precision or production impact.",
        ),
        references: ["case-readme", "case-api"],
      },
    ],
    next: "unisenai",
  },
  {
    slug: "unisenai",
    id: "PLATFORM / 002",
    title: l("UniSENAI Digital Platform", "UniSENAI Digital Platform"),
    category: l(
      "Produto institucional · colaboração",
      "Institutional product · collaboration",
    ),
    summary: l(
      "Plataforma integrada para Projetos Integradores, Extensão Universitária, identidade e portal público.",
      "Integrated platform for Integrative Projects, university extension, identity and a public portal.",
    ),
    value: l(
      "Conecta fluxos acadêmicos, extensão e divulgação pública em uma arquitetura modular.",
      "Connects academic, extension and public discovery flows through a modular architecture.",
    ),
    role: l(
      "Liderança de produto e coaching de PO, conectando visão, requisitos, priorização e colaboração entre squads.",
      "Product leadership and PO coaching, connecting vision, requirements, prioritization and cross-squad collaboration.",
    ),
    cover: "platform",
    technologies: [
      {
        label: "Java 21 + Spring Boot 3.5.6",
        group: l("Backend", "Backend"),
        note: l(
          "Monólito modular e contratos de domínio.",
          "Modular monolith and domain contracts.",
        ),
      },
      {
        label: "Next.js 16.4.6 + TypeScript 5.9.3",
        group: l("Frontend", "Frontend"),
        note: l(
          "Runtime SSR e features do produto.",
          "SSR runtime and product features.",
        ),
      },
      {
        label: "PostgreSQL 16",
        group: l("Dados", "Data"),
        note: l(
          "Schemas de domínio e migrations incrementais.",
          "Domain schemas and incremental migrations.",
        ),
      },
      {
        label: "AWS + Terraform",
        group: l("Infraestrutura", "Infrastructure"),
        note: l(
          "Arquitetura declarada na governança.",
          "Architecture declared in governance.",
        ),
      },
    ],
    sources: [
      {
        id: "uni-governance",
        label: "Governance README",
        path: "/home/lucianojr/Documents/plataforma-digital/plataforma-governance/README.md",
        kind: "readme",
      },
      {
        id: "uni-backend",
        label: "Backend README",
        path: "/home/lucianojr/Documents/plataforma-digital/plataforma-backend/README.md",
        kind: "readme",
      },
      {
        id: "uni-frontend",
        label: "Frontend README",
        path: "/home/lucianojr/Documents/plataforma-digital/plataforma-frontend/README.md",
        kind: "readme",
      },
      {
        id: "uni-db",
        label: "Database README",
        path: "/home/lucianojr/Documents/plataforma-digital/plataforma-database/README.md",
        kind: "readme",
      },
      {
        id: "uni-quality",
        label: "Quality README",
        path: "/home/lucianojr/Documents/plataforma-digital/plataforma-quality/README.md",
        kind: "readme",
      },
    ],
    architecture: {
      context: {
        nodes: [
          {
            id: "uni-community",
            label: l("Comunidade", "Community"),
            type: l("Ator", "Actor"),
            responsibility: l(
              "Acessa catálogo público e impacto.",
              "Accesses the public catalog and impact.",
            ),
            references: ["uni-governance"],
            level: "context",
            position: { x: 30, y: 140 },
          },
          {
            id: "uni-platform",
            label: l("Plataforma Digital", "Digital Platform"),
            type: l("Sistema principal", "Main system"),
            responsibility: l(
              "Integra identidade, acadêmico, extensão e portal.",
              "Integrates identity, academic, extension and portal.",
            ),
            references: ["uni-governance"],
            level: "context",
            position: { x: 350, y: 140 },
          },
          {
            id: "uni-institution",
            label: l("Instituição / equipes", "Institution / teams"),
            type: l("Atores institucionais", "Institutional actors"),
            responsibility: l(
              "Organizam produto, squads e governança.",
              "Organize product, squads and governance.",
            ),
            references: ["uni-governance"],
            level: "context",
            position: { x: 700, y: 140 },
          },
        ],
        edges: [
          {
            id: "uni-e1",
            source: "uni-community",
            target: "uni-platform",
            references: ["uni-governance"],
          },
          {
            id: "uni-e2",
            source: "uni-institution",
            target: "uni-platform",
            references: ["uni-governance"],
          },
        ],
      },
      containers: {
        nodes: [
          {
            id: "uni-frontend-app",
            label: l("Frontend", "Frontend"),
            type: l("Aplicação web", "Web application"),
            technology: "Next.js / TypeScript",
            responsibility: l(
              "Experiências SSR para projetos, extensão e portal.",
              "SSR experiences for projects, extension and portal.",
            ),
            references: ["uni-frontend"],
            level: "containers",
            position: { x: 20, y: 100 },
          },
          {
            id: "uni-backend-app",
            label: l("Backend modular", "Modular backend"),
            type: l("Aplicação", "Application"),
            technology: "Java 21 / Spring Boot 3.5.6",
            responsibility: l(
              "Fronteiras de auth, academicpi, extension e portal.",
              "Boundaries for auth, academicpi, extension and portal.",
            ),
            references: ["uni-backend"],
            level: "containers",
            position: { x: 360, y: 100 },
          },
          {
            id: "uni-database",
            label: l("Database", "Database"),
            type: l("Persistência", "Persistence"),
            technology: "PostgreSQL 16",
            responsibility: l(
              "Migrations e seeds sintéticos sem dados pessoais.",
              "Migrations and synthetic seeds without personal data.",
            ),
            references: ["uni-db"],
            level: "containers",
            position: { x: 710, y: 100 },
          },
          {
            id: "uni-governance-node",
            label: l("Governança", "Governance"),
            type: l("Processo transversal", "Cross-cutting process"),
            technology: "OpenAPI / GitHub Flow / Terraform",
            responsibility: l(
              "Contratos, squads e baseline organizacional.",
              "Contracts, squads and organizational baseline.",
            ),
            references: ["uni-governance"],
            level: "containers",
            position: { x: 360, y: 280 },
          },
        ],
        edges: [
          {
            id: "uni-c1",
            source: "uni-frontend-app",
            target: "uni-backend-app",
            label: l("HTTP / contratos", "HTTP / contracts"),
            references: ["uni-frontend", "uni-backend"],
          },
          {
            id: "uni-c2",
            source: "uni-backend-app",
            target: "uni-database",
            label: l("JDBC / migrations", "JDBC / migrations"),
            references: ["uni-backend", "uni-db"],
          },
          {
            id: "uni-c3",
            source: "uni-governance-node",
            target: "uni-backend-app",
            label: l("baseline", "baseline"),
            references: ["uni-governance"],
          },
        ],
      },
      components: {
        nodes: [
          {
            id: "uni-auth",
            label: l("Auth", "Auth"),
            type: l("Módulo", "Module"),
            responsibility: l(
              "Identidade, sessão e autorização.",
              "Identity, sessions and authorization.",
            ),
            references: ["uni-backend"],
            level: "components",
            position: { x: 30, y: 100 },
          },
          {
            id: "uni-academic",
            label: l("Academic PI", "Academic PI"),
            type: l("Módulo", "Module"),
            responsibility: l(
              "Propostas, equipes, bancas, notas e entregáveis.",
              "Proposals, teams, boards, grades and deliverables.",
            ),
            references: ["uni-backend"],
            level: "components",
            position: { x: 390, y: 100 },
          },
          {
            id: "uni-extension",
            label: l("Extension", "Extension"),
            type: l("Módulo", "Module"),
            responsibility: l(
              "Editais, inscrições, atividades, horas e certificados.",
              "Calls, applications, activities, hours and certificates.",
            ),
            references: ["uni-backend"],
            level: "components",
            position: { x: 390, y: 280 },
          },
          {
            id: "uni-portal",
            label: l("Portal", "Portal"),
            type: l("Módulo", "Module"),
            responsibility: l(
              "Catálogo público e impacto.",
              "Public catalog and impact.",
            ),
            references: ["uni-backend"],
            level: "components",
            position: { x: 740, y: 190 },
          },
        ],
        edges: [
          {
            id: "uni-k1",
            source: "uni-auth",
            target: "uni-academic",
            references: ["uni-backend"],
          },
          {
            id: "uni-k2",
            source: "uni-auth",
            target: "uni-extension",
            references: ["uni-backend"],
          },
          {
            id: "uni-k3",
            source: "uni-extension",
            target: "uni-portal",
            references: ["uni-backend"],
          },
        ],
      },
    },
    useCases: [
      {
        id: "UNI-UC01",
        title: l(
          "Publicar um projeto de extensão",
          "Publish an extension project",
        ),
        objective: l(
          "Tornar um projeto institucional descobrível para comunidade e parceiros.",
          "Make an institutional project discoverable to the community and partners.",
        ),
        actor: l("Equipe institucional", "Institutional team"),
        preconditions: [
          l(
            "Equipe autenticada e módulo de extensão disponível.",
            "Team is authenticated and extension module is available.",
          ),
        ],
        trigger: l(
          "Uma atividade ou edital é preparada para divulgação.",
          "An activity or call is prepared for discovery.",
        ),
        outcome: l(
          "O catálogo público apresenta o projeto conforme as regras do produto.",
          "The public catalog presents the project according to product rules.",
        ),
        references: ["uni-governance", "uni-backend"],
        steps: [
          {
            id: "uni-step-1",
            label: l("Autenticar", "Authenticate"),
            description: l(
              "O módulo de identidade controla a sessão e o acesso.",
              "The identity module controls session and access.",
            ),
            components: ["uni-auth"],
            kind: "input",
          },
          {
            id: "uni-step-2",
            label: l("Registrar extensão", "Register extension"),
            description: l(
              "O módulo extension concentra edital, inscrição, atividade, horas e certificado.",
              "The extension module owns call, application, activity, hours and certificate.",
            ),
            components: ["uni-extension", "uni-database"],
            kind: "persist",
          },
          {
            id: "uni-step-3",
            label: l("Expor no portal", "Expose in portal"),
            description: l(
              "O módulo portal representa o catálogo público e impacto.",
              "The portal module represents the public catalog and impact.",
            ),
            components: ["uni-portal", "uni-frontend-app"],
            kind: "output",
          },
        ],
      },
      {
        id: "UNI-UC06",
        title: l("Registrar e acompanhar projeto integrador", "Register and follow an integrative project"),
        objective: l("Organizar proposta, equipe, avaliação e entregáveis em um ciclo acadêmico.", "Organize proposal, team, evaluation and deliverables in an academic cycle."),
        actor: l("Estudante e docente", "Student and faculty"),
        preconditions: [l("Vínculo acadêmico e período de participação disponíveis.", "Academic link and participation period are available.")],
        trigger: l("Uma equipe submete uma proposta.", "A team submits a proposal."),
        outcome: l("A coordenação acompanha o ciclo e seus registros.", "Coordination follows the lifecycle and its records."),
        references: ["uni-backend", "uni-db"],
        steps: [
          { id: "uni-uc02-1", label: l("Submeter proposta", "Submit proposal"), description: l("A proposta é registrada no domínio academic_pi.", "The proposal is registered in the academic_pi domain."), components: ["uni-academic"], kind: "input" },
          { id: "uni-uc02-2", label: l("Formar equipe", "Form team"), description: l("Participantes e vínculo acadêmico são associados ao projeto.", "Participants and academic links are associated with the project."), components: ["uni-academic", "uni-auth"], kind: "process" },
          { id: "uni-uc02-3", label: l("Avaliar e entregar", "Evaluate and deliver"), description: l("Bancas, notas e entregáveis fecham o ciclo documentado.", "Boards, grades and deliverables close the documented lifecycle."), components: ["uni-academic", "uni-database"], kind: "output" },
        ],
      },
      {
        id: "UNI-UC07",
        title: l("Descobrir uma iniciativa pública", "Discover a public initiative"),
        objective: l("Permitir que comunidade e parceiros encontrem projetos publicados.", "Allow community and partners to find published projects."),
        actor: l("Comunidade ou parceiro", "Community member or partner"),
        preconditions: [l("Metadados de catálogo foram publicados.", "Catalog metadata has been published.")],
        trigger: l("Uma pessoa consulta o portal público.", "A person visits the public portal."),
        outcome: l("A iniciativa é apresentada com seu contexto e impacto disponível.", "The initiative is presented with available context and impact."),
        references: ["uni-frontend", "uni-backend"],
        steps: [
          { id: "uni-uc03-1", label: l("Consultar catálogo", "Browse catalog"), description: l("O frontend entrega a experiência pública.", "The frontend delivers the public experience."), components: ["uni-frontend-app", "uni-portal"], kind: "input" },
          { id: "uni-uc03-2", label: l("Selecionar iniciativa", "Select initiative"), description: l("O portal apresenta metadados permitidos para descoberta.", "The portal presents metadata allowed for discovery."), components: ["uni-portal"], kind: "output" },
        ],
      },
      {
        id: "UNI-UC08",
        title: l("Aplicar a uma oportunidade de extensão", "Apply to an extension opportunity"),
        objective: l("Conectar oportunidade, inscrição, atividade e certificação.", "Connect opportunity, application, activity and certification."),
        actor: l("Participante de extensão", "Extension participant"),
        preconditions: [l("Uma oportunidade está disponível para inscrição.", "An opportunity is available for application.")],
        trigger: l("O participante envia uma inscrição.", "The participant submits an application."),
        outcome: l("A atividade e as horas podem ser acompanhadas até o certificado.", "Activity and hours can be followed through certification."),
        references: ["uni-backend", "uni-db"],
        steps: [
          { id: "uni-uc04-1", label: l("Escolher oportunidade", "Choose opportunity"), description: l("O catálogo de extensão lista a oportunidade.", "The extension catalog lists the opportunity."), components: ["uni-extension", "uni-frontend-app"], kind: "input" },
          { id: "uni-uc04-2", label: l("Registrar participação", "Record participation"), description: l("A inscrição e as atividades são persistidas no domínio extension.", "Application and activities are persisted in the extension domain."), components: ["uni-extension", "uni-database"], kind: "persist" },
          { id: "uni-uc04-3", label: l("Emitir certificado", "Issue certificate"), description: l("Horas concluídas habilitam o registro de certificado conforme as regras do produto.", "Completed hours enable certificate recording according to product rules."), components: ["uni-extension"], kind: "output" },
        ],
      },
      {
        id: "UNI-UC05",
        title: l("Autorizar uma operação de coordenação", "Authorize a coordination operation"),
        objective: l("Proteger rotas e dados institucionais por papel e permissão.", "Protect institutional routes and data by role and permission."),
        actor: l("Coordenação", "Coordination"),
        preconditions: [l("Usuário autenticado e política de rota disponível.", "User is authenticated and route policy is available.")],
        trigger: l("Uma operação protegida é solicitada.", "A protected operation is requested."),
        outcome: l("A operação recebe autorização ou uma resposta 401/403/503 explícita.", "The operation receives authorization or an explicit 401/403/503 response."),
        references: ["uni-backend", "uni-db"],
        steps: [
          { id: "uni-uc05-1", label: l("Validar token", "Validate token"), description: l("A sessão fornece o sujeito autenticado.", "The session provides the authenticated subject."), components: ["uni-auth"], kind: "input" },
          { id: "uni-uc05-2", label: l("Resolver política", "Resolve policy"), description: l("O catálogo de rotas verifica papel, permissão e escopo.", "The route catalog checks role, permission and scope."), components: ["uni-auth"], kind: "decision" },
          { id: "uni-uc05-3", label: l("Executar operação", "Execute operation"), description: l("O módulo de domínio só processa a chamada autorizada.", "The domain module processes only the authorized call."), components: ["uni-academic", "uni-extension"], kind: "output" },
        ],
      },
    ],
    decisions: [
      {
        title: l("Monólito modular", "Modular monolith"),
        context: l(
          "O backend documenta fronteiras entre módulos e proíbe acesso a internals de outro módulo.",
          "The backend documents module boundaries and prohibits access to another module’s internals.",
        ),
        decision: l(
          "Manter uma aplicação Spring Boot com módulos de domínio isolados por APIs públicas e contratos versionados.",
          "Keep one Spring Boot application with domain modules isolated through public APIs and versioned contracts.",
        ),
        tradeoff: l(
          "Simplifica execução e governança no início, mas exige disciplina de fronteiras internas.",
          "Simplifies early execution and governance, but requires discipline around internal boundaries.",
        ),
        status: "verified",
        references: ["uni-backend"],
      },
      {
        title: l(
          "Migrations incrementais e seeds sintéticos",
          "Incremental migrations and synthetic seeds",
        ),
        context: l(
          "O repositório de banco trata migrations, idempotência e anti-PII como gates.",
          "The database repository treats migrations, idempotency and anti-PII as gates.",
        ),
        decision: l(
          "Versionar mudanças de schema e validar seeds em PostgreSQL limpo.",
          "Version schema changes and validate seeds on clean PostgreSQL.",
        ),
        tradeoff: l(
          "Aumenta a previsibilidade de upgrades, com custo de manter a disciplina de migration.",
          "Improves upgrade predictability at the cost of migration discipline.",
        ),
        status: "verified",
        references: ["uni-db"],
      },
    ],
    productExplorer: [
      {
        id: "ecosystem",
        title: l("Mapa do ecossistema", "Ecosystem map"),
        description: l("Módulos confirmados no escopo atual e suas relações de produto.", "Modules confirmed in the current scope and their product relationships."),
        items: [
          { id: "identity", label: l("Identidade", "Identity"), type: l("Fundação", "Foundation"), responsibility: l("Mantém identidade, sessão e autorização para experiências protegidas.", "Owns identity, sessions and authorization for protected experiences."), details: l("A autenticação JWT é condicional no bootstrap; o contrato de identidade é separado da regra de domínio.", "JWT authentication is conditional in the bootstrap; the identity contract is separated from domain rules."), actors: [l("Estudante", "Student"), l("Docente", "Faculty")], outputs: [l("Sessão", "Session")], status: "implemented" },
          { id: "academic", label: l("Projetos Integradores", "Integrative Projects"), type: l("Domínio acadêmico", "Academic domain"), responsibility: l("Coordena propostas, equipes, bancas, avaliações e entregáveis.", "Coordinates proposals, teams, boards, evaluations and deliverables."), details: l("O domínio academic_pi concentra o ciclo acadêmico e seus vínculos institucionais.", "The academic_pi domain owns the academic lifecycle and institutional links."), actors: [l("Estudante", "Student"), l("Coordenação", "Coordination")], inputs: [l("Proposta", "Proposal")], status: "implemented" },
          { id: "extension", label: l("Extensão", "Extension"), type: l("Domínio acadêmico", "Academic domain"), responsibility: l("Organiza oportunidades, inscrições, atividades, horas e certificados.", "Organizes opportunities, applications, activities, hours and certificates."), details: l("As migrations V0012–V0016 tornam o fluxo rastreável.", "Migrations V0012–V0016 make the flow traceable."), actors: [l("Comunidade", "Community")], outputs: [l("Certificado", "Certificate")], status: "implemented" },
          { id: "portal", label: l("Portal público", "Public portal"), type: l("Descoberta", "Discovery"), responsibility: l("Apresenta catálogo e impactos para comunidade e parceiros.", "Presents catalog and impact to community and partners."), details: l("A exposição pública é uma fronteira de produto, não acesso direto às tabelas internas.", "Public discovery is a product boundary, not direct access to internal tables."), actors: [l("Comunidade", "Community")], inputs: [l("Metadados publicados", "Published metadata")], status: "implemented" },
          { id: "horizon", label: l("Horizonte 2027.1", "2027.1 horizon"), type: l("Futuro documentado", "Documented future"), responsibility: l("Agrupa itens fora do MVP confirmado.", "Groups items outside the confirmed MVP."), details: l("Visão de produto não é apresentada como capacidade entregue.", "Product vision is not presented as delivered capability."), status: "future" },
        ],
        connections: [{ from: "identity", to: "academic", label: l("acesso", "access") }, { from: "identity", to: "extension", label: l("acesso", "access") }, { from: "academic", to: "portal", label: l("publicação", "publication") }, { from: "extension", to: "portal", label: l("impacto", "impact") }],
      },
      {
        id: "identity",
        title: l("Fronteira de identidade e acesso", "Identity and access boundary"),
        description: l("A sessão autentica; a política decide o que cada papel pode fazer.", "The session authenticates; policy decides what each role can do."),
        items: [
          { id: "subject", label: l("Sujeito autenticado", "Authenticated subject"), type: l("Sessão", "Session"), responsibility: l("Representa o usuário atual e seus claims de papel.", "Represents the current user and role claims."), details: l("O backend emite access token RS256 e persiste refresh tokens quando há datasource.", "The backend issues an RS256 access token and persists refresh tokens when a datasource is configured."), inputs: [l("Credenciais", "Credentials")], outputs: [l("Bearer token", "Bearer token")], status: "implemented" },
          { id: "policy", label: l("Política RBAC", "RBAC policy"), type: l("Autorização", "Authorization"), responsibility: l("Aplica negação por padrão, papéis, permissões e escopos.", "Applies default deny, roles, permissions and scopes."), details: l("O catálogo de rotas define respostas 401/403/503.", "The route catalog defines 401/403/503 responses."), dependencies: [l("Roles", "Roles"), l("Permissions", "Permissions")], status: "implemented" },
          { id: "protected", label: l("Módulo protegido", "Protected module"), type: l("Domínio", "Domain"), responsibility: l("Recebe chamadas autorizadas para academic_pi, extension e coordenação.", "Receives authorized calls for academic_pi, extension and coordination."), details: l("Fronteiras de módulo mantêm regras fora do componente shared.", "Module boundaries keep rules outside shared."), dependencies: [l("Política RBAC", "RBAC policy")], status: "implemented" },
        ],
        connections: [{ from: "subject", to: "policy", label: l("claims", "claims") }, { from: "policy", to: "protected", label: l("401 / 403", "401 / 403") }],
      },
      {
        id: "data",
        title: l("Arquitetura de dados", "Data architecture"),
        description: l("Schemas de domínio isolam identidade, acadêmico, extensão e trilhas técnicas.", "Domain schemas isolate identity, academic, extension and technical trails."),
        items: [
          { id: "auth-data", label: l("auth", "auth"), type: l("Schema", "Schema"), responsibility: l("Usuários, identidades, sessões e recuperação.", "Users, identities, sessions and recovery."), details: l("V0003 e V0004 definem identidade acadêmica, sessão, expiração e revogação.", "V0003 and V0004 define academic identity, sessions, expiry and revocation."), outputs: [l("Identidade vinculada", "Linked identity")], status: "implemented" },
          { id: "academic-data", label: l("academic_pi", "academic_pi"), type: l("Schema", "Schema"), responsibility: l("Projetos, participação, avaliações, impacto e entregáveis.", "Projects, participation, evaluations, impact and deliverables."), details: l("O domínio evolui por migrations incrementais desde V0008.", "The domain evolves through incremental migrations since V0008."), dependencies: [l("auth.user", "auth.user")], status: "implemented" },
          { id: "extension-data", label: l("extension", "extension"), type: l("Schema", "Schema"), responsibility: l("Oportunidades, inscrições, atividades, horas e certificados.", "Opportunities, applications, activities, hours and certificates."), details: l("O domínio tem migrations próprias e seeds sintéticos.", "The domain has its own migrations and synthetic seeds."), dependencies: [l("auth.user", "auth.user")], status: "implemented" },
          { id: "audit-data", label: l("audit", "audit"), type: l("Trilha técnica", "Technical trail"), responsibility: l("Registra eventos técnicos e auditoria institucional.", "Records technical events and institutional audit."), details: l("public.audit_event e institutional.audit_log explicitam propósitos distintos.", "public.audit_event and institutional.audit_log make distinct purposes explicit."), outputs: [l("Evidência operacional", "Operational evidence")], status: "implemented" },
        ],
        connections: [{ from: "auth-data", to: "academic-data", label: l("vínculo", "link") }, { from: "auth-data", to: "extension-data", label: l("vínculo", "link") }, { from: "academic-data", to: "audit-data", label: l("evento", "event") }],
      },
      {
        id: "governance",
        title: l("Governança do produto", "Product governance"),
        description: l("A plataforma é organizada por visão, contratos, squads e gates de qualidade.", "The platform is organized by vision, contracts, squads and quality gates."),
        items: [
          { id: "vision", label: l("Visão e backlog", "Vision and backlog"), type: l("Produto", "Product"), responsibility: l("Traduz o problema institucional em escopo, prioridades e aceite.", "Translates the institutional problem into scope, priorities and acceptance."), details: l("A governança identifica Lead Product Owner / PO Coach e Product Owner, com plano MVP/V1.", "Governance identifies a Lead Product Owner / PO Coach and Product Owner, with an MVP/V1 plan."), actors: [l("Product Owner", "Product Owner")], outputs: [l("Backlog priorizado", "Prioritized backlog")], status: "documented" },
          { id: "squads", label: l("Squads funcionais", "Functional squads"), type: l("Entrega", "Delivery"), responsibility: l("Distribuem backend, frontend, banco, cloud/devops e qualidade.", "Distribute backend, frontend, database, cloud/devops and quality."), details: l("A organização multi-repositório torna responsabilidades revisáveis.", "The multi-repository organization makes responsibilities reviewable."), actors: [l("Backend", "Backend"), l("Frontend", "Frontend")], status: "documented" },
          { id: "contracts", label: l("Contratos e baseline", "Contracts and baseline"), type: l("Controle", "Control"), responsibility: l("Mantém OpenAPI 3.1, GitHub Flow e baseline por tag + SHA.", "Maintains OpenAPI 3.1, GitHub Flow and a tag + SHA baseline."), details: l("A tag ainda precisa ser publicada para habilitar o gate remoto de spec-compliance.", "The tag still needs publication to enable the remote spec-compliance gate."), dependencies: [l("Governança", "Governance")], status: "partial" },
        ],
        connections: [{ from: "vision", to: "squads", label: l("prioridade", "priority") }, { from: "squads", to: "contracts", label: l("entrega", "delivery") }],
      },
    ],
    sections: [
      {
        id: "context",
        title: l("Contexto institucional", "Institutional context"),
        body: l(
          "Conectando conhecimento, projetos e oportunidades: a plataforma nasceu para dar uma superfície comum a iniciativas acadêmicas que precisavam ser organizadas, acompanhadas e encontradas. Projetos Integradores e Extensão passam a compartilhar identidade, regras de acesso e um caminho de publicação para aproximar estudantes, docentes, coordenação, comunidade e potenciais parceiros — sem confundir objetivo de produto com impacto já medido.",
          "Connecting knowledge, projects and opportunities: the platform was created to give academic initiatives a common surface to be organized, followed and discovered. Integrative Projects and Extension share identity, access rules and a path to publication, bringing students, faculty, coordination, community and potential partners closer — without confusing product intent with measured impact.",
        ),
        references: ["uni-governance"],
      },
      {
        id: "solution",
        title: l("Visão de produto", "Product vision"),
        body: l("O produto não é apenas um CRUD acadêmico: cria uma superfície comum para organizar trabalho acadêmico, extensão e descoberta pública, mantendo fronteiras de domínio e de acesso. O valor está em tornar o ciclo legível para quem participa, coordena, publica e acompanha impacto.", "This is not just an academic CRUD: it creates a common surface for academic work, extension and public discovery while keeping domain and access boundaries. Its value is making the lifecycle legible to participants, coordinators, publishers and impact observers."),
        references: ["uni-governance", "uni-backend", "uni-frontend"],
      },
      {
        id: "identity",
        title: l("Identidade e acesso", "Identity and access"),
        body: l("O acesso combina sessão JWT condicional, vínculo acadêmico, papéis, permissões e catálogo de rotas. A política de negação por padrão separa autenticação de autorização: o token identifica o sujeito; a política decide se a operação pode alcançar um módulo protegido.", "Access combines conditional JWT sessions, academic linkage, roles, permissions and a route catalog. Default deny separates authentication from authorization: the token identifies the subject; policy decides whether an operation can reach a protected module."),
        references: ["uni-backend", "uni-db"],
      },
      {
        id: "data-architecture",
        title: l("Arquitetura de dados", "Data architecture"),
        body: l("Os schemas auth, academic_pi, extension, assets e institutional organizam o crescimento do produto. Migrations incrementais, seeds determinísticos e validação anti-PII permitem revisar a forma do banco sem expor dados pessoais ou afirmar maturidade operacional que a evidência não demonstra.", "The auth, academic_pi, extension, assets and institutional schemas organize product growth. Incremental migrations, deterministic seeds and anti-PII validation make the database shape reviewable without exposing personal data or claiming operational maturity not shown by evidence."),
        references: ["uni-db"],
      },
      {
        id: "governance",
        title: l("Governança e limites", "Governance and limits"),
        body: l("A governança transforma visão em backlog, organiza a colaboração entre Backend, Frontend, Banco de Dados, Cloud & DevOps e Qualidade, e usa contratos OpenAPI, GitHub Flow, critérios de aceite e gates como mecanismos de coordenação. A publicação em produção e resultados quantitativos não são afirmados porque não estão demonstrados nas fontes consultadas.", "Governance turns vision into backlog, organizes collaboration across Backend, Frontend, Database, Cloud & DevOps and Quality, and uses OpenAPI contracts, GitHub Flow, acceptance criteria and gates as coordination mechanisms. Production publication and quantitative results are not claimed because the consulted sources do not demonstrate them."),
        references: ["uni-governance", "uni-quality"],
      },
      {
        id: "validation",
        title: l("Validação, resultados e aprendizados", "Validation, results and learnings"),
        body: l("A base verificável é composta por testes de backend, validação de migrations e seeds, contratos, qualidade e fluxo frontend. O principal aprendizado de engenharia é tratar fronteiras entre módulos, papéis, dados e equipes como parte do produto. Resultados de negócio ainda não são publicados como evidência.", "The verifiable base consists of backend tests, migration and seed validation, contracts, quality and frontend flows. The main engineering learning is treating boundaries between modules, roles, data and teams as part of the product. Business results are not published as evidence yet."),
        references: ["uni-backend", "uni-db", "uni-quality"],
      },
      {
        id: "contribution",
        title: l("Minha contribuição", "My contribution"),
        body: l(
          "Atuei na liderança de produto e no coaching de PO: estruturei visão, requisitos, prioridades, critérios de aceite e a coordenação entre squads. A contribuição é de produto e governança; a implementação foi construída em colaboração com Backend, Frontend, Banco de Dados, Cloud & DevOps e Qualidade.",
          "I contributed through product leadership and PO coaching: shaping vision, requirements, priorities, acceptance criteria and cross-squad coordination. The contribution is product and governance focused; implementation was built collaboratively across Backend, Frontend, Database, Cloud & DevOps and Quality.",
        ),
        references: ["uni-governance"],
      },
    ],
    next: "fieldops",
  },
  {
    slug: "fieldops",
    id: "FIELDOPS / 003",
    title: l("FieldOps", "FieldOps"),
    category: l(
      "Inspeções técnicas · operações",
      "Technical inspections · operations",
    ),
    summary: l(
      "Plataforma para planejar, executar e revisar inspeções técnicas em campo.",
      "Platform for planning, executing and reviewing technical field inspections.",
    ),
    value: l(
      "Liga checklist, evidências, não conformidades e aprovação em um fluxo rastreável.",
      "Connects checklists, evidence, non-conformities and approval in a traceable workflow.",
    ),
    role: l(
      "O histórico registra contribuições na API, interface administrativa, mobile e documentação, em um produto desenvolvido por equipe.",
      "The history records contributions across the API, admin interface, mobile app and documentation within a team-built product.",
    ),
    cover: "fieldops",
    technologies: [
      {
        label: "Spring Boot 3.3.4",
        group: l("Backend", "Backend"),
        note: l(
          "REST, regras, segurança e auditoria.",
          "REST, business rules, security and audit.",
        ),
      },
      {
        label: "Angular 22",
        group: l("Web", "Web"),
        note: l(
          "Interface administrativa do supervisor.",
          "Supervisor administration interface.",
        ),
      },
      {
        label: "Expo SDK 57",
        group: l("Mobile", "Mobile"),
        note: l(
          "Execução de inspeções pelo técnico.",
          "Inspection execution for technicians.",
        ),
      },
      {
        label: "PostgreSQL 16",
        group: l("Dados", "Data"),
        note: l(
          "Persistência do ciclo de inspeção.",
          "Inspection lifecycle persistence.",
        ),
      },
    ],
    sources: [
      {
        id: "fieldops-api",
        label: "API README",
        path: "/home/lucianojr/Documents/fieldOps/API/README.md",
        kind: "readme",
      },
      {
        id: "fieldops-web",
        label: "Admin README",
        path: "/home/lucianojr/Documents/fieldOps/interface-administrativa/README.md",
        kind: "readme",
      },
      {
        id: "fieldops-mobile",
        label: "Mobile README",
        path: "/home/lucianojr/Documents/fieldOps/mobile/README.md",
        kind: "readme",
      },
      {
        id: "fieldops-compose",
        label: "Production Compose",
        path: "/home/lucianojr/Documents/fieldOps/API/docker-compose.prod.yml",
        kind: "config",
      },
    ],
    architecture: {
      context: {
        nodes: [
          {
            id: "field-tech",
            label: l("Técnico", "Technician"),
            type: l("Ator", "Actor"),
            responsibility: l(
              "Executa checklist, evidencia e não conformidades.",
              "Completes checklists, evidence and non-conformities.",
            ),
            references: ["fieldops-mobile"],
            level: "context",
            position: { x: 30, y: 140 },
          },
          {
            id: "field-platform",
            label: l("FieldOps", "FieldOps"),
            type: l("Sistema principal", "Main system"),
            responsibility: l(
              "Coordena planejamento, execução e revisão.",
              "Coordinates planning, execution and review.",
            ),
            references: ["fieldops-api"],
            level: "context",
            position: { x: 350, y: 140 },
          },
          {
            id: "field-supervisor",
            label: l("Supervisor", "Supervisor"),
            type: l("Ator", "Actor"),
            responsibility: l(
              "Planeja, revisa, aprova ou reprova.",
              "Plans, reviews, approves or rejects.",
            ),
            references: ["fieldops-web"],
            level: "context",
            position: { x: 700, y: 140 },
          },
        ],
        edges: [
          {
            id: "field-e1",
            source: "field-tech",
            target: "field-platform",
            label: l("REST + JWT", "REST + JWT"),
            references: ["fieldops-mobile"],
          },
          {
            id: "field-e2",
            source: "field-supervisor",
            target: "field-platform",
            label: l("REST + JWT", "REST + JWT"),
            references: ["fieldops-web"],
          },
        ],
      },
      containers: {
        nodes: [
          {
            id: "field-mobile",
            label: l("Aplicativo mobile", "Mobile app"),
            type: l("App de campo", "Field app"),
            technology: "Expo SDK 57 / React Native",
            responsibility: l(
              "Carteira do dia, QR Code, checklist, evidência e envio.",
              "Daily worklist, QR Code, checklist, evidence and submission.",
            ),
            references: ["fieldops-mobile"],
            level: "containers",
            position: { x: 20, y: 100 },
          },
          {
            id: "field-admin",
            label: l("Interface administrativa", "Admin interface"),
            type: l("Web do supervisor", "Supervisor web"),
            technology: "Angular 22",
            responsibility: l(
              "Cadastros, modelos, planejamento e revisão.",
              "Records, templates, planning and review.",
            ),
            references: ["fieldops-web"],
            level: "containers",
            position: { x: 360, y: 100 },
          },
          {
            id: "field-api",
            label: l("API", "API"),
            type: l("Servidor", "Server"),
            technology: "Java 21 / Spring Boot 3.3.4",
            responsibility: l(
              "Regras, autenticação, persistência e auditoria.",
              "Rules, authentication, persistence and audit.",
            ),
            references: ["fieldops-api"],
            level: "containers",
            position: { x: 700, y: 100 },
          },
          {
            id: "field-db",
            label: l("PostgreSQL + evidence", "PostgreSQL + evidence"),
            type: l("Persistência", "Persistence"),
            technology: "PostgreSQL 16 / filesystem",
            responsibility: l(
              "Inspeções, respostas e arquivos de evidência.",
              "Inspections, answers and evidence files.",
            ),
            references: ["fieldops-api", "fieldops-compose"],
            level: "containers",
            position: { x: 700, y: 280 },
          },
        ],
        edges: [
          {
            id: "field-c1",
            source: "field-mobile",
            target: "field-api",
            label: l("REST + JWT", "REST + JWT"),
            references: ["fieldops-mobile"],
          },
          {
            id: "field-c2",
            source: "field-admin",
            target: "field-api",
            label: l("REST + JWT", "REST + JWT"),
            references: ["fieldops-web"],
          },
          {
            id: "field-c3",
            source: "field-api",
            target: "field-db",
            label: l("JPA / audit", "JPA / audit"),
            references: ["fieldops-api"],
          },
        ],
      },
      components: {
        nodes: [
          {
            id: "field-planning",
            label: l("Planning", "Planning"),
            type: l("Módulo", "Module"),
            responsibility: l(
              "Cadastros, modelos e agendamento.",
              "Records, templates and scheduling.",
            ),
            references: ["fieldops-web", "fieldops-api"],
            level: "components",
            position: { x: 30, y: 100 },
          },
          {
            id: "field-inspection",
            label: l("Inspection", "Inspection"),
            type: l("Módulo", "Module"),
            responsibility: l(
              "Execução de checklist e respostas.",
              "Checklist execution and answers.",
            ),
            references: ["fieldops-mobile", "fieldops-api"],
            level: "components",
            position: { x: 390, y: 100 },
          },
          {
            id: "field-review",
            label: l("Review", "Review"),
            type: l("Módulo", "Module"),
            responsibility: l(
              "Revisão, aprovação, reprovação e não conformidades.",
              "Review, approval, rejection and non-conformities.",
            ),
            references: ["fieldops-web", "fieldops-api"],
            level: "components",
            position: { x: 740, y: 100 },
          },
        ],
        edges: [
          {
            id: "field-k1",
            source: "field-planning",
            target: "field-inspection",
            references: ["fieldops-api"],
          },
          {
            id: "field-k2",
            source: "field-inspection",
            target: "field-review",
            references: ["fieldops-api"],
          },
        ],
      },
    },
    useCases: [
      {
        id: "FIELD-UC01",
        title: l(
          "Executar e revisar inspeção",
          "Execute and review inspection",
        ),
        objective: l(
          "Levar uma inspeção planejada até a revisão auditada.",
          "Move a planned inspection through audited review.",
        ),
        actor: l("Técnico e supervisor", "Technician and supervisor"),
        preconditions: [
          l(
            "Inspeção atribuída e checklist disponível.",
            "Inspection is assigned and checklist is available.",
          ),
        ],
        trigger: l(
          "O técnico inicia a inspeção no dispositivo.",
          "The technician starts the inspection on the device.",
        ),
        outcome: l(
          "A inspeção é aprovada ou retorna para correção com motivo.",
          "The inspection is approved or returned for correction with a reason.",
        ),
        references: ["fieldops-api", "fieldops-mobile", "fieldops-web"],
        steps: [
          {
            id: "field-step-1",
            label: l("Receber carteira", "Receive worklist"),
            description: l(
              "O app consulta inspeções atribuídas ao técnico.",
              "The app queries inspections assigned to the technician.",
            ),
            components: ["field-mobile", "field-planning"],
            kind: "input",
          },
          {
            id: "field-step-2",
            label: l("Executar checklist", "Complete checklist"),
            description: l(
              "O técnico responde itens e registra evidências ou não conformidades.",
              "The technician answers items and records evidence or non-conformities.",
            ),
            components: ["field-mobile", "field-inspection"],
            kind: "process",
          },
          {
            id: "field-step-3",
            label: l("Enviar para revisão", "Submit for review"),
            description: l(
              "A API persiste respostas e altera o ciclo de status.",
              "The API persists answers and changes the status lifecycle.",
            ),
            components: ["field-api", "field-db", "field-inspection"],
            kind: "persist",
          },
          {
            id: "field-step-4",
            label: l("Aprovar ou reprovar", "Approve or reject"),
            description: l(
              "O supervisor revisa e aprova ou devolve com motivo.",
              "The supervisor reviews and approves or returns it with a reason.",
            ),
            components: ["field-admin", "field-review"],
            kind: "decision",
          },
        ],
      },
    ],
    decisions: [
      {
        title: l("API como ponto de encontro", "API as the meeting point"),
        context: l(
          "Os três repositórios documentam que mobile e web não se comunicam diretamente.",
          "The three repositories document that mobile and web do not communicate directly.",
        ),
        decision: l(
          "Concentrar regras e sincronização na API REST com JWT.",
          "Concentrate rules and synchronization in the REST API with JWT.",
        ),
        tradeoff: l(
          "Mantém uma fronteira clara e auditável, exigindo disponibilidade da API para sincronizar.",
          "Keeps a clear, auditable boundary, requiring API availability for synchronization.",
        ),
        status: "verified",
        references: ["fieldops-api", "fieldops-web", "fieldops-mobile"],
      },
      {
        title: l(
          "Evidência no fluxo, não em um dashboard",
          "Evidence in the workflow, not a dashboard",
        ),
        context: l(
          "A documentação descreve fotos, não conformidades e revisão como parte da inspeção.",
          "The documentation describes photos, non-conformities and review as part of the inspection.",
        ),
        decision: l(
          "Modelar evidência como parte do ciclo de inspeção.",
          "Model evidence as part of the inspection lifecycle.",
        ),
        tradeoff: l(
          "A revisão fica rastreável, com mais estados e casos de correção para testar.",
          "Review becomes traceable, with more states and correction cases to test.",
        ),
        status: "verified",
        references: ["fieldops-api", "fieldops-mobile"],
      },
    ],
    sections: [
      {
        id: "context",
        title: l("Problema operacional", "Operational problem"),
        body: l(
          "Uma inspeção precisa atravessar planejamento, execução em campo e revisão, inclusive quando o técnico está sem sinal. O sistema separa esses papéis e preserva a trilha de auditoria.",
          "An inspection must move through planning, field execution and review, including when the technician is offline. The system separates these roles and preserves an audit trail.",
        ),
        references: ["fieldops-api", "fieldops-mobile"],
      },
      {
        id: "contribution",
        title: l("Minha contribuição", "My contribution"),
        body: l(
          "O histórico dos repositórios registra trabalho de Luciano na API, interface administrativa, aplicativo mobile e documentação; a arquitetura e a entrega foram coletivas.",
          "Repository history records Luciano's work across the API, admin interface, mobile app and documentation; architecture and delivery were collaborative.",
        ),
        references: ["fieldops-api", "fieldops-web", "fieldops-mobile"],
      },
    ],
    next: "ai-fraud-detection",
  },
];

const extraUseCases: Record<string, UseCase[]> = {
  "ai-fraud-detection": [
    {
      id: "CASE-UC02",
      title: l("Detectar Card Testing", "Detect Card Testing"),
      objective: l(
        "Encontrar tentativas repetidas de validação de cartões antes que se tornem um incidente maior.",
        "Find repeated card-validation attempts before they become a larger incident.",
      ),
      actor: l("Pipeline de detecção", "Detection pipeline"),
      preconditions: [
        l(
          "Dados do cenário RF01 estão disponíveis para processamento.",
          "RF01 scenario data is available for processing.",
        ),
      ],
      trigger: l(
        "Uma execução de detecção é iniciada.",
        "A detection run is started.",
      ),
      outcome: l(
        "Sinais RF01 são persistidos para revisão no monitor.",
        "RF01 signals are persisted for review in the monitor.",
      ),
      steps: [
        {
          id: "case-card-1",
          label: l("Receber transações", "Receive transactions"),
          description: l(
            "A execução lê o conjunto de transações do cenário e aplica o contrato da API.",
            "The run reads the scenario transaction set and applies the API contract.",
          ),
          components: ["case-worker", "case-postgres"],
          kind: "input",
        },
        {
          id: "case-card-2",
          label: l("Aplicar regra RF01", "Apply RF01 rule"),
          description: l(
            "A regra determinística identifica o padrão de Card Testing documentado no projeto.",
            "The deterministic rule identifies the Card Testing pattern documented by the project.",
          ),
          components: ["case-rf01", "case-worker"],
          kind: "process",
        },
        {
          id: "case-card-3",
          label: l("Persistir incidente", "Persist incident"),
          description: l(
            "O resultado passa pelo quality gate e fica disponível para investigação.",
            "The result passes the quality gate and becomes available for investigation.",
          ),
          components: ["case-evidence", "case-postgres"],
          kind: "output",
        },
      ],
      alternateFlows: [
        l(
          "Se a qualidade do conjunto não passa no gate, a execução é bloqueada.",
          "If dataset quality does not pass the gate, the run is blocked.",
        ),
      ],
      exceptions: [
        l(
          "A integração Gemini não é necessária para esta detecção determinística.",
          "The Gemini integration is not required for this deterministic detection.",
        ),
      ],
      references: ["case-readme", "case-api"],
    },
    {
      id: "CASE-UC03",
      title: l("Detectar Pix Smurfing", "Detect Pix Smurfing"),
      objective: l(
        "Relacionar múltiplas transações de Pix ao padrão RF03 configurado no projeto.",
        "Relate multiple Pix transactions to the RF03 pattern configured in the project.",
      ),
      actor: l("Pipeline de detecção", "Detection pipeline"),
      preconditions: [
        l(
          "Dados do cenário RF03 estão disponíveis.",
          "RF03 scenario data is available.",
        ),
      ],
      trigger: l(
        "O operador ou uma execução agenda a detecção RF03.",
        "An operator or a run schedules RF03 detection.",
      ),
      outcome: l(
        "O sinal é convertido em incidente com evidências consultáveis.",
        "The signal becomes an incident with queryable evidence.",
      ),
      steps: [
        {
          id: "case-pix-1",
          label: l("Agrupar transações", "Group transactions"),
          description: l(
            "O processo organiza as transações pelas entidades usadas na regra.",
            "The process organizes transactions by the entities used by the rule.",
          ),
          components: ["case-worker", "case-postgres"],
          kind: "process",
        },
        {
          id: "case-pix-2",
          label: l("Aplicar regra RF03", "Apply RF03 rule"),
          description: l(
            "A detecção determinística procura o cenário de Pix Smurfing implementado.",
            "The deterministic detector looks for the implemented Pix Smurfing scenario.",
          ),
          components: ["case-rf03", "case-worker"],
          kind: "process",
        },
        {
          id: "case-pix-3",
          label: l("Relacionar evidências", "Relate evidence"),
          description: l(
            "O incidente mantém o vínculo entre regra, transações e evidências.",
            "The incident keeps the relationship between rule, transactions and evidence.",
          ),
          components: ["case-evidence", "case-postgres"],
          kind: "output",
        },
      ],
      alternateFlows: [
        l(
          "O operador pode abrir o incidente e seguir para o Graph Explorer.",
          "The operator can open the incident and continue to Graph Explorer.",
        ),
      ],
      references: ["case-readme", "case-api"],
    },
    {
      id: "CASE-UC04",
      title: l(
        "Analisar relações e contexto",
        "Analyze relationships and context",
      ),
      objective: l(
        "Explorar entidades conectadas para ampliar a investigação de um incidente.",
        "Explore connected entities to extend an incident investigation.",
      ),
      actor: l("Operador forense", "Forensic operator"),
      preconditions: [
        l(
          "Incidente e evidências estão persistidos.",
          "Incident and evidence are persisted.",
        ),
      ],
      trigger: l(
        "O operador abre o Graph Explorer a partir de um incidente.",
        "The operator opens Graph Explorer from an incident.",
      ),
      outcome: l(
        "Caminhos de 1 a 3 saltos ficam disponíveis para análise.",
        "One-to-three-hop paths become available for analysis.",
      ),
      steps: [
        {
          id: "case-graph-1",
          label: l("Consultar entidades", "Query entities"),
          description: l(
            "A interface envia a consulta de relacionamento para a API.",
            "The interface sends the relationship query to the API.",
          ),
          components: ["case-frontend", "case-api-container"],
          kind: "input",
        },
        {
          id: "case-graph-2",
          label: l("Calcular caminhos", "Calculate paths"),
          description: l(
            "Os módulos de grafo percorrem as relações persistidas.",
            "The graph modules traverse persisted relationships.",
          ),
          components: ["case-graph", "case-postgres"],
          kind: "process",
        },
        {
          id: "case-graph-3",
          label: l("Revisar contexto", "Review context"),
          description: l(
            "O operador compara o caminho com as evidências do incidente.",
            "The operator compares the path with the incident evidence.",
          ),
          components: ["case-evidence", "case-graph"],
          kind: "output",
        },
      ],
      alternateFlows: [
        l(
          "Uma análise complementar com Gemini pode ser acionada quando a configuração estiver disponível.",
          "A complementary Gemini analysis can be triggered when configuration is available.",
        ),
      ],
      exceptions: [
        l(
          "BigQuery e Property Graph permanecem como referências de evolução, não como runtime local atual.",
          "BigQuery and Property Graph remain evolution references, not the current local runtime.",
        ),
      ],
      references: ["case-api", "case-graph"],
    },
  ],
  unisenai: [
    {
      id: "UNI-UC02",
      title: l("Consultar o catálogo público", "Browse the public catalog"),
      objective: l(
        "Permitir que comunidade e parceiros encontrem projetos publicados.",
        "Let the community and partners find published projects.",
      ),
      actor: l("Comunidade externa", "External community"),
      preconditions: [
        l(
          "Há projetos com publicação pública aprovada.",
          "Projects with approved public publication exist.",
        ),
      ],
      trigger: l(
        "A pessoa acessa o portal e aplica filtros.",
        "A person opens the portal and applies filters.",
      ),
      outcome: l(
        "O catálogo apresenta projetos e informações públicas.",
        "The catalog presents projects and public information.",
      ),
      steps: [
        {
          id: "uni-catalog-1",
          label: l("Abrir portal", "Open portal"),
          description: l(
            "O frontend SSR carrega a entrada pública da plataforma.",
            "The SSR frontend loads the platform public entry point.",
          ),
          components: ["uni-frontend-app", "uni-portal"],
          kind: "input",
        },
        {
          id: "uni-catalog-2",
          label: l("Filtrar projetos", "Filter projects"),
          description: l(
            "O módulo portal consulta o catálogo conforme os critérios disponíveis.",
            "The portal module queries the catalog using the available criteria.",
          ),
          components: ["uni-portal", "uni-database"],
          kind: "process",
        },
        {
          id: "uni-catalog-3",
          label: l("Abrir detalhe", "Open detail"),
          description: l(
            "O projeto publicado é exibido com seu contexto institucional.",
            "The published project is displayed with its institutional context.",
          ),
          components: ["uni-portal", "uni-frontend-app"],
          kind: "output",
        },
      ],
      references: ["uni-frontend", "uni-backend"],
    },
    {
      id: "UNI-UC03",
      title: l("Gerir um Projeto Integrador", "Manage an Integrative Project"),
      objective: l(
        "Organizar proposta, equipe, banca, avaliação e entregáveis em um fluxo acadêmico.",
        "Organize proposal, team, board, evaluation and deliverables in an academic flow.",
      ),
      actor: l("Equipe acadêmica", "Academic team"),
      preconditions: [
        l(
          "Usuário autenticado com perfil compatível.",
          "User is authenticated with a compatible role.",
        ),
      ],
      trigger: l(
        "Uma proposta de Projeto Integrador é criada ou atualizada.",
        "An Integrative Project proposal is created or updated.",
      ),
      outcome: l(
        "O projeto mantém seu ciclo acadêmico e seus registros persistidos.",
        "The project keeps its academic lifecycle and persisted records.",
      ),
      steps: [
        {
          id: "uni-pi-1",
          label: l("Autenticar perfil", "Authenticate profile"),
          description: l(
            "Auth valida a sessão e as permissões do perfil acadêmico.",
            "Auth validates the academic profile session and permissions.",
          ),
          components: ["uni-auth"],
          kind: "input",
        },
        {
          id: "uni-pi-2",
          label: l("Coordenar proposta", "Coordinate proposal"),
          description: l(
            "O módulo Academic PI organiza proposta, equipe e entregáveis.",
            "The Academic PI module organizes proposal, team and deliverables.",
          ),
          components: ["uni-academic", "uni-database"],
          kind: "process",
        },
        {
          id: "uni-pi-3",
          label: l("Registrar avaliação", "Record evaluation"),
          description: l(
            "Bancas, notas e entregáveis compõem o registro acadêmico do projeto.",
            "Boards, grades and deliverables compose the project academic record.",
          ),
          components: ["uni-academic", "uni-database"],
          kind: "persist",
        },
      ],
      alternateFlows: [
        l(
          "A interface pode retornar o fluxo para ajustes antes da conclusão.",
          "The interface can return the flow for adjustments before completion.",
        ),
      ],
      references: ["uni-backend", "uni-db"],
    },
    {
      id: "UNI-UC04",
      title: l("Participar de uma atividade", "Participate in an activity"),
      objective: l(
        "Conectar identidade, inscrição, horas e certificados na extensão universitária.",
        "Connect identity, enrollment, hours and certificates in university extension.",
      ),
      actor: l("Estudante ou participante", "Student or participant"),
      preconditions: [
        l(
          "Atividade ou edital de extensão está disponível.",
          "An extension activity or call is available.",
        ),
      ],
      trigger: l(
        "A pessoa inicia uma inscrição autenticada.",
        "The person starts an authenticated application.",
      ),
      outcome: l(
        "A participação é registrada no módulo de extensão.",
        "Participation is recorded in the extension module.",
      ),
      steps: [
        {
          id: "uni-ext-1",
          label: l("Entrar na plataforma", "Sign in"),
          description: l(
            "A identidade institucional cria o contexto da sessão.",
            "Institutional identity creates the session context.",
          ),
          components: ["uni-auth", "uni-frontend-app"],
          kind: "input",
        },
        {
          id: "uni-ext-2",
          label: l("Inscrever-se", "Apply"),
          description: l(
            "Extension registra a inscrição e as atividades relacionadas.",
            "Extension records the application and related activities.",
          ),
          components: ["uni-extension", "uni-database"],
          kind: "process",
        },
        {
          id: "uni-ext-3",
          label: l("Consolidar participação", "Consolidate participation"),
          description: l(
            "Horas e certificados são tratados pelo fluxo documentado do módulo.",
            "Hours and certificates are handled by the module documented flow.",
          ),
          components: ["uni-extension", "uni-database"],
          kind: "output",
        },
      ],
      references: ["uni-backend", "uni-db"],
    },
  ],
  fieldops: [
    {
      id: "FIELD-UC02",
      title: l("Planejar uma inspeção", "Plan an inspection"),
      objective: l(
        "Transformar modelos e agenda em uma inspeção atribuída a um técnico.",
        "Turn templates and scheduling into an inspection assigned to a technician.",
      ),
      actor: l("Supervisor", "Supervisor"),
      preconditions: [
        l(
          "Supervisor autenticado e modelos disponíveis.",
          "Supervisor is authenticated and templates are available.",
        ),
      ],
      trigger: l(
        "O supervisor cria uma agenda de inspeção.",
        "The supervisor creates an inspection schedule.",
      ),
      outcome: l(
        "A inspeção aparece na carteira do técnico.",
        "The inspection appears in the technician worklist.",
      ),
      steps: [
        {
          id: "field-plan-1",
          label: l("Configurar checklist", "Configure checklist"),
          description: l(
            "A interface administrativa envia o modelo para a API.",
            "The admin interface sends the template to the API.",
          ),
          components: ["field-admin", "field-planning", "field-api"],
          kind: "input",
        },
        {
          id: "field-plan-2",
          label: l("Atribuir técnico", "Assign technician"),
          description: l(
            "A API persiste a agenda e o responsável pela execução.",
            "The API persists the schedule and execution owner.",
          ),
          components: ["field-planning", "field-api", "field-db"],
          kind: "persist",
        },
        {
          id: "field-plan-3",
          label: l("Disponibilizar carteira", "Publish worklist"),
          description: l(
            "O app consulta a inspeção atribuída no próximo acesso.",
            "The app queries the assigned inspection on the next access.",
          ),
          components: ["field-mobile", "field-api"],
          kind: "output",
        },
      ],
      references: ["fieldops-api", "fieldops-web", "fieldops-mobile"],
    },
    {
      id: "FIELD-UC03",
      title: l(
        "Sincronizar uma inspeção offline",
        "Sync an offline inspection",
      ),
      objective: l(
        "Preservar respostas e evidências quando a execução em campo perde conectividade.",
        "Preserve answers and evidence when field execution loses connectivity.",
      ),
      actor: l("Técnico", "Technician"),
      preconditions: [
        l(
          "A inspeção foi carregada no dispositivo.",
          "The inspection was loaded on the device.",
        ),
      ],
      trigger: l(
        "O técnico responde itens sem conexão estável.",
        "The technician answers items without stable connectivity.",
      ),
      outcome: l(
        "A fila local envia os dados quando a API volta a estar disponível.",
        "The local queue sends data when the API becomes available again.",
      ),
      steps: [
        {
          id: "field-offline-1",
          label: l("Salvar localmente", "Save locally"),
          description: l(
            "O app mantém respostas e fotos na fila offline.",
            "The app keeps answers and photos in the offline queue.",
          ),
          components: ["field-mobile"],
          kind: "persist",
        },
        {
          id: "field-offline-2",
          label: l("Retomar conexão", "Recover connection"),
          description: l(
            "O mecanismo de sincronização detecta a disponibilidade da API.",
            "The sync mechanism detects API availability.",
          ),
          components: ["field-mobile", "field-api"],
          kind: "process",
        },
        {
          id: "field-offline-3",
          label: l("Enviar pendências", "Upload pending data"),
          description: l(
            "Respostas e evidências são transmitidas e persistidas no backend.",
            "Answers and evidence are transmitted and persisted in the backend.",
          ),
          components: ["field-mobile", "field-api", "field-db"],
          kind: "output",
        },
      ],
      alternateFlows: [
        l(
          "Itens que falham permanecem na fila para uma nova tentativa.",
          "Failed items remain queued for another attempt.",
        ),
      ],
      exceptions: [
        l(
          "O projeto não apresenta um modo de comunicação direta entre mobile e interface web.",
          "The project does not use direct communication between mobile and web interface.",
        ),
      ],
      references: ["fieldops-mobile", "fieldops-api"],
    },
  ],
};

for (const project of projects) {
  project.useCases.push(...(extraUseCases[project.slug] ?? []));
}

// Keep the public narrative focused on distinct flows; the earlier additions
// are retained in history but do not duplicate the audited catalog cases.
const unisenai = projects.find((project) => project.slug === "unisenai");
if (unisenai) {
  unisenai.useCases = unisenai.useCases.filter(
    (useCase) => !["UNI-UC06", "UNI-UC07", "UNI-UC08"].includes(useCase.id),
  );
}

projects[0].sections.push(
  {
    id: "solution",
    title: l("Solução desenvolvida", "Developed solution"),
    body: l(
      "O MVP combina regras determinísticas, persistência de incidentes, consulta de evidências e exploração de caminhos em grafo. A integração com Gemini aparece como análise complementar configurável, separada do núcleo de detecção.",
      "The MVP combines deterministic rules, incident persistence, evidence queries and graph-path exploration. Gemini appears as a configurable complementary analysis, separate from the detection core.",
    ),
    references: ["case-readme", "case-api"],
  },
  {
    id: "challenges",
    title: l("Desafios e aprendizados", "Challenges & learnings"),
    body: l(
      "O desafio central é manter a investigação explicável: cada sinal precisa retornar ao incidente, à evidência e ao relacionamento consultado. A separação entre runtime local e integrações futuras mantém o fluxo reproduzível.",
      "The central challenge is keeping investigation explainable: every signal must lead back to the incident, evidence and queried relationship. Separating the local runtime from future integrations keeps the flow reproducible.",
    ),
    references: ["case-readme", "case-api"],
  },
);
projects[1].sections.push(
  {
    id: "solution",
    title: l("Solução desenvolvida", "Developed solution"),
    body: l(
      "A plataforma organiza identidade, Projetos Integradores, Extensão Universitária e portal público em módulos de domínio, com frontend SSR, contratos de backend e persistência versionada.",
      "The platform organizes identity, Integrative Projects, University Extension and the public portal into domain modules, with an SSR frontend, backend contracts and versioned persistence.",
    ),
    references: ["uni-backend", "uni-frontend", "uni-db"],
  },
  {
    id: "challenges",
    title: l("Desafios e aprendizados", "Challenges & learnings"),
    body: l(
      "O principal desafio é coordenar fronteiras de produto e de código: contratos, permissões, migrations e responsabilidades de squads precisam evoluir sem transformar o monólito em dependências cruzadas.",
      "The main challenge is coordinating product and code boundaries: contracts, permissions, migrations and squad responsibilities must evolve without turning the monolith into cross-module coupling.",
    ),
    references: ["uni-governance", "uni-backend"],
  },
);
projects[2].sections.push(
  {
    id: "solution",
    title: l("Solução desenvolvida", "Developed solution"),
    body: l(
      "FieldOps separa a operação em três superfícies: planejamento e revisão na interface administrativa, execução no app mobile e regras, autenticação, persistência e auditoria na API.",
      "FieldOps separates the operation into three surfaces: planning and review in the admin interface, execution in the mobile app, and rules, authentication, persistence and audit in the API.",
    ),
    references: ["fieldops-api", "fieldops-web", "fieldops-mobile"],
  },
  {
    id: "challenges",
    title: l("Desafios e aprendizados", "Challenges & learnings"),
    body: l(
      "A operação em campo exige tratar conectividade como parte do fluxo. A fila offline do mobile, o envio de evidências e a transição para revisão precisam preservar estados compreensíveis para técnico e supervisor.",
      "Field operation requires treating connectivity as part of the flow. The mobile offline queue, evidence upload and transition to review must preserve understandable states for technician and supervisor.",
    ),
    references: ["fieldops-mobile", "fieldops-api"],
  },
);

projects[0].publicResources = [];
projects[0].seo = {
  title: l(
    "AI Fraud Detection — Estudo de caso",
    "AI Fraud Detection — Case study",
  ),
  description: l(
    "Detecção determinística, evidências e exploração de relacionamentos em um MVP antifraude local.",
    "Deterministic detection, evidence and relationship exploration in a local antifraud MVP.",
  ),
};
projects[1].publicResources = [
  {
    label: l("Governança UniSENAI", "UniSENAI governance"),
    url: "https://github.com/UniSENAI-Sorocaba/plataforma-governance",
    kind: "repository",
  },
  {
    label: l("Backend da plataforma", "Platform backend"),
    url: "https://github.com/UniSENAI-Sorocaba/plataforma-backend",
    kind: "repository",
  },
  {
    label: l("Frontend da plataforma", "Platform frontend"),
    url: "https://github.com/UniSENAI-Sorocaba/plataforma-frontend",
    kind: "repository",
  },
  {
    label: l("Banco de dados", "Database"),
    url: "https://github.com/UniSENAI-Sorocaba/plataforma-database",
    kind: "repository",
  },
];
projects[1].seo = {
  title: l(
    "UniSENAI Digital Platform — Estudo de caso",
    "UniSENAI Digital Platform — Case study",
  ),
  description: l(
    "Produto institucional modular para projetos acadêmicos, extensão, identidade e catálogo público.",
    "Modular institutional product for academic projects, extension, identity and public catalog.",
  ),
};
projects[2].publicResources = [
  {
    label: l("API FieldOps", "FieldOps API"),
    url: "https://github.com/Project-FielOps/API",
    kind: "repository",
  },
  {
    label: l("Interface administrativa", "Admin interface"),
    url: "https://github.com/Project-FielOps/interface-administrativa",
    kind: "repository",
  },
  {
    label: l("Aplicativo mobile", "Mobile app"),
    url: "https://github.com/Project-FielOps/aplicativo-mobile",
    kind: "repository",
  },
  {
    label: l("Documentação FieldOps", "FieldOps documentation"),
    url: "https://github.com/Project-FielOps/Docs",
    kind: "documentation",
  },
];
projects[2].seo = {
  title: l("FieldOps — Estudo de caso", "FieldOps — Case study"),
  description: l(
    "Planejamento, execução mobile, evidências e revisão de inspeções técnicas em campo.",
    "Planning, mobile execution, evidence and review for technical field inspections.",
  ),
};

export const projectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
