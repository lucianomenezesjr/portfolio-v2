export type Locale = "pt" | "en";
export type ArchitectureLevel = "context" | "containers" | "components";

export type Localized = { pt: string; en: string };

export type SourceReference = {
  id: string;
  label: string;
  path: string;
  kind: "readme" | "source" | "test" | "config";
  publicUrl?: string;
};

export type ArchitectureNode = {
  id: string;
  label: Localized;
  type: Localized;
  technology?: string;
  responsibility: Localized;
  details?: Localized;
  inputs?: Localized[];
  outputs?: Localized[];
  dependencies?: Localized[];
  status?: "implemented" | "optional" | "future" | "reference";
  relatedUseCases?: string[];
  references: string[];
  level: ArchitectureLevel;
  position: { x: number; y: number };
};

export type ArchitectureEdge = {
  id: string;
  source: string;
  target: string;
  label?: Localized;
  references: string[];
};

export type UseCaseStep = {
  id: string;
  label: Localized;
  description: Localized;
  components: string[];
  kind: "input" | "process" | "decision" | "persist" | "output";
};

export type UseCase = {
  id: string;
  title: Localized;
  objective: Localized;
  actor: Localized;
  preconditions: Localized[];
  trigger: Localized;
  outcome: Localized;
  steps: UseCaseStep[];
  alternateFlows?: Localized[];
  exceptions?: Localized[];
  references: string[];
};

export type EngineeringDecision = {
  title: Localized;
  context: Localized;
  decision: Localized;
  tradeoff: Localized;
  status: "verified" | "analysis";
  references: string[];
};

export type ProductExplorerItem = {
  id: string;
  label: Localized;
  type: Localized;
  responsibility: Localized;
  details: Localized;
  actors?: Localized[];
  inputs?: Localized[];
  outputs?: Localized[];
  dependencies?: Localized[];
  status: "implemented" | "partial" | "future" | "documented";
};

export type ProductExplorerView = {
  id: "ecosystem" | "identity" | "data" | "governance";
  title: Localized;
  description: Localized;
  items: ProductExplorerItem[];
  connections: { from: string; to: string; label?: Localized }[];
};

export type Project = {
  slug: string;
  id: string;
  title: Localized;
  category: Localized;
  summary: Localized;
  value: Localized;
  role?: Localized;
  technologies: { label: string; group: Localized; note: Localized }[];
  cover: "fraud" | "platform" | "fieldops";
  sources: SourceReference[];
  architecture: Record<
    ArchitectureLevel,
    { nodes: ArchitectureNode[]; edges: ArchitectureEdge[] }
  >;
  useCases: UseCase[];
  decisions: EngineeringDecision[];
  productExplorer?: ProductExplorerView[];
  sections: {
    id: string;
    title: Localized;
    body: Localized;
    references?: string[];
  }[];
  publicResources?: {
    label: Localized;
    url: string;
    kind: "repository" | "documentation" | "demo";
  }[];
  seo?: { title: Localized; description: Localized };
  next?: string;
};

export const copy = (value: Localized, locale: Locale) => value[locale];

export function validateProject(project: Project): string[] {
  const errors: string[] = [];
  const nodeIds = new Set<string>();
  const allNodes = Object.values(project.architecture).flatMap(
    (view) => view.nodes,
  );
  for (const node of allNodes) {
    if (nodeIds.has(node.id))
      errors.push(`Duplicate architecture node: ${node.id}`);
    nodeIds.add(node.id);
  }
  const edgeIds = new Set<string>();
  for (const view of Object.values(project.architecture)) {
    for (const edge of view.edges) {
      if (edgeIds.has(edge.id))
        errors.push(`Duplicate architecture edge: ${edge.id}`);
      edgeIds.add(edge.id);
      if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target))
        errors.push(`Invalid edge: ${edge.id}`);
    }
  }
  const useCaseIds = new Set<string>();
  for (const useCase of project.useCases) {
    if (useCaseIds.has(useCase.id))
      errors.push(`Duplicate use case: ${useCase.id}`);
    useCaseIds.add(useCase.id);
    for (const step of useCase.steps) {
      for (const component of step.components)
        if (!nodeIds.has(component))
          errors.push(`Invalid step component: ${component}`);
    }
  }
  for (const source of project.sources)
    if (!source.id || !source.path)
      errors.push(`Incomplete source: ${project.id}`);
  return errors;
}
