"use client";
import { useEffect, useState } from "react";
import type { Project, UseCase } from "../../lib/projects/types";
import { copy, type Locale } from "../../lib/projects/types";
type Props = {
  project: Project;
  locale: Locale;
  onFocusComponents: (ids: string[]) => void;
};

export default function UseCaseExplorer({
  project,
  locale,
  onFocusComponents,
}: Props) {
  const [useCase, setUseCase] = useState<UseCase>(project.useCases[0]);
  const [step, setStep] = useState(0);
  const current = useCase.steps[step];
  const pt = locale === "pt";
  const componentLabels = current.components.map((id) => project.architecture.components.nodes.find((node) => node.id === id)?.label ?? project.architecture.containers.nodes.find((node) => node.id === id)?.label ?? project.architecture.context.nodes.find((node) => node.id === id)?.label ?? {pt: id, en: id});
  useEffect(() => {
    onFocusComponents(current.components);
  }, [current, onFocusComponents]);
  const labels = pt
    ? {
        input: "Entrada",
        process: "Processo",
        decision: "Decisão",
        persist: "Persistência",
        output: "Saída",
      }
    : {
        input: "Input",
        process: "Process",
        decision: "Decision",
        persist: "Persistence",
        output: "Output",
      };
  return (
    <section
      className="explorer usecase"
      id="use-cases"
      aria-labelledby={`${project.slug}-usecase-title`}
    >
      <div className="explorer-head">
        <div>
          <div className="eyebrow">
            06 / {pt ? "CASOS DE USO" : "USE CASES"}
          </div>
          <h2 id={`${project.slug}-usecase-title`}>
            {pt ? "Casos de uso" : "Use cases"}
          </h2>
          <p>
            {pt
              ? "Selecione um fluxo real e avance por suas etapas técnicas."
              : "Select a real flow and move through its technical steps."}
          </p>
        </div>
        {project.useCases.length > 1 && (
          <select
            value={useCase.id}
            onChange={(event) => {
              const next =
                project.useCases.find(
                  (item) => item.id === event.target.value,
                ) ?? project.useCases[0];
              setUseCase(next);
              setStep(0);
            }}
            aria-label={pt ? "Selecionar caso de uso" : "Select use case"}
          >
            {project.useCases.map((item) => (
              <option key={item.id} value={item.id}>
                {copy(item.title, locale)}
              </option>
            ))}
          </select>
        )}
      </div>
      <div className="usecase-overview">
        <div>
          <span>{pt ? "Objetivo" : "Objective"}</span>
          <p>{copy(useCase.objective, locale)}</p>
        </div>
        <div>
          <span>{pt ? "Atores" : "Actors"}</span>
          <p>{copy(useCase.actor, locale)}</p>
        </div>
        <div>
          <span>{pt ? "Pré-condições" : "Preconditions"}</span>
          <p>
            {useCase.preconditions
              .map((item) => copy(item, locale))
              .join(" · ")}
          </p>
        </div>
        <div>
          <span>{pt ? "Gatilho" : "Trigger"}</span>
          <p>{copy(useCase.trigger, locale)}</p>
        </div>
      </div>
      <div className="usecase-grid">
        <div
          className="step-list"
          aria-label={pt ? "Etapas do caso de uso" : "Use-case steps"}
        >
          {useCase.steps.map((item, index) => (
            <button
              key={item.id}
              className={index === step ? "active" : ""}
              onClick={() => setStep(index)}
            >
              <span>0{index + 1}</span>
              <strong>{copy(item.label, locale)}</strong>
              <small>{labels[item.kind]}</small>
            </button>
          ))}
        </div>
        <article className="step-detail">
          <div className="mono">
            {useCase.id} / STEP {String(step + 1).padStart(2, "0")}
          </div>
          <h3>{copy(current.label, locale)}</h3>
          <p>{copy(current.description, locale)}</p>
          <dl>
            <div>
              <dt>{pt ? "Ator" : "Actor"}</dt>
              <dd>{copy(useCase.actor, locale)}</dd>
            </div>
            <div>
              <dt>{pt ? "Resultado" : "Outcome"}</dt>
              <dd>{copy(useCase.outcome, locale)}</dd>
            </div>
            <div>
              <dt>{pt ? "Componentes" : "Components"}</dt>
              <dd>{componentLabels.map((label) => copy(label, locale)).join(" · ")}</dd>
            </div>
          </dl>
          <div className="step-controls">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
            >
              {pt ? "← Anterior" : "← Previous"}
            </button>
            <button
              onClick={() =>
                setStep(Math.min(useCase.steps.length - 1, step + 1))
              }
              disabled={step === useCase.steps.length - 1}
            >
              {pt ? "Próxima →" : "Next →"}
            </button>
            <button onClick={() => setStep(0)}>
              {pt ? "Reiniciar" : "Restart"}
            </button>
          </div>
        </article>
      </div>
      {(useCase.alternateFlows?.length || useCase.exceptions?.length) && (
        <div className="flow-notes">
          {useCase.alternateFlows?.length && (
            <div>
              <span>{pt ? "Fluxos alternativos" : "Alternate flows"}</span>
              <p>
                {useCase.alternateFlows
                  .map((item) => copy(item, locale))
                  .join(" · ")}
              </p>
            </div>
          )}
          {useCase.exceptions?.length && (
            <div>
              <span>{pt ? "Exceções" : "Exceptions"}</span>
              <p>
                {useCase.exceptions
                  .map((item) => copy(item, locale))
                  .join(" · ")}
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
