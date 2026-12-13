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

## Auditoria complementar — 2026-12-11

Os caminhos locais e IDs internos permanecem nesta camada de documentação/dados e não são renderizados para visitantes.

| Projeto | Repositórios revisados | Versões e participação documentadas |
| --- | --- | --- |
| AI Fraud Detection | `pi-c1`: README, API, módulo de grafo, compose e histórico Git | FastAPI, PostgreSQL, React + Vite e NetworkX; histórico registra commits de Luciano em implementação, testes, bootstrap local e documentação. O remote Bitbucket não foi promovido como link público. |
| UniSENAI | governance, backend, frontend e database | Java 21, Spring Boot 3.5.6, Next.js 16.4.6, TypeScript 5.9.3 e PostgreSQL 16; governança registra Luciano como Lead Product Owner / PO Coach, com entrega compartilhada por Product Owner e squads. |
| FieldOps | API, interface administrativa, mobile e Docs | Java 21/Spring Boot 3.3.4, Angular 22, Expo SDK 57 e PostgreSQL 16; histórico registra contribuições de Luciano na API, interface, mobile e documentação dentro de um produto de equipe. |

O texto público usa nomes de projeto e links GitHub públicos quando disponíveis. Limitações técnicas permanecem no registro interno e só aparecem na interface quando explicam runtime ou trade-offs.

## Audiovisual futuro

Não há dependência de vídeo na V1.0. A integração futura pode ser adicionada como mídia opcional por projeto; sem `film.src`, nenhum container é renderizado.

## Pendências explícitas

- Revisar com o proprietário as atribuições públicas antes da publicação final.
- Capturar interfaces reais adicionais somente quando os ambientes locais estiverem disponíveis sem expor dados sensíveis.
- Validar a publicação e o PR no GitHub após revisão visual.
