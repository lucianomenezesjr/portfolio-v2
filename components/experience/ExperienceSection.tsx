"use client";

import { useMemo, useState } from "react";
import type { ExperienceLocale } from "../../content/experience";
import { experienceItems } from "../../content/experience";
import { questSkills } from "../../lib/career-quest";
import CareerQuestSection from "../career-quest/CareerQuestSection";
import "../../app/experience.css";

export default function ExperienceSection({ locale }: { locale: ExperienceLocale }) {
  const pt = locale === "pt";
  const [filter, setFilter] = useState<"all" | "work" | "education" | "research">("all");
  const items = useMemo(() => filter === "all" ? experienceItems : experienceItems.filter((item) => item.type === filter), [filter]);
  const filterLabels = pt ? { all: "Tudo", work: "Experiência", education: "Formação", research: "Pesquisa" } : { all: "All", work: "Experience", education: "Education", research: "Research" };
  return <>
    <section className="section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="eyebrow">03 / {pt ? "EXPERIÊNCIA E FORMAÇÃO" : "EXPERIENCE & EDUCATION"}</div>
      <div className="experience-heading"><div><h2 id="experience-title">{pt ? "Experiência que atravessa sistemas." : "Experience across systems."}</h2><p>{pt ? "Uma visão formal da experiência profissional, formação e pesquisa. A trajetória permanece compreensível sem depender do jogo." : "A formal view of professional experience, education and research. The journey remains understandable without depending on the game."}</p></div><div className="experience-filters" role="tablist" aria-label={pt ? "Filtrar experiência" : "Filter experience"}>{(Object.keys(filterLabels) as Array<keyof typeof filterLabels>).map((key) => <button key={key} type="button" role="tab" aria-selected={filter === key} className={filter === key ? "active" : ""} onClick={() => setFilter(key)}>{filterLabels[key]}</button>)}</div></div>
      <div className="experience-grid">{items.map((item) => <article className={`experience-card experience-${item.type}`} key={item.id}><div className="experience-card-top"><span>{item.type === "work" ? "WORK" : item.type === "education" ? "EDUCATION" : "RESEARCH"}</span><strong>{item.period[locale]}</strong></div><h3>{item.title[locale]}</h3><p className="experience-org">{item.organization[locale]}</p><p>{item.body[locale]}</p><div className="experience-tags">{item.tags[locale].map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
      <div className="experience-skills"><span className="eyebrow">{pt ? "COMPETÊNCIAS QUE APARECEM NOS SISTEMAS" : "SKILLS PRESENT IN THE SYSTEMS"}</span><div>{questSkills.slice(0, 6).map((skill) => <span key={skill.id}>{skill.label[locale]}</span>)}</div></div>
    </section>
    <CareerQuestSection locale={locale} />
  </>;
}
