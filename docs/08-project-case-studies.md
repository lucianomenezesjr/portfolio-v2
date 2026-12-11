# Interactive Project Case Studies

## Estratégia V1.0

Os estudos de caso são a unidade principal de lançamento do Portfolio V2. Project Films permanecem preservados em `motion/` e foram movidos para a V1.1. A homepage não renderiza player, poster de vídeo ou espaço reservado quando não existe mídia aprovada.

## Fontes auditadas

| Projeto | Fonte principal | Evidência verificada | Limite público |
| --- | --- | --- | --- |
| AI Fraud Detection | `/home/lucianojr/pi-c1/README.md`, `api/README.md` | FastAPI, PostgreSQL local, React/Vite, RF01/RF03, incidentes, evidências, grafo 1–3 hops e execução assíncrona | BigQuery/Property Graph e métricas de produção não são runtime local confirmado |
| UniSENAI Digital Platform | `plataforma-governance/README.md`, `plataforma-backend/README.md`, `plataforma-database/README.md` | Java 21/Spring Boot 3, Next.js/TypeScript, PostgreSQL 16, módulos auth/academicpi/extension/portal, migrations e governança | Entregas individuais por módulo e estado de produção exigem fontes adicionais |
| FieldOps | `fieldOps/API/README.md`, `interface-administrativa/README.md`, `mobile/README.md` | API Spring Boot, web Angular, app Expo, PostgreSQL, REST/JWT, checklist, evidências, revisão e auditoria | Mapas, rastreamento e atribuição individual não são afirmados sem evidência |

## Modelo e interação

O modelo tipado vive em `lib/projects/types.ts` e separa `Project`, arquitetura C4, casos de uso, decisões, tecnologias e `SourceReference`. `validateProject` bloqueia IDs duplicados, edges inválidos e etapas que referenciam componentes inexistentes.

- `ArchitectureExplorer` usa `@xyflow/react` em modo somente leitura, com níveis Context, Containers e Components.
- `UseCaseExplorer` apresenta etapas verificáveis e destaca os componentes envolvidos no diagrama.
- A navegação interna usa `IntersectionObserver`, foco visível, teclado e alternativa textual no inspector.
- O canvas é carregado apenas nas rotas de estudo de caso; a homepage não importa React Flow.

## Audiovisual futuro

Não há dependência de vídeo na V1.0. A integração futura pode ser adicionada como mídia opcional por projeto; sem `film.src`, nenhum container é renderizado.

## Pendências explícitas

- Confirmar atribuições individuais com commits/PRs e autorização antes de transformar análises em fatos públicos.
- Capturar interfaces reais adicionais somente quando os ambientes locais estiverem disponíveis sem expor dados sensíveis.
- Validar a publicação e o PR no GitHub após revisão visual.
