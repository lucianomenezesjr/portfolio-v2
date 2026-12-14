import type { Project } from "../../lib/projects/types";

type Props = { cover: Project["cover"]; label: string; code: string };

const illustrations: Record<Project["cover"], { src: string; alt: string }> = {
  fraud: {
    src: "/selected-work/fraud-detection-editorial.png",
    alt: "Ilustração editorial de cartão, transações Pix, escudo de segurança e investigação de evidências",
  },
  platform: {
    src: "/selected-work/unisenai-editorial.png",
    alt: "Ilustração editorial de edifício acadêmico, estudantes, docentes, projetos e plataforma digital",
  },
  fieldops: {
    src: "/selected-work/fieldops-editorial.png",
    alt: "Ilustração editorial de profissional em campo usando tablet, mapa, localização e checklist",
  },
};

export default function ProjectVisual({ cover, label, code }: Props) {
  const illustration = illustrations[cover];
  return (
    <div className={`project-visual project-visual-${cover}`}>
      <div className="project-visual-meta"><span>{code}</span>{label && <span>{label}</span>}</div>
      <img src={illustration.src} alt={illustration.alt} loading="lazy" />
    </div>
  );
}
