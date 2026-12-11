'use client';

import Link from 'next/link';
import {useCallback, useState} from 'react';
import type {Locale, Project} from '../../lib/projects/types';
import {copy, validateProject} from '../../lib/projects/types';
import ArchitectureExplorer from './ArchitectureExplorer';
import ProjectNavigation from './ProjectNavigation';
import UseCaseExplorer from './UseCaseExplorer';

function Cover({kind, title}:{kind:Project['cover'];title:string}) {
  return <div className={`project-cover cover-${kind}`} aria-label={`${title} architecture cover`} role="img"><div className="cover-grid"/><div className="cover-system"><span className="cover-node n1">INPUT</span><span className="cover-node n2">PROCESS</span><span className="cover-node n3">EVIDENCE</span><span className="cover-node n4">OUTPUT</span><i className="cover-line l1"/><i className="cover-line l2"/><i className="cover-line l3"/></div><div className="cover-signature">SYSTEM MAP / VERIFIED SOURCES</div></div>;
}

export default function ProjectCaseStudy({project, locale}:{project:Project;locale:Locale}) {
  const [focusIds, setFocusIds] = useState<string[]>([]);
  const pt = locale === 'pt';
  const errors = validateProject(project);
  const focus = useCallback((ids:string[]) => setFocusIds(ids), []);
  return <div className="case-shell"><ProjectNavigation locale={locale} slug={project.slug} next={project.next}/><main className="case-main">
    <section className="case-hero" id="overview"><div className="eyebrow">{project.id} / PROJECT OVERVIEW</div><div className="case-hero-grid"><div><h1>{copy(project.title, locale)}</h1><p className="case-category">{copy(project.category, locale)}</p><p className="case-summary">{copy(project.summary, locale)}</p><p>{copy(project.value, locale)}</p><div className="case-actions"><a className="primary" href="#architecture">{pt ? 'Explorar arquitetura' : 'Explore architecture'} ↓</a><Link className="secondary" href={`/${locale}#work`}>{pt ? 'Voltar aos projetos' : 'Back to work'}</Link></div></div><Cover kind={project.cover} title={copy(project.title, locale)}/></div><div className="case-facts"><div><span>{pt ? 'Papel' : 'Role'}</span><strong>{project.role ? copy(project.role, locale) : pt ? 'Não confirmado' : 'Not confirmed'}</strong></div><div><span>{pt ? 'Tecnologias' : 'Technologies'}</span><strong>{project.technologies.map((item) => item.label).join(' · ')}</strong></div><div><span>{pt ? 'Evidência' : 'Evidence'}</span><strong>{project.sources.length} {pt ? 'fontes locais' : 'local sources'}</strong></div></div></section>
    {project.sections.filter((section) => section.id === 'context').map((section) => <section className="case-section editorial" id="context" key={section.id}><div className="eyebrow">02 / CONTEXT & PROBLEM</div><h2>{copy(section.title, locale)}</h2><p>{copy(section.body, locale)}</p><div className="source-line">{section.references?.join(' · ')}</div></section>)}
    <ArchitectureExplorer project={project} locale={locale} focusIds={focusIds}/>
    <UseCaseExplorer project={project} locale={locale} onFocusComponents={focus}/>
    <section className="case-section editorial" id="contribution"><div className="eyebrow">06 / CONTRIBUTION</div><h2>{pt ? 'O que é verificável.' : 'What can be verified.'}</h2>{project.sections.filter((section) => section.id === 'contribution').map((section) => <p key={section.id}>{copy(section.body, locale)}</p>)}</section>
    <section className="case-section decisions" id="decisions"><div className="eyebrow">07 / ENGINEERING DECISIONS</div><h2>{pt ? 'Decisões com trade-offs.' : 'Decisions with trade-offs.'}</h2><div className="decision-list">{project.decisions.map((decision) => <article key={copy(decision.title, locale)}><div className="decision-meta">{decision.status === 'verified' ? (pt ? 'VERIFICADA' : 'VERIFIED') : (pt ? 'ANÁLISE TÉCNICA' : 'TECHNICAL ANALYSIS')} · {decision.references.join(' / ')}</div><h3>{copy(decision.title, locale)}</h3><p><b>{pt ? 'Contexto' : 'Context'}</b> {copy(decision.context, locale)}</p><p><b>{pt ? 'Decisão' : 'Decision'}</b> {copy(decision.decision, locale)}</p><p><b>{pt ? 'Trade-off' : 'Trade-off'}</b> {copy(decision.tradeoff, locale)}</p></article>)}</div></section>
    <section className="case-section stack-section" id="stack"><div className="eyebrow">10 / TECHNOLOGY STACK</div><h2>{pt ? 'Ferramentas em contexto.' : 'Tools in context.'}</h2><div className="stack-list">{project.technologies.map((technology) => <article key={technology.label}><span className="mono">{copy(technology.group, locale)}</span><h3>{technology.label}</h3><p>{copy(technology.note, locale)}</p></article>)}</div></section>
    <section className="case-section editorial" id="resources"><div className="eyebrow">11 / RESOURCES</div><h2>{pt ? 'Fontes e limites.' : 'Sources and limits.'}</h2><p>{pt ? 'As referências abaixo apontam para documentação local auditada. Caminhos não são expostos no site público como links executáveis; permanecem como rastreabilidade interna do estudo.' : 'The references below point to audited local documentation. Paths are not exposed as executable public links; they remain internal traceability for this case study.'}</p><div className="source-grid">{project.sources.map((source) => <div key={source.id}><code>{source.id}</code><strong>{source.label}</strong><span>{source.kind}</span></div>)}</div>{errors.length > 0 && <p className="validation-warning">{errors.join(' · ')}</p>}</section>
    <section className="case-section case-next"><div className="eyebrow">12 / NEXT PROJECT</div>{project.next ? <Link href={`/${locale}/work/${project.next}`}><span>{pt ? 'Continuar para' : 'Continue to'}</span><strong>{project.next}</strong> ↗</Link> : <Link href={`/${locale}#work`}>{pt ? 'Voltar aos projetos' : 'Back to work'} ↗</Link>}</section>
  </main></div>;
}
