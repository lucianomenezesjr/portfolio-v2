'use client';

import {useEffect, useState} from 'react';
import type {Project, UseCase} from '../../lib/projects/types';
import {copy, type Locale} from '../../lib/projects/types';

type Props = {project: Project; locale: Locale; onFocusComponents: (ids: string[]) => void};

export default function UseCaseExplorer({project, locale, onFocusComponents}: Props) {
  const [useCase, setUseCase] = useState<UseCase>(project.useCases[0]);
  const [step, setStep] = useState(0);
  const current = useCase.steps[step];
  useEffect(() => {onFocusComponents(current.components)}, [current, onFocusComponents]);
  const pt = locale === 'pt';
  return <section className="explorer usecase" aria-labelledby={`${project.slug}-usecase-title`}><div className="explorer-head"><div><div className="eyebrow">05 / INTERACTIVE USE CASES</div><h2 id={`${project.slug}-usecase-title`}>{pt ? 'Siga uma operação real.' : 'Follow a real operation.'}</h2><p>{pt ? 'O fluxo avança por etapas verificáveis, não por animação decorativa.' : 'The flow advances through verifiable steps, not decorative animation.'}</p></div><select value={useCase.id} onChange={(event) => {const next = project.useCases.find((item) => item.id === event.target.value) ?? project.useCases[0]; setUseCase(next); setStep(0)}} aria-label={pt ? 'Caso de uso' : 'Use case'}>{project.useCases.map((item) => <option key={item.id} value={item.id}>{item.id} · {copy(item.title, locale)}</option>)}</select></div><div className="usecase-grid"><div className="step-list" aria-label={pt ? 'Etapas do caso de uso' : 'Use-case steps'}>{useCase.steps.map((item, index) => <button key={item.id} className={index === step ? 'active' : ''} onClick={() => setStep(index)}><span>0{index + 1}</span><strong>{copy(item.label, locale)}</strong><small>{item.kind}</small></button>)}</div><article className="step-detail"><div className="mono">{useCase.id} / STEP {String(step + 1).padStart(2, '0')}</div><h3>{copy(current.label, locale)}</h3><p>{copy(current.description, locale)}</p><dl><div><dt>{pt ? 'Ator' : 'Actor'}</dt><dd>{copy(useCase.actor, locale)}</dd></div><div><dt>{pt ? 'Resultado' : 'Outcome'}</dt><dd>{copy(useCase.outcome, locale)}</dd></div></dl><div className="step-controls"><button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>{pt ? '← Anterior' : '← Previous'}</button><button onClick={() => setStep(Math.min(useCase.steps.length - 1, step + 1))} disabled={step === useCase.steps.length - 1}>{pt ? 'Próxima →' : 'Next →'}</button></div></article></div></section>;
}
