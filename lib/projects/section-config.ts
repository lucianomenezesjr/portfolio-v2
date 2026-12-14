import type { Locale, Project } from "./types";

type CaseSection = { id: string; label: { pt: string; en: string } };

const base: CaseSection[] = [
  { id: "overview", label: { pt: "Visão geral", en: "Overview" } },
  { id: "context", label: { pt: "Contexto e problema", en: "Context & problem" } },
  { id: "solution", label: { pt: "Solução desenvolvida", en: "Developed solution" } },
  { id: "architecture", label: { pt: "Arquitetura do sistema", en: "System architecture" } },
  { id: "use-cases", label: { pt: "Casos de uso", en: "Use cases" } },
  { id: "contribution", label: { pt: "Minha contribuição", en: "My contribution" } },
  { id: "decisions", label: { pt: "Decisões de engenharia", en: "Engineering decisions" } },
  { id: "challenges", label: { pt: "Desafios e aprendizados", en: "Challenges & learnings" } },
  { id: "stack", label: { pt: "Stack tecnológica", en: "Technology stack" } },
  { id: "resources", label: { pt: "Recursos do projeto", en: "Project resources" } },
];

const fraud: CaseSection[] = [
  base[0], base[1], base[2], base[3],
  { id: "detection-engine", label: { pt: "Motor de detecção", en: "Detection engine" } },
  { id: "data-pipeline", label: { pt: "Pipeline de dados", en: "Data pipeline" } },
  { id: "graph-intelligence", label: { pt: "Graph intelligence", en: "Graph intelligence" } },
  { id: "ai", label: { pt: "IA assistiva", en: "Assistive AI" } },
  base[4], base[5], base[6],
  { id: "validation", label: { pt: "Validação e resultados", en: "Validation & results" } },
  base[7], base[8],
  { id: "resources", label: { pt: "Acesso e propriedade", en: "Access & ownership" } },
];

const uni: CaseSection[] = [
  base[0], base[1],
  { id: "solution", label: { pt: "Visão de produto", en: "Product vision" } },
  { id: "ecosystem", label: { pt: "Ecossistema do produto", en: "Product ecosystem" } },
  base[3], base[4],
  { id: "identity", label: { pt: "Identidade e acesso", en: "Identity & access" } },
  { id: "data-architecture", label: { pt: "Arquitetura de dados", en: "Data architecture" } },
  { id: "governance", label: { pt: "Governança do produto", en: "Product governance" } },
  base[5], base[6],
  { id: "validation", label: { pt: "Validação e aprendizados", en: "Validation & learnings" } },
  base[8], base[9],
];

export function getCaseSections(project: Project): CaseSection[] {
  if (project.slug === "ai-fraud-detection") return fraud;
  if (project.slug === "unisenai") return uni;
  return base;
}

export function caseSectionNumber(project: Project, id: string): string {
  const index = getCaseSections(project).findIndex((section) => section.id === id);
  return String(index < 0 ? 1 : index + 1).padStart(2, "0");
}

export function caseSectionLabel(project: Project, id: string, locale: Locale): string {
  return getCaseSections(project).find((section) => section.id === id)?.label[locale] ?? id;
}
