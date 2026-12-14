"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { projects } from "../content/projects-data";
import type { Locale } from "../lib/projects/types";
import ProjectVisual from "./projects/ProjectVisual";
import ExperienceSection from "./experience/ExperienceSection";
import EducationSection from "./education/EducationSection";
import TechnicalCapabilitiesSection from "./capabilities/TechnicalCapabilitiesSection";
import EngineeringLabSection from "./lab/EngineeringLabSection";
import "../app/homepage.css";

const Globe = dynamic(() => import("./GlobeSystem"), {
  ssr: false,
  loading: () => <div className="globe-fallback">FIG. 01 / GLOBAL SYSTEM</div>,
});
const sections = [
  "home",
  "experience",
  "work",
  "capabilities",
  "education",
  "lab",
  "about",
];
const labels = {
  pt: ["INÍCIO", "EXPERIÊNCIA", "PROJETOS", "COMPETÊNCIAS", "FORMAÇÃO", "LAB", "SOBRE / CONTATO"],
  en: ["HOME", "EXPERIENCE", "WORK", "CAPABILITIES", "EDUCATION", "LAB", "ABOUT / CONTACT"],
};
const selectedProjectSlugs = ["ai-fraud-detection", "unisenai", "fieldops"];

function homepageTechnologyLabel(label: string) {
  return label.replace(/\s+SDK\s*\d+(?:\.\d+)*/gi, "").replace(/\s+\d+(?:\.\d+)*/g, "").replace(/\s*\+\s*/g, " · ");
}

function homepageRole(slug: string, role: string) {
  if (slug === "ai-fraud-detection") return role.replace("Histórico documenta", "Atuação em").replace("History documents", "Work across");
  if (slug === "fieldops") return role.replace("O histórico registra contribuições na", "Contribuições na").replace(" em um produto desenvolvido por equipe.", " em produto desenvolvido por equipe.").replace("The history records contributions across", "Contributions across").replace(" within a team-built product.", " within a team-built product.");
  return role;
}

function ContactIcon({ type }: { type: "mail" | "github" | "linkedin" | "document" }) {
  const paths = {
    mail: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m4 7 8 6 8-6" /></>,
    github: <><path d="M9 19c-4 .9-4-2-5-2m10 4v-3.9c0-1 .1-1.4-.5-2 1.7-.2 3.5-.8 3.5-3.8a3 3 0 0 0-.8-2.2 2.8 2.8 0 0 0-.1-2.2S15.4 4.5 14 5.2a9.6 9.6 0 0 0-5 0C7.6 4.5 6.9 5 6.9 5a2.8 2.8 0 0 0-.1 2.2A3 3 0 0 0 6 9.3c0 3 1.8 3.6 3.5 3.8-.6.5-.6 1-.5 2V21" /></>,
    linkedin: <><path d="M6 9v9M6 6v.01M10 18v-5a3 3 0 0 1 6 0v5M10 9v9" /><rect x="3" y="3" width="18" height="18" rx="2" /></>,
    document: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v5h4M9 13h6M9 17h6" /></>,
  };
  return <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>;
}

export default function Portfolio({ locale }: { locale: Locale }) {
  const pt = locale === "pt";
  const [theme, setTheme] = useState("dark");
  const [active, setActive] = useState("home");
  useEffect(() => {
    const t =
      localStorage.getItem("theme") ||
      (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    setTheme(t);
    document.documentElement.dataset.theme = t;
    document.documentElement.lang = pt ? "pt-BR" : "en";
    const updateActive = () => {
      const marker = window.innerHeight * 0.35;
      let current = "home";
      document
        .querySelectorAll<HTMLElement>("main section[id]")
        .forEach((section) => {
          if (section.getBoundingClientRect().top <= marker)
            current = section.id;
        });
      setActive(current);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [pt]);
  function toggle() {
    const t = theme === "dark" ? "light" : "dark";
    setTheme(t);
    document.documentElement.dataset.theme = t;
    localStorage.setItem("theme", t);
  }
  return (
    <div className="shell">
      <header>
        <a className="brand" href="#home">
          LM_
        </a>
        <span className="header-label">
          {pt ? "PORTFÓLIO" : "PORTFOLIO"} / SYSTEM INTERFACE
        </span>
        <div className="header-right">
          <button
            onClick={toggle}
            aria-label={pt ? "Alternar tema" : "Toggle theme"}
          >
            ◐
          </button>
          <Link href={pt ? "/en" : "/pt"}>{pt ? "EN" : "PT"}</Link>
        </div>
      </header>
      <div className="layout">
        <aside>
          <div className="eyebrow">&gt;_ INDEX</div>
          <nav aria-label={pt ? "Navegação" : "Navigation"}>
            {sections.map((s, i) => (
              <a
                key={s}
                href={"#" + s}
                className={active === s ? "active" : ""}
                onClick={() => setActive(s)}
              >
                <span>0{i + 1}</span>
                <b>{labels[locale][i]}</b>
              </a>
            ))}
          </nav>
          <div className="context">
            <div className="eyebrow">// CONTEXT</div>
            <p>
              {pt
                ? "Engenharia de software, sistemas e inteligência artificial."
                : "Software engineering, systems and artificial intelligence."}
            </p>
            <span className="mono">
              SOROCABA / BR
              <br />
              UTC−03:00
            </span>
          </div>
        </aside>
        <main>
          <section className="section" id="home">
            <div className="hero">
              <div>
                <div className="eyebrow">01 / OVERVIEW</div>
                <h1>
                  {pt
                    ? "Software.\nSistemas.\nInteligência."
                    : "Software.\nSystems.\nIntelligence."}
                </h1>
                <div className="mono">LUCIANO MENEZES JÚNIOR</div>
                <div className="mono">SOFTWARE DEVELOPER / BACKEND &amp; AI</div>
                <p>
                  {pt
                    ? "Desenvolvo software para sistemas financeiros, com atuação em backend, engenharia de dados e inteligência artificial aplicada."
                    : "I build software for financial systems, working across backend engineering, data and applied artificial intelligence."}
                </p>
                <a className="primary" href="#work">
                  {pt ? "EXPLORAR PROJETOS" : "EXPLORE WORK"} ↗
                </a>
                <a className="hero-secondary" href="/curriculum.pdf" target="_blank" rel="noreferrer">
                  {pt ? "CONSULTAR CURRÍCULO" : "VIEW RESUME"} ↗
                </a>
              </div>
              <Globe theme={theme} locale={locale} />
            </div>
            <div className="strip mono">
              STACK / BACKEND · AI · ARCHITECTURE — LOCATION / SOROCABA, BR
            </div>
          </section>
          <ExperienceSection locale={locale} />
          <section className="section" id="work">
            <div className="eyebrow">03 / SELECTED WORK</div>
            <h2>{pt ? "Engenharia aplicada." : "Applied engineering."}</h2>
            <p className="section-intro">
              {pt
                ? "Sistemas reais, apresentados a partir de suas decisões técnicas, fluxos e evidências."
                : "Real systems presented through their technical decisions, flows and evidence."}
            </p>
            <div className="projects projects-featured">
              {selectedProjectSlugs.map((slug) => projects.find((project) => project.slug === slug)!).map((p, i) => (
                <Link
                  className={`project ${i === 0 ? "primary-card" : "secondary-card"}`}
                  key={p.slug}
                  href={"/" + locale + "/work/" + p.slug}
                >
                  <div className="meta">
                    0{i + 1} / PROJECT <span>↗</span>
                  </div>
                  <ProjectVisual cover={p.cover} label="" code={p.id} />
                  <strong>{p.title[locale]}</strong>
                  <small>{p.summary[locale]}</small>
                  <span className="project-role"><b>{pt ? "ATUAÇÃO" : "ROLE"}</b>{homepageRole(p.slug, p.role?.[locale] ?? p.value[locale])}</span>
                  <span className="project-tech"><b>STACK</b>{p.technologies.slice(0, 3).map((technology) => homepageTechnologyLabel(technology.label)).join(" · ")}</span>
                  <span className="project-link">
                    {pt ? "ABRIR ESTUDO" : "OPEN CASE"} ↗
                  </span>
                </Link>
              ))}
            </div>
          </section>
          <TechnicalCapabilitiesSection locale={locale} />
          <EducationSection locale={locale} />
          <EngineeringLabSection locale={locale} />
          <section className="section about-contact-section" id="about">
            <div className="eyebrow">07 / ABOUT &amp; CONTACT</div>
            <h2>{pt ? "Por trás dos sistemas." : "Behind the systems."}</h2>
            <div className="about-editorial"><p>{pt ? "Minha base combina desenvolvimento de software e automação industrial. Hoje trabalho com sistemas financeiros, backend, dados e inteligência artificial aplicada; nos projetos próprios, exploro como agentes e dispositivos podem ocupar o mesmo sistema." : "My background combines software development and industrial automation. I currently work with financial systems, backend, data and applied AI; in personal projects, I explore how agents and devices can share the same system."}</p><p>{pt ? "Gosto de transformar problemas operacionais em fluxos claros: uma API que sustenta uma decisão, um modelo de dados que torna um incidente investigável ou uma interface que aproxima pessoas e sistemas." : "I like turning operational problems into clear flows: an API that supports a decision, a data model that makes an incident investigable, or an interface that brings people and systems closer."}</p></div>
            <div className="about-meta"><div><span>{pt ? "BASE" : "BASE"}</span><strong>{pt ? "Software + automação" : "Software + automation"}</strong></div><div><span>{pt ? "ATUAÇÃO" : "FOCUS"}</span><strong>{pt ? "Backend + sistemas financeiros" : "Backend + financial systems"}</strong></div><div><span>{pt ? "INTERESSE" : "INTEREST"}</span><strong>{pt ? "Arquitetura + IA aplicada" : "Architecture + applied AI"}</strong></div></div>
          </section>
          <div id="contact" className="contact-anchor" aria-hidden="true" />
          <section className="contact-subsection" aria-labelledby="contact-title">
            <div className="eyebrow">{pt ? "CONTATO" : "CONTACT"}</div>
            <h2 id="contact-title">{pt ? "Vamos conversar." : "Let's talk."}</h2>
            <p className="contact-intro">{pt ? "Para oportunidades, colaborações ou uma conversa sobre sistemas aplicados." : "For opportunities, collaborations or a conversation about applied systems."}</p>
            <div className="links">
              <a href="mailto:luciano.menezes.jr11@gmail.com"><ContactIcon type="mail" />luciano.menezes.jr11@gmail.com <span aria-hidden="true">↗</span></a>
              <a href="https://github.com/lucianomenezesjr"><ContactIcon type="github" />GitHub <span aria-hidden="true">↗</span></a>
              <a href="https://www.linkedin.com/in/luciano-j%C3%BAnior-89b6b7211/">
                <ContactIcon type="linkedin" />LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a href="/curriculum.pdf" target="_blank" rel="noreferrer"><ContactIcon type="document" />{pt ? "Currículo PDF" : "Resume PDF"} <span aria-hidden="true">↗</span></a>
            </div>
          </section>
          <footer>LM_ / PORTFOLIO — SYSTEM INTERFACE · 2026</footer>
        </main>
      </div>
    </div>
  );
}
