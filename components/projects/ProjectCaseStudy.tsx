"use client";
import Link from "next/link";
import { useCallback, useState } from "react";
import type { Locale, Project } from "../../lib/projects/types";
import { copy, validateProject } from "../../lib/projects/types";
import ArchitectureExplorer from "./ArchitectureExplorer";
import ProjectNavigation from "./ProjectNavigation";
import UseCaseExplorer from "./UseCaseExplorer";
import UniSENAIExplorer from "./UniSENAIExplorer";
import UniSenaiEcosystemVisual from "./UniSenaiEcosystemVisual";
import { caseSectionLabel, caseSectionNumber, getCaseSections } from "../../lib/projects/section-config";

function Cover({ kind, title }: { kind: Project["cover"]; title: string }) {
  const labels = {
    fraud: ["SIGNALS", "RULES", "RELATIONSHIPS"],
    platform: ["IDENTITY", "INTEGRATIVE PROJECTS", "EXTENSION", "PUBLIC PORTAL"],
    fieldops: ["PLAN", "FIELD", "REVIEW"],
  };
  return (
    <div
      className={`project-cover cover-${kind}`}
      aria-label={`${title} visual system`}
      role="img"
    >
      <div className="cover-grid" />
      {kind === "fraud" ? (
        <div className="cover-fraud-flow" aria-hidden="true">
          <div className="cover-fraud-stage stage-input">
            <span className="cover-stage-index">01</span>
            <strong>TRANSACTIONS</strong>
            <small>card / pix</small>
          </div>
          <div className="cover-fraud-stage stage-rules">
            <span className="cover-stage-index">02</span>
            <strong>RF01 · RF03</strong>
            <small>deterministic rules</small>
          </div>
          <div className="cover-fraud-stage stage-incident">
            <span className="cover-stage-index">03</span>
            <strong>INCIDENT</strong>
            <small>evidence record</small>
          </div>
          <div className="cover-fraud-stage stage-investigation">
            <span className="cover-stage-index">04</span>
            <strong>INVESTIGATION</strong>
            <small>graph / analysis</small>
          </div>
          <i className="cover-fraud-line line-one" />
          <i className="cover-fraud-line line-two" />
          <i className="cover-fraud-line line-three" />
          <div className="cover-fraud-legend">LOCAL MVP / EXPLAINABLE FLOW</div>
        </div>
      ) : kind === "platform" ? (
        <div className="cover-system cover-platform-map">
          <svg viewBox="0 0 520 430" preserveAspectRatio="none" aria-hidden="true"><line x1="99" y1="150" x2="265" y2="51" /><line x1="99" y1="150" x2="265" y2="314" /><line x1="395" y1="51" x2="385" y2="189" /><line x1="345" y1="314" x2="385" y2="189" /></svg>
          {labels[kind].map((label, index) => <span className={`cover-node n${index + 1}`} key={label}>{label}</span>)}
        </div>
      ) : (
        <div className="cover-system">
          {labels[kind].map((label, index) => <span className={`cover-node n${index + 1}`} key={label}>{label}</span>)}
          <i className="cover-line l1" /><i className="cover-line l2" /><i className="cover-line l3" />
        </div>
      )}
      {kind !== "fraud" && (
        <div className="cover-signature">
          {kind === "platform" ? "MODULES / CONTRACTS" : "FIELD / API / REVIEW"}
        </div>
      )}
    </div>
  );
}

const sectionOrder = [
  "context",
  "solution",
  "architecture",
  "use-cases",
  "contribution",
  "decisions",
  "challenges",
  "stack",
  "resources",
];
const fraudSectionOrder = [
  "context",
  "solution",
  "architecture",
  "detection-engine",
  "data-pipeline",
  "graph-intelligence",
  "ai",
  "use-cases",
  "contribution",
  "decisions",
  "validation",
  "challenges",
  "stack",
  "resources",
];
const uniSectionOrder = [
  "context", "contribution", "solution", "delivery", "stack",
];

export default function ProjectCaseStudy({
  project,
  locale,
  next,
}: {
  project: Project;
  locale: Locale;
  next?: Project;
}) {
  const [focusIds, setFocusIds] = useState<string[]>([]);
  const pt = locale === "pt";
  const errors = validateProject(project);
  const focus = useCallback((ids: string[]) => setFocusIds(ids), []);
  const section = (id: string) =>
    project.sections.find((item) => item.id === id);
  const sectionLabels = {
    context: pt ? "03 / CONTEXTO E PROBLEMA" : "03 / CONTEXT & PROBLEM",
    solution: pt ? "04 / SOLUÇÃO DESENVOLVIDA" : "04 / DEVELOPED SOLUTION",
    contribution: pt ? "07 / MINHA CONTRIBUIÇÃO" : "07 / MY CONTRIBUTION",
    challenges: pt
      ? "09 / DESAFIOS E APRENDIZADOS"
      : "09 / CHALLENGES & LEARNINGS",
    "detection-engine": pt ? "05 / MOTOR DE DETECÇÃO" : "05 / DETECTION ENGINE",
    "data-pipeline": pt ? "06 / PIPELINE DE DADOS" : "06 / DATA PIPELINE",
    "graph-intelligence": pt
      ? "07 / GRAPH INTELLIGENCE"
      : "07 / GRAPH INTELLIGENCE",
    ai: pt ? "08 / IA ASSISTIVA" : "08 / ASSISTIVE AI",
    validation: pt
      ? "12 / VALIDAÇÃO E RESULTADOS"
      : "12 / VALIDATION & RESULTS",
    identity: pt ? "07 / IDENTIDADE E ACESSO" : "07 / IDENTITY & ACCESS",
    "data-architecture": pt ? "08 / ARQUITETURA DE DADOS" : "08 / DATA ARCHITECTURE",
    governance: pt ? "09 / GOVERNANÇA DO PRODUTO" : "09 / PRODUCT GOVERNANCE",
  };
  const orderedSections = getCaseSections(project).map((item) => item.id);
  return (
    <div className={`case-shell case-${project.slug}`}>
      <ProjectNavigation locale={locale} project={project} next={next} />
      <main className="case-main">
        <section className="case-hero" id="overview">
          <div className="eyebrow">
            {project.id} / {pt ? "VISÃO GERAL" : "OVERVIEW"}
          </div>
          <div className="case-hero-grid">
            <div>
              <h1>{copy(project.title, locale)}</h1>
              <p className="case-category">{copy(project.category, locale)}</p>
              <p className="case-summary">{copy(project.summary, locale)}</p>
              {project.slug !== "unisenai" && <p>{copy(project.value, locale)}</p>}
              <div className="case-actions">
                <a className="primary" href="#architecture">
                  {pt ? "Explorar arquitetura" : "Explore architecture"} ↓
                </a>
                <Link className="secondary" href={`/${locale}#work`}>
                  {pt ? "Voltar aos projetos" : "Back to work"}
                </Link>
              </div>
            </div>
            {project.slug === "unisenai" ? <UniSenaiEcosystemVisual locale={locale} /> : <Cover kind={project.cover} title={copy(project.title, locale)} />}
          </div>
          <div className="case-facts">
            <div>
              <span>{project.slug === "unisenai" ? (pt ? "Minha atuação" : "My contribution") : (pt ? "Atuação documentada" : "Documented role")}</span>
              <strong>{project.role ? copy(project.role, locale) : pt ? "Não publicado" : "Not published"}</strong>
            </div>
            <div>
              <span>{pt ? "Tecnologias" : "Technologies"}</span>
              <strong>{project.technologies.map((item) => item.label).join(" · ")}</strong>
            </div>
            {project.slug !== "unisenai" && <div>
              <span>{pt ? "Formato" : "Format"}</span>
              <strong>{pt ? "Estudo técnico interativo" : "Interactive technical study"}</strong>
            </div>}
          </div>
        </section>
        {orderedSections.map((id) => {
          if (id === "architecture")
            return (
              <ArchitectureExplorer
                project={project}
                locale={locale}
                focusIds={focusIds}
                key={id}
              />
            );
          if (id === "solution" && project.slug === "unisenai") {
            return (
              <section className="case-section solution-section" id={id} key={id}>
                <div className="eyebrow">{caseSectionNumber(project, id)} / {pt ? "SOLUÇÃO E ARQUITETURA" : "SOLUTION & ARCHITECTURE"}</div>
                <h2>{pt ? "Uma plataforma, quatro domínios conectados." : "One platform, four connected domains."}</h2>
                <p className="solution-lead">{pt ? "Identidade sustenta o acesso; Projetos Integradores organizam o ciclo acadêmico; Extensão estrutura oportunidades e participação; o Portal público amplia a descoberta para comunidade e parceiros." : "Identity supports access; Integrative Projects organize the academic lifecycle; Extension structures opportunities and participation; the public portal expands discovery for the community and partners."}</p>
                <div className="solution-domains">
                  {(pt ? [["01", "Identidade", "Sessão, papéis e autorização."], ["02", "Projetos Integradores", "Propostas, equipes, avaliações e entregáveis."], ["03", "Extensão Universitária", "Oportunidades, inscrições, atividades e certificados."], ["04", "Portal público", "Catálogo e divulgação de iniciativas."]] : [["01", "Identity", "Sessions, roles and authorization."], ["02", "Integrative Projects", "Proposals, teams, evaluations and deliverables."], ["03", "University Extension", "Opportunities, applications, activities and certificates."], ["04", "Public portal", "Initiative catalog and discovery."]]).map(([index, title, text]) => <article key={index}><span>{index}</span><h3>{title}</h3><p>{text}</p></article>)}
                </div>
                <ArchitectureExplorer project={project} locale={locale} focusIds={focusIds} />
                <details className="solution-deep-dive">
                  <summary>{pt ? "Explorar ecossistema e casos de uso" : "Explore ecosystem and use cases"}</summary>
                  <UniSENAIExplorer project={project} locale={locale} />
                  <UseCaseExplorer project={project} locale={locale} onFocusComponents={focus} />
                </details>
              </section>
            );
          }
          if (id === "delivery" && project.slug === "unisenai") {
            const item = section("validation");
            return (
              <section className="case-section delivery-section" id={id} key={id}>
                <div className="eyebrow">{caseSectionNumber(project, id)} / {pt ? "ENTREGAS E APRENDIZADOS" : "DELIVERIES & LEARNINGS"}</div>
                <h2>{pt ? "O que foi estruturado e aprendido." : "What was structured and learned."}</h2>
                <p className="delivery-lead">{item ? copy(item.body, locale) : ""}</p>
                <div className="delivery-grid"><div><span>{pt ? "ENTREGAS" : "DELIVERIES"}</span><p>{pt ? "Fluxos de identidade, Projetos Integradores, extensão e portal; backend modular; migrations, seeds sintéticos, contratos e validações de qualidade." : "Identity, Integrative Projects, extension and portal flows; modular backend; migrations, synthetic seeds, contracts and quality validation."}</p></div><div><span>{pt ? "APRENDIZADO" : "LEARNING"}</span><p>{pt ? "Fronteiras entre módulos, papéis, dados e equipes precisam ser tratadas como parte do produto." : "Boundaries between modules, roles, data and teams need to be treated as part of the product."}</p></div></div>
                <details className="delivery-decisions"><summary>{pt ? "Ver decisões arquiteturais" : "View architecture decisions"}</summary><div className="decision-list">{project.decisions.map((decision) => <article key={copy(decision.title, locale)}><h3>{copy(decision.title, locale)}</h3><p><b>{pt ? "Contexto" : "Context"}</b> {copy(decision.context, locale)}</p><p><b>{pt ? "Escolha" : "Choice"}</b> {copy(decision.decision, locale)}</p><p><b>{pt ? "Trade-off" : "Trade-off"}</b> {copy(decision.tradeoff, locale)}</p></article>)}</div></details>
              </section>
            );
          }
          if (id === "ecosystem" && project.slug === "unisenai")
            return <UniSENAIExplorer project={project} locale={locale} key={id} />;
          if (id === "use-cases")
            return (
              <UseCaseExplorer
                project={project}
                locale={locale}
                onFocusComponents={focus}
                key={id}
              />
            );
          if (id === "contribution" && project.slug === "unisenai") {
            const item = section(id);
            return (
              <section className="case-section editorial contribution-section" id={id} key={id}>
                <div className="eyebrow">{caseSectionNumber(project, id)} / {pt ? "MINHA CONTRIBUIÇÃO" : "MY CONTRIBUTION"}</div>
                <h2>{pt ? "Liderança de produto entre visão e entrega." : "Product leadership between vision and delivery."}</h2>
                <p>{item ? copy(item.body, locale) : ""}</p>
                <div className="contribution-map" aria-label={pt ? "Relação entre Product Ownership e equipes de entrega" : "Relationship between Product Ownership and delivery teams"}>
                  <div className="contribution-core"><span>{pt ? "PRODUTO" : "PRODUCT"}</span><strong>Lead Product Owner<br />/ PO Coach</strong></div>
                  <div className="contribution-line" aria-hidden="true" />
                  <div className="contribution-teams">{(pt ? ["Backend", "Frontend", "Banco de dados", "Cloud & DevOps", "Qualidade"] : ["Backend", "Frontend", "Database", "Cloud & DevOps", "Quality"]).map((team) => <span key={team}>{team}</span>)}</div>
                </div>
                <div className="contribution-points">{(pt ? ["Visão e requisitos", "Backlog e priorização", "Critérios de aceite", "Coordenação entre equipes", "Coaching de Product Owners"] : ["Vision and requirements", "Backlog and prioritization", "Acceptance criteria", "Cross-team coordination", "Product Owner coaching"]).map((point) => <span key={point}>{point}</span>)}</div>
              </section>
            );
          }
          if (id === "decisions")
            return (
              <section
                className="case-section decisions"
                id="decisions"
                key={id}
              >
                <div className="eyebrow">
                  {caseSectionNumber(project, "decisions")} / {pt ? "DECISÕES DE ENGENHARIA" : "ENGINEERING DECISIONS"}
                </div>
                <h2>
                  {pt ? "Decisões de engenharia" : "Engineering decisions"}
                </h2>
                <div className="decision-list">
                  {project.decisions.map((decision) => (
                    <article key={copy(decision.title, locale)}>
                      <div className="decision-meta">
                        {decision.status === "verified"
                          ? pt
                            ? "DECISÃO DOCUMENTADA"
                            : "DOCUMENTED DECISION"
                          : pt
                            ? "ANÁLISE TÉCNICA"
                            : "TECHNICAL ANALYSIS"}
                      </div>
                      <h3>{copy(decision.title, locale)}</h3>
                      <p>
                        <b>{pt ? "Contexto" : "Context"}</b>{" "}
                        {copy(decision.context, locale)}
                      </p>
                      <p>
                        <b>{pt ? "Escolha" : "Choice"}</b>{" "}
                        {copy(decision.decision, locale)}
                      </p>
                      <p>
                        <b>{pt ? "Trade-off" : "Trade-off"}</b>{" "}
                        {copy(decision.tradeoff, locale)}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            );
          if (id === "stack")
            return (
              <section
                className="case-section stack-section"
                id="stack"
                key={id}
              >
                <div className="eyebrow">
                  {caseSectionNumber(project, "stack")} / {project.slug === "unisenai" ? (pt ? "TECNOLOGIAS E RECURSOS" : "TECHNOLOGY & RESOURCES") : (pt ? "STACK TECNOLÓGICA" : "TECHNOLOGY STACK")}
                </div>
                <h2>{project.slug === "unisenai" ? (pt ? "Tecnologias e recursos." : "Technology and resources.") : (pt ? "Stack tecnológica" : "Technology stack")}</h2>
                <div className="stack-list">
                  {project.technologies.map((technology) => (
                    <article key={technology.label}>
                      <span className="mono">
                        {copy(technology.group, locale)}
                      </span>
                      <h3>{technology.label}</h3>
                      <p>{copy(technology.note, locale)}</p>
                    </article>
                  ))}
                </div>
                {project.slug === "unisenai" && <>
                  <p className="stack-resource-intro">{pt ? "Repositórios públicos confirmados na organização UniSENAI-Sorocaba." : "Public repositories confirmed in the UniSENAI-Sorocaba organization."}</p>
                  <div className="source-grid">
                    {(project.publicResources ?? []).map((resource) => <a href={resource.url} target="_blank" rel="noreferrer" key={resource.url}><strong>{copy(resource.label, locale)}</strong><span>{resource.kind}</span><span>↗</span></a>)}
                  </div>
                </>}
              </section>
            );
          if (id === "resources")
            return (
              <section
                className="case-section editorial"
                id="resources"
                key={id}
              >
                <div className="eyebrow">
                  {caseSectionNumber(project, "resources")} / {project.slug === "ai-fraud-detection"
                    ? pt
                      ? "ACESSO E PROPRIEDADE"
                      : "ACCESS & OWNERSHIP"
                    : pt
                      ? "RECURSOS DO PROJETO"
                      : "PROJECT RESOURCES"}
                </div>
                <h2>
                  {project.slug === "ai-fraud-detection"
                    ? pt
                      ? "Acesso e propriedade"
                      : "Access & ownership"
                    : pt
                      ? "Recursos do projeto"
                      : "Project resources"}
                </h2>
                <p>
                  {project.slug === "ai-fraud-detection"
                    ? pt
                      ? "O código e o produto são proprietários da inovanet.tech e não são publicados como recurso deste portfólio."
                      : "The code and product are proprietary to inovanet.tech and are not published as a portfolio resource."
                    : pt
                      ? "Repositórios e referências públicas relacionados a este projeto, quando disponíveis."
                      : "Public repositories and references related to this project, when available."}
                </p>
                <div className="source-grid">
                  {(project.publicResources ?? []).map((resource) => (
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noreferrer"
                      key={resource.url}
                    >
                      <strong>{copy(resource.label, locale)}</strong>
                      <span>{resource.kind}</span>
                      <span>↗</span>
                    </a>
                  ))}
                  {(project.publicResources ?? []).length === 0 && (
                    <div>
                      <strong>
                        {pt
                          ? "Código proprietário — acesso restrito"
                          : "Proprietary code — restricted access"}
                      </strong>
                      <span>
                        {pt
                          ? "Nenhum link de repositório ou artefato interno é exposto nesta página."
                          : "No repository link or internal artifact is exposed on this page."}
                      </span>
                    </div>
                  )}
                </div>
                {errors.length > 0 && (
                  <p className="validation-warning">{errors.join(" · ")}</p>
                )}
              </section>
            );
          const item = section(id);
          if (!item) return null;
          return (
            <section className="case-section editorial" id={id} key={id}>
              <div className="eyebrow">
                {caseSectionNumber(project, id)} / {caseSectionLabel(project, id, locale)}
              </div>
              <h2>{copy(item.title, locale)}</h2>
              <p>{copy(item.body, locale)}</p>
            </section>
          );
        })}
        <section className="case-section case-next">
          <div className="eyebrow">
            {String(getCaseSections(project).length + 1).padStart(2, "0")} / {pt ? "PRÓXIMO PROJETO" : "NEXT PROJECT"}
          </div>
          {next ? (
            <Link href={`/${locale}/work/${next.slug}`}>
              <span>{pt ? "Continuar para" : "Continue to"}</span>
              <strong>{copy(next.title, locale)}</strong> ↗
            </Link>
          ) : (
            <Link href={`/${locale}#work`}>
              {pt ? "Voltar aos projetos" : "Back to work"} ↗
            </Link>
          )}
        </section>
      </main>
    </div>
  );
}
