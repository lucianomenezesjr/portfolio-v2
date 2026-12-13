"use client";
import { useEffect, useState } from "react";
import type { Locale, Project } from "../../lib/projects/types";

const baseIds = [
  "overview",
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
const baseLabels = {
  pt: [
    "Visão geral",
    "Contexto e problema",
    "Solução desenvolvida",
    "Arquitetura do sistema",
    "Casos de uso",
    "Minha contribuição",
    "Decisões de engenharia",
    "Desafios e aprendizados",
    "Stack tecnológica",
    "Recursos do projeto",
  ],
  en: [
    "Overview",
    "Context & problem",
    "Developed solution",
    "System architecture",
    "Use cases",
    "My contribution",
    "Engineering decisions",
    "Challenges & learnings",
    "Technology stack",
    "Project resources",
  ],
};

export default function ProjectNavigation({
  locale,
  project,
  next,
}: {
  locale: Locale;
  project: Project;
  next?: Project;
}) {
  const isFraud = project.slug === "ai-fraud-detection";
  const isUni = project.slug === "unisenai";
  const ids = isFraud
    ? [
        "overview",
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
      ]
    : isUni ? ["overview", "context", "solution", "ecosystem", "architecture", "use-cases", "identity", "data-architecture", "governance", "contribution", "decisions", "validation", "stack", "resources"] : baseIds;
  const labels = isFraud
    ? {
        pt: [
          "Visão geral",
          "Contexto e problema",
          "Solução desenvolvida",
          "Arquitetura do sistema",
          "Motor de detecção",
          "Pipeline de dados",
          "Graph intelligence",
          "IA assistiva",
          "Casos de uso",
          "Minha contribuição",
          "Decisões de engenharia",
          "Validação e resultados",
          "Desafios e aprendizados",
          "Stack tecnológica",
          "Acesso e propriedade",
        ],
        en: [
          "Overview",
          "Context & problem",
          "Developed solution",
          "System architecture",
          "Detection engine",
          "Data pipeline",
          "Graph intelligence",
          "Assistive AI",
          "Use cases",
          "My contribution",
          "Engineering decisions",
          "Validation & results",
          "Challenges & learnings",
          "Technology stack",
          "Access & ownership",
        ],
      }
    : isUni
      ? {
          pt: ["Visão geral", "Contexto e problema", "Visão de produto", "Ecossistema do produto", "Arquitetura do sistema", "Casos de uso", "Identidade e acesso", "Arquitetura de dados", "Governança do produto", "Papel documentado", "Decisões de engenharia", "Validação e resultados", "Stack tecnológica", "Recursos do projeto"],
          en: ["Overview", "Context & problem", "Product vision", "Product ecosystem", "System architecture", "Use cases", "Identity & access", "Data architecture", "Product governance", "Documented role", "Engineering decisions", "Validation & results", "Technology stack", "Project resources"],
        }
      : baseLabels;
  const [active, setActive] = useState("overview");
  const [theme, setTheme] = useState("dark");
  useEffect(() => {
    const stored = localStorage.getItem("theme") ?? "dark";
    setTheme(stored);
    document.documentElement.dataset.theme = stored;
    const update = () => {
      const marker = window.innerHeight * 0.3;
      let current = "overview";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= marker) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const other = locale === "pt" ? "en" : "pt";
  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("theme", nextTheme);
  }
  return (
    <aside className="project-nav">
      <div className="project-nav-top">
        <a href={`/${locale}#work`} className="back-link">
          ← {locale === "pt" ? "Todos os projetos" : "All projects"}
        </a>
        <div className="project-nav-actions">
          <button
            onClick={toggleTheme}
            aria-label={locale === "pt" ? "Alternar tema" : "Toggle theme"}
          >
            {theme === "dark" ? "☼" : "◐"}
          </button>
          <a
            href={`/${other}/work/${project.slug}`}
            aria-label={
              locale === "pt" ? "Mudar para inglês" : "Switch to Portuguese"
            }
          >
            {other.toUpperCase()}
          </a>
        </div>
      </div>
      <div className="eyebrow">{project.id} / INDEX</div>
      <nav
        aria-label={locale === "pt" ? "Índice do estudo" : "Case study index"}
      >
        {ids.map((id, index) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {labels[locale][index]}
          </a>
        ))}
      </nav>
      {next && (
        <a className="next-project" href={`/${locale}/work/${next.slug}`}>
          <span>{locale === "pt" ? "Próximo projeto" : "Next project"}</span>
          <strong>{next.title[locale]}</strong> ↗
        </a>
      )}
    </aside>
  );
}
