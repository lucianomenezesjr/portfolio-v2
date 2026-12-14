export type SkillId = "logic" | "programming" | "sql" | "automation" | "database" | "git" | "debugging" | "backend" | "infrastructure" | "applied-ai";

export type Skill = { id: SkillId; label: { pt: string; en: string }; description: { pt: string; en: string }; acquiredIn: string };

export type QuestWorld = { id: string; title: { pt: string; en: string }; subtitle: { pt: string; en: string }; skills: SkillId[]; unlocked: boolean };

export const questSkills: Skill[] = [
  { id: "logic", label: { pt: "Lógica", en: "Logic" }, description: { pt: "Lê padrões e define o próximo passo.", en: "Reads patterns and defines the next step." }, acquiredIn: "world-01" },
  { id: "programming", label: { pt: "Programação", en: "Programming" }, description: { pt: "Ativa terminais básicos.", en: "Activates basic terminals." }, acquiredIn: "world-01" },
  { id: "sql", label: { pt: "SQL", en: "SQL" }, description: { pt: "Consulta e organiza dados.", en: "Queries and organizes data." }, acquiredIn: "world-01" },
  { id: "automation", label: { pt: "Automação", en: "Automation" }, description: { pt: "Repete ciclos com intenção.", en: "Repeats cycles with intent." }, acquiredIn: "world-01" },
  { id: "database", label: { pt: "Banco de dados", en: "Database" }, description: { pt: "Restaura estruturas de armazenamento.", en: "Restores storage structures." }, acquiredIn: "world-02" },
  { id: "git", label: { pt: "Git", en: "Git" }, description: { pt: "Abre rotas alternativas.", en: "Opens alternate routes." }, acquiredIn: "world-03" },
  { id: "debugging", label: { pt: "Debugging", en: "Debugging" }, description: { pt: "Neutraliza bugs previsíveis.", en: "Neutralizes predictable bugs." }, acquiredIn: "world-03" },
  { id: "backend", label: { pt: "Backend", en: "Backend" }, description: { pt: "Conecta serviços.", en: "Connects services." }, acquiredIn: "world-04" },
  { id: "infrastructure", label: { pt: "Infraestrutura", en: "Infrastructure" }, description: { pt: "Restaura sistemas operacionais.", en: "Restores operational systems." }, acquiredIn: "world-04" },
  { id: "applied-ai", label: { pt: "IA aplicada", en: "Applied AI" }, description: { pt: "Revela padrões e caminhos.", en: "Reveals patterns and paths." }, acquiredIn: "world-05" },
];

export const questWorlds: QuestWorld[] = [
  { id: "world-01", title: { pt: "The Beginning", en: "The Beginning" }, subtitle: { pt: "Lógica · Programação · SQL · Automação", en: "Logic · Programming · SQL · Automation" }, skills: ["logic", "programming", "sql", "automation"], unlocked: true },
  { id: "world-02", title: { pt: "Knowledge Expansion", en: "Knowledge Expansion" }, subtitle: { pt: "Graduação em ADS", en: "Systems analysis & development" }, skills: ["database"], unlocked: false },
  { id: "world-03", title: { pt: "First Mission", en: "First Mission" }, subtitle: { pt: "Entrada no mercado", en: "First professional mission" }, skills: ["git", "debugging"], unlocked: false },
  { id: "world-04", title: { pt: "Production Systems", en: "Production Systems" }, subtitle: { pt: "Sistemas em operação", en: "Systems in operation" }, skills: ["backend", "infrastructure"], unlocked: false },
  { id: "world-05", title: { pt: "Engineering Intelligence", en: "Engineering Intelligence" }, subtitle: { pt: "Projetos complexos", en: "Complex projects" }, skills: ["applied-ai"], unlocked: false },
  { id: "world-06", title: { pt: "The Next Chapter", en: "The Next Chapter" }, subtitle: { pt: "Continuidade", en: "Continuity" }, skills: [], unlocked: false },
];

export const QUEST_SAVE_KEY = "lm-career-quest-v1";
