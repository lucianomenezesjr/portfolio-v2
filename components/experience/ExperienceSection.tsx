import type { ExperienceLocale } from "../../content/experience";
import { engineeringHighlights, professionalExperience } from "../../content/experience";
import "../../app/experience.css";

const copy = (locale: ExperienceLocale, value: { pt: string; en: string }) => value[locale];

function HighlightDiagram({ id, label }: { id: string; label: string }) {
  return <svg className="highlight-diagram" viewBox="0 0 300 112" role="img" aria-label={label}>
    <path className="diagram-grid" d="M0 16H300M0 56H300M0 96H300M20 0V112M70 0V112M120 0V112M170 0V112M220 0V112M270 0V112" />
    {id === "dashboard-modernization" ? <><rect x="18" y="33" width="70" height="45" /><text x="53" y="52">EMBED</text><text x="53" y="66">VIEW</text><path d="M92 56H133m-7-6 7 6-7 6" /><rect x="143" y="22" width="138" height="68" /><path d="M156 73h40M156 63h62M156 53h32" /><circle cx="257" cy="47" r="10" /><text x="178" y="104">REACT / BIGQUERY / ACCESS</text></> : <><circle cx="35" cy="56" r="9" /><path d="M44 56H73M82 56H111M120 56H149" /><rect x="73" y="38" width="9" height="36" /><rect x="111" y="38" width="9" height="36" /><rect x="149" y="35" width="70" height="42" /><path d="M160 65l12-13 10 8 17-19" /><circle cx="238" cy="56" r="18" /><path d="m230 56 6 6 11-14" /><text x="18" y="104">EVENT → LOG → WORKFLOW → CAUSE</text></>}
  </svg>;
}

export default function ExperienceSection({ locale }: { locale: ExperienceLocale }) {
  const pt = locale === "pt";
  return <section className="section experience-section" id="experience" aria-labelledby="experience-title">
    <div className="eyebrow">02 / {pt ? "EXPERIÊNCIA PROFISSIONAL" : "PROFESSIONAL EXPERIENCE"}</div>
    <div className="experience-heading"><div><h2 id="experience-title">{pt ? "Experiência profissional." : "Professional experience."}</h2><p>{pt ? "Desde março de 2025, atuo na 2RPnet no desenvolvimento e evolução de sistemas financeiros, com foco em backend, dados, integrações e sustentação de aplicações em produção." : "Since March 2025, I have worked at 2RPnet building and evolving financial systems, with a focus on backend, data, integrations and production application support."}</p></div></div>
    <div className="company-header"><div><strong>{professionalExperience.company}</strong><span>{copy(locale, professionalExperience.context)}</span></div><div className="company-meta"><span>{copy(locale, professionalExperience.period)}</span></div></div>
    <div className="role-timeline" aria-label={pt ? "Linha do tempo na 2RPnet" : "2RPnet career timeline"}>{professionalExperience.roles.map((role) => <article className={`role-entry ${role.current ? "role-current" : ""}`} key={role.id}><div className="role-marker" aria-hidden="true" /><div className="role-content"><div className="role-top"><span className="role-period">{copy(locale, role.period)}</span></div><h3>{copy(locale, role.title)}</h3><p className="role-body">{copy(locale, role.body)}</p><ul>{role.contributions.map((item) => <li key={item.pt}>{copy(locale, item)}</li>)}</ul><div className="experience-tags">{role.technologies.map((tag) => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
    <div className="experience-contributions"><div className="section-kicker">{pt ? "CONTRIBUIÇÕES EM DESTAQUE" : "SELECTED CONTRIBUTIONS"}</div><div className="contribution-grid">{engineeringHighlights.slice(0, 3).map((highlight) => <article className="contribution-card" key={highlight.id}><div className="contribution-card-heading"><span>{highlight.index}</span><span>{pt ? "CONTRIBUIÇÃO" : "CONTRIBUTION"}</span></div><h4>{copy(locale, highlight.title)}</h4><p>{copy(locale, highlight.contribution)}</p><div className="experience-tags">{highlight.technologies.map((tag) => <span key={tag}>{tag}</span>)}</div><HighlightDiagram id={highlight.id} label={copy(locale, highlight.title)} /></article>)}</div></div>
  </section>;
}
