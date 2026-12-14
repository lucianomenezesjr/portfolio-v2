"use client";

import { useState } from "react";
import type { Locale } from "../../lib/projects/types";
import "../../app/uni-senai-ecosystem.css";

type Audience = "students" | "faculty" | "coordination" | "community";

const copy = {
  pt: {
    figure: "FIG.01 / ECOSSISTEMA INSTITUCIONAL",
    footer: "GESTÃO ACADÊMICA ↔ VISIBILIDADE INSTITUCIONAL",
    platform: "Plataforma Digital",
    institution: "UniSENAI Sorocaba",
    students: ["Estudantes", "Participação acadêmica"],
    faculty: ["Docentes", "Orientação"],
    coordination: ["Coordenação", "Gestão"],
    community: ["Comunidade e parceiros", "Visibilidade e oportunidades"],
    aria: "Ecossistema institucional da Plataforma Digital UniSENAI Sorocaba",
  },
  en: {
    figure: "FIG.01 / INSTITUTIONAL ECOSYSTEM",
    footer: "ACADEMIC MANAGEMENT ↔ INSTITUTIONAL VISIBILITY",
    platform: "Digital Platform",
    institution: "UniSENAI Sorocaba",
    students: ["Students", "Academic participation"],
    faculty: ["Faculty", "Guidance"],
    coordination: ["Coordination", "Management"],
    community: ["Community and partners", "Visibility and opportunities"],
    aria: "Institutional ecosystem of the UniSENAI Sorocaba Digital Platform",
  },
} as const;

function AudienceIcon({ type }: { type: Audience }) {
  if (type === "students") return <><circle cx="0" cy="-5" r="4" /><path d="M-8 8c1-6 15-6 16 0M-10-11 0-16 10-11 0-7Z" /></>;
  if (type === "faculty") return <><circle cx="0" cy="-6" r="4" /><path d="M-9 8c1-7 17-7 18 0M-11-15h22M-8-15v6M8-15v6" /></>;
  if (type === "coordination") return <><circle cx="0" cy="-6" r="4" /><path d="M-9 8c1-7 17-7 18 0M-12-14h24M-7-14v5M0-14v5M7-14v5" /></>;
  return <><circle cx="0" cy="-7" r="4" /><path d="M-9 8c1-7 17-7 18 0M-12-14 0-19 12-14 0-9Z" /></>;
}

function AudienceNode({ type, x, y, active, locale, onEnter, onLeave }: { type: Audience; x: number; y: number; active: boolean; locale: Locale; onEnter: () => void; onLeave: () => void }) {
  const text = copy[locale][type];
  return (
    <g className={`ecosystem-audience ecosystem-${type} ${active ? "is-active" : ""}`} transform={`translate(${x} ${y})`} tabIndex={0} role="button" aria-label={`${text[0]} — ${text[1]}`} onMouseEnter={onEnter} onMouseLeave={onLeave} onFocus={onEnter} onBlur={onLeave}>
      <rect className="ecosystem-node-bg" width="119" height="68" rx="1" />
      <g className="ecosystem-icon" transform="translate(59.5 20)"><AudienceIcon type={type} /></g>
      <text className="ecosystem-node-title" x="59.5" y="45">{text[0]}</text>
      <text className="ecosystem-node-subtitle" x="59.5" y="58">{text[1]}</text>
    </g>
  );
}

export default function UniSenaiEcosystemVisual({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<Audience | null>(null);
  const text = copy[locale];

  return (
    <figure className="uni-senai-ecosystem">
      <figcaption className="ecosystem-header">{text.figure}</figcaption>
      <div className="ecosystem-canvas">
        <svg viewBox="0 0 440 320" preserveAspectRatio="xMidYMid meet" role="img" aria-label={text.aria}>
          <defs><pattern id="ecosystem-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="currentColor" strokeWidth="1" /></pattern></defs>
          <rect className="ecosystem-grid" width="440" height="320" fill="url(#ecosystem-grid)" />
          <circle className="ecosystem-ring ring-outer" cx="220" cy="160" r="128" />
          <circle className="ecosystem-ring ring-inner" cx="220" cy="160" r="106" />
          <g className="ecosystem-connections" aria-hidden="true">
            <line className={active && active !== "students" ? "is-muted" : ""} x1="220" y1="108" x2="220" y2="73" />
            <line className={active && active !== "faculty" ? "is-muted" : ""} x1="146" y1="160" x2="124" y2="160" />
            <line className={active && active !== "coordination" ? "is-muted" : ""} x1="294" y1="160" x2="316" y2="160" />
            <line className={active && active !== "community" ? "is-muted" : ""} x1="220" y1="212" x2="220" y2="246" />
          </g>
          <g className="ecosystem-core">
            <rect x="146" y="108" width="148" height="104" rx="1" />
            <path className="ecosystem-core-icon" d="M220 124 234 131v17c0 11-6 18-14 23-8-5-14-12-14-23v-17Z" />
            <path className="ecosystem-core-mark" d="M213 139h14M213 146h14M216 153h8" />
            <text x="220" y="181">{text.platform}</text>
            <text className="ecosystem-core-subtitle" x="220" y="197">{text.institution}</text>
          </g>
          <AudienceNode type="students" x={145} y={5} active={active === "students"} locale={locale} onEnter={() => setActive("students")} onLeave={() => setActive(null)} />
          <AudienceNode type="faculty" x={5} y={122} active={active === "faculty"} locale={locale} onEnter={() => setActive("faculty")} onLeave={() => setActive(null)} />
          <AudienceNode type="coordination" x={316} y={122} active={active === "coordination"} locale={locale} onEnter={() => setActive("coordination")} onLeave={() => setActive(null)} />
          <g className="ecosystem-community" transform="translate(122 246)" tabIndex={0} role="button" aria-label={`${text.community[0]} — ${text.community[1]}`} onMouseEnter={() => setActive("community")} onMouseLeave={() => setActive(null)} onFocus={() => setActive("community")} onBlur={() => setActive(null)}>
            <rect className="ecosystem-node-bg" width="196" height="68" rx="1" />
            <g className="ecosystem-icon" transform="translate(98 20)"><AudienceIcon type="community" /></g>
            <text className="ecosystem-node-title" x="98" y="45">{text.community[0]}</text>
            <text className="ecosystem-node-subtitle" x="98" y="58">{text.community[1]}</text>
          </g>
        </svg>
      </div>
      <div className="ecosystem-footer">{text.footer}</div>
    </figure>
  );
}
