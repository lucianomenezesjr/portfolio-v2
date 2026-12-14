# Technical Evidence Matrix

Status: matriz editorial interna. A presença de uma dependência em um repositório não é considerada evidência suficiente de domínio individual. Cada linha combina fonte documental, contexto e limite de atribuição.

| Tecnologia/competência | Domínio | Contexto de utilização | Projeto ou experiência | Fonte | Evidência encontrada | Classificação |
|---|---|---|---|---|---|---|
| C# / .NET | Backend | APIs, regras de negócio e prevenção/detecção de fraude | 2RPnet | Experience; currículo | Cargo e contribuições descrevem desenvolvimento backend e rotinas de fraude | profissional |
| ASP.NET Core | Backend | Endpoints REST e regras de negócio | 2RPnet | Experience; currículo | Experiência de estágio e stack declarada no currículo | profissional |
| Python | Backend / IA | APIs e integração de IA | 2RPnet; Invoice API; Gepeto | Experience; currículo | FastAPI, projetos e resumo profissional documentados | profissional + pessoal/experimental |
| FastAPI | Backend | APIs REST e serviços de projetos | 2RPnet; AI Fraud Detection; Invoice API; Gepeto | Experience; docs de projetos; currículo | Uso descrito nas fontes, com limites de atribuição por projeto | profissional + pessoal/experimental |
| Java / Spring Boot | Backend | Plataforma institucional e API de inspeções | UniSENAI; FieldOps | docs/08-project-case-studies.md; READMEs locais | Stack do produto confirmada; participação individual não equivale a autoria integral | equipe/profissional documentado |
| APIs REST | Backend | Integrações entre frontend, serviços e clientes | 2RPnet; AI Fraud Detection; FieldOps | Experience; READMEs | Endpoints, contratos e arquitetura descritos | profissional + projeto de equipe |
| SQL | Data Engineering | Consultas, investigação de inconsistências e modelagem | 2RPnet; AI Fraud Detection | Experience; currículo; README pi-c1 | Uso explícito em contribuições e runtime local | profissional |
| SQL Server | Data Engineering | Contexto de dados em atuação profissional atual | 2RPnet | informação confirmada pelo proprietário | Tecnologia adicionada à apresentação pública por confirmação direta; detalhes de responsabilidade não publicados | profissional — proprietário confirmado |
| BigQuery | Data Engineering | Views analíticas, classificação e dashboard | 2RPnet | Experience; currículo | Destaques descrevem consultas/views e modernização de dashboard | profissional |
| PostgreSQL | Data Engineering | Persistência operacional e migrations | AI Fraud Detection; UniSENAI; FieldOps | docs/08-project-case-studies.md; READMEs | Runtimes e versões documentados; responsabilidade individual varia por projeto | profissional + projeto de equipe |
| React | Frontend | Dashboards, interfaces e integração com APIs | 2RPnet; AI Fraud Detection; Gepeto | Experience; READMEs; currículo | Uso descrito em experiência e projetos | profissional + pessoal/experimental |
| Next.js / TypeScript | Frontend | Portal e aplicações institucionais | UniSENAI; Portfolio V2 | docs/08-project-case-studies.md; código do portfólio | Stack confirmada; UniSENAI é entrega compartilhada | projeto de equipe + profissional |
| Angular | Frontend | Interface administrativa para supervisores | FieldOps | `/home/lucianojr/Documents/fieldOps/interface-administrativa/README.md` | Stack e função da interface documentadas | projeto de equipe |
| HTML / CSS | Frontend | Interfaces responsivas e System Interface | Portfolio V2; projetos web | código do portfólio; READMEs | Uso diretamente observável no produto e no portfólio | profissional + pessoal |
| Docker / Docker Compose | Cloud & Infrastructure | Bootstrap local e ambientes reproduzíveis | AI Fraud Detection; FieldOps | READMEs; docs/08-project-case-studies.md | Compose e containerização descritos para execução local | profissional + projeto |
| Git / GitHub Flow | Cloud & Infrastructure | Versionamento, revisão e colaboração | Portfolio V2; UniSENAI; projetos | histórico Git; governança UniSENAI; código | Fluxos e histórico disponíveis; não inferir senioridade operacional | profissional + projeto |
| AWS | Cloud & Infrastructure | Formação e infraestrutura de plataforma | UniSENAI; credencial AWS Academy | currículo; README governance | AWS e Terraform aparecem na arquitetura; credencial confirma formação, não especialização avançada | formação + projeto de equipe |
| GCP / BigQuery | Cloud & Infrastructure | Dados analíticos e formação cloud | 2RPnet | Experience; currículo; credencial Google Cloud | Contexto de BigQuery e certificado; não afirmar operação avançada de cloud | profissional + formação |
| Kubernetes | Cloud & Infrastructure | Competência declarada no currículo | não confirmado em projeto publicado | currículo local | Não há evidência de responsabilidade individual suficiente nos documentos auditados | a confirmar |
| CI/CD | Cloud & Infrastructure | Pipelines e gates de projeto | AI Fraud Detection | README pi-c1 | Pipeline e scripts de gate documentados; escopo individual não isolado | projeto |
| Gemini API | Applied AI | Extração de dados de documentos | Invoice API | currículo local | Projeto descrito explicitamente no currículo | pessoal/experimental |
| LLMs / agentes | Applied AI | Automação assistida e integração de aplicações | Gepeto; Invoice API | currículo; documentação de projeto | Projetos descrevem agentes e integração; não treinamento próprio | pessoal/experimental |
| MCP | Applied AI | Fluxos de agentes e integração com ferramentas | Gepeto | currículo; documentação local | Tecnologia explicitamente associada ao projeto experimental | pessoal/experimental |
| Ollama | Applied AI | Experimentação com modelos locais | Gepeto | currículo/documentação local | Associado à experimentação; profundidade operacional não quantificada | experimental |
| LangChain | Applied AI | Candidata na especificação | nenhum projeto confirmado | auditoria desta fase | Sem evidência suficiente publicada/local auditada | omitida |
| Fine-tuning / MLOps / treinamento distribuído | Applied AI | Não confirmado | nenhum | regras editoriais; fontes auditadas | Não há evidência suficiente; não publicar como competência | omitida |
| Automação Industrial | Automation & IoT | Formação técnica e integração físico-digital | IFSP — Campus Salto | Experience; currículo | Formação concluída explicitamente registrada | acadêmica/técnica |
| Raspberry Pi / IoT | Automation & IoT | Terminal e projeto experimental | Gepeto | currículo; documentação local | Projeto experimental descrito; não experiência industrial profissional | pessoal/experimental |

## Tecnologias deliberadamente não promovidas

MySQL, Kubernetes, LangChain, fine-tuning, MLOps e treinamento distribuído não são apresentados como competências consolidadas porque as fontes auditadas não isolam evidência suficiente de uso individual. SQL Server foi promovido apenas por confirmação direta do proprietário, sem extrapolar responsabilidades ou profundidade. AWS, GCP, CI/CD e Terraform permanecem contextualizados como formação, arquitetura de equipe ou suporte, sem indicadores arbitrários de proficiência.

## Regra de manutenção

Uma nova tecnologia só deve entrar na interface pública quando houver uma fonte identificável e um contexto de aplicação. Para projetos de equipe, registrar a tecnologia do produto separadamente da responsabilidade individual. Para experimentos, manter a classificação `pessoal/experimental` até que exista evidência profissional adicional.
