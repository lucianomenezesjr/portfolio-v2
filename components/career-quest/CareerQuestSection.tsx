"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { JourneyLocale } from "../../lib/journey";
import { QUEST_SAVE_KEY, questSkills, questWorlds } from "../../lib/career-quest";
import "../../app/experience.css";

const GameContainer = dynamic(() => import("./GameContainer"), { ssr: false, loading: () => <div className="quest-loading mono">LOADING GAME MODULE...</div> });

export default function CareerQuestSection({ locale }: { locale: JourneyLocale }) {
  const pt = locale === "pt"; const [open, setOpen] = useState(false); const [completed, setCompleted] = useState(false);
  useEffect(() => { try { const stored = JSON.parse(localStorage.getItem(QUEST_SAVE_KEY) ?? "{}"); setCompleted(Boolean(stored.completedWorlds?.includes("world-01"))); } catch { setCompleted(false); } }, [open]);
  return <section className="section career-quest-section" id="career-quest" aria-labelledby="career-quest-title">
    <div className="quest-heading"><div><div className="eyebrow">03.1 / INTERACTIVE EXPERIENCE</div><h2 id="career-quest-title">LM_ — Career Quest</h2><p>{pt ? "Um minigame independente sobre aprender, construir e atravessar sistemas. A experiência formal acima é a fonte profissional; aqui, a trajetória vira um universo jogável." : "An independent mini-game about learning, building and moving through systems. The formal experience above is the professional source; here, the journey becomes a playable universe."}</p></div><span className="quest-status">{completed ? "WORLD 01 / COMPLETE" : "WORLD 01 / AVAILABLE"}</span></div>
    <div className="quest-layout"><div className="quest-cover"><img src="/game/career-quest/characters/lm-001-reference-sheet.png" alt={pt ? "Ficha visual do personagem LM_001 em pixel art" : "LM_001 pixel-art character design sheet"} /><div className="quest-cover-overlay"><span className="mono">LM_001 / CHARACTER DESIGN LOCK</span><strong>{pt ? "The Beginning" : "The Beginning"}</strong><small>{pt ? "World 01 · Ensino técnico" : "World 01 · Technical education"}</small></div></div><div className="quest-map"><div className="eyebrow">{pt ? "MAPA DE PROGRESSÃO" : "PROGRESSION MAP"}</div>{questWorlds.map((world, index) => <div className={`quest-world ${index === 0 ? "available" : "planned"} ${completed && index === 0 ? "complete" : ""}`} key={world.id}><span>{world.id.toUpperCase()}</span><strong>{world.title[locale]}</strong><small>{world.subtitle[locale]}</small><em>{index === 0 ? (completed ? "COMPLETE" : "AVAILABLE") : "PLANNED / LOCKED"}</em></div>)}</div></div>
    <div className="quest-meta"><div><span className="eyebrow">{pt ? "HABILIDADES INICIAIS" : "INITIAL SKILLS"}</span><p>{questSkills.slice(0, 3).map((skill) => skill.label[locale]).join(" · ")}</p></div><button className="primary quest-launch" type="button" onClick={() => setOpen(true)}>{pt ? "JOGAR WORLD 01" : "PLAY WORLD 01"} ↗</button></div>
    {open && <div className="quest-modal" role="dialog" aria-modal="true" aria-labelledby="career-quest-game-title"><div className="quest-modal-head"><h3 id="career-quest-game-title">LM_ — Career Quest / World 01</h3><button type="button" onClick={() => setOpen(false)} aria-label={pt ? "Fechar jogo" : "Close game"}>×</button></div><GameContainer locale={locale} onClose={() => setOpen(false)} /></div>}
  </section>;
}
