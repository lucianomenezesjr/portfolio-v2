import type { ExperienceLocale } from "../../content/experience";
import { education } from "../../content/experience";
import "../../app/education.css";

const copy = (locale: ExperienceLocale, value: { pt: string; en: string }) => value[locale];

export default function EducationSection({ locale }: { locale: ExperienceLocale }) {
  const pt = locale === "pt";
  return (
    <section className="section education-section" id="education" aria-labelledby="education-title">
      <div className="eyebrow">05 / {pt ? "FORMAÇÃO E CERTIFICAÇÕES" : "EDUCATION & CREDENTIALS"}</div>
      <div className="education-heading">
        <div>
          <h2 id="education-title">{pt ? "Formação e certificações." : "Education & credentials."}</h2>
          <p>{pt ? "A base acadêmica e técnica que sustenta meu trabalho com software e sistemas físicos." : "The academic and technical foundation behind my work with software and physical systems."}</p>
        </div>
      </div>
      <article className="degree-entry">
        <div className="degree-meta"><span>{copy(locale, education.degree.period)}</span><b>{copy(locale, education.degree.status)}</b></div>
        <div><h3>{copy(locale, education.degree.title)}</h3><p className="education-org">{copy(locale, education.degree.organization)}</p><p>{pt ? "Formação em engenharia de software, desenvolvimento de aplicações, arquitetura, dados e produto." : "Education in software engineering, application development, architecture, data and product."}</p></div>
      </article>
      <div className="technical-grid">
        {education.technical.map((item) => <article key={item.title.pt}><div className="degree-meta"><span>{item.period}</span><b>{copy(locale, item.status)}</b></div><h3>{copy(locale, item.title)}</h3><p className="education-org">{copy(locale, item.organization)}</p></article>)}
      </div>
      <div className="credentials"><span className="section-kicker">{pt ? "CREDENCIAIS E IDIOMAS" : "CREDENTIALS & LANGUAGES"}</span>{education.credentials.map((credential) => <div className="credential-row" key={credential.title.pt}><strong>{copy(locale, credential.title)}</strong><span>{copy(locale, credential.kind)}</span></div>)}</div>
    </section>
  );
}
