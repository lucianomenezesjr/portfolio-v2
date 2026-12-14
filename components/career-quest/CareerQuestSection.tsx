"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { JourneyLocale } from "../../lib/journey";
import { QUEST_SAVE_KEY, questSkills, questWorlds } from "../../lib/career-quest";
import "../../app/experience.css";

const GameContainer = dynamic(() => import("./GameContainer"), { ssr: false, loading: () => <div className="quest-loading mono">LOADING GAME MODULE...</div> });

export default function CareerQuestSection({ locale }: { locale: JourneyLocale }) {
  const pt = locale === "pt"; const [mode, setMode] = useState<"menu" | "map" | "play">("menu"); const [completed, setCompleted] = useState(false);
  useEffect(() => { try { const stored = JSON.parse(localStorage.getItem(QUEST_SAVE_KEY) ?? "{}"); setCompleted(Boolean(stored.completedWorlds?.includes("world-01"))); } catch { setCompleted(false); } }, [mode]);
  const goPlay = () => setMode("play");
  return <section className="section career-quest-section" id="career-quest" aria-labelledby="career-quest-title">
    <div className="quest-heading"><div><div className="eyebrow">03.1 / INTERACTIVE EXPERIENCE</div><h2 id="career-quest-title">LM_ — Career Quest</h2><p>{pt ? "Minha trajetória, uma habilidade de cada vez." : "My journey, one skill at a time."}</p></div><span className="quest-status">{completed ? "WORLD 01 / COMPLETE" : "WORLD 01 / AVAILABLE"}</span></div>
    <div className="quest-viewport" aria-label={pt ? "Viewport do jogo Career Quest" : "Career Quest game viewport"}>
      {mode === "menu" && <div className="quest-menu"><div className="quest-scene-bg" aria-hidden="true"><img src="/game/career-quest/backgrounds/sky.svg" alt="" /><img src="/game/career-quest/backgrounds/far.svg" alt="" /><img src="/game/career-quest/backgrounds/mid.svg" alt="" /><img src="/game/career-quest/backgrounds/foreground.svg" alt="" /></div><div className="quest-menu-shade" /><div className="quest-menu-copy"><span className="mono">LM_001 / WORLD 01</span><h3>Career Quest</h3><p>{pt ? "The Beginning · Ensino técnico" : "The Beginning · Technical education"}</p><div className="quest-menu-actions"><button type="button" className="primary" onClick={goPlay}>{completed ? (pt ? "CONTINUAR" : "CONTINUE") : (pt ? "JOGAR" : "PLAY")} ↗</button><button type="button" onClick={() => setMode("map")}>{pt ? "MAPA" : "MAP"}</button></div></div></div>}
      {mode === "map" && <div className="quest-world-map"><div className="quest-map-head"><span className="mono">LM_ / CAREER QUEST</span><button type="button" onClick={() => setMode("menu")}>{pt ? "Voltar" : "Back"}</button></div><h3>{pt ? "Mapa da jornada" : "Journey map"}</h3><p>{pt ? "World 01 é a única fase jogável nesta entrega." : "World 01 is the only playable stage in this release."}</p><div className="quest-path">{questWorlds.slice(0, 1).map((world) => <button type="button" className={completed ? "complete" : "available"} key={world.id} onClick={goPlay}><span>{world.id.toUpperCase()}</span><strong>{world.title[locale]}</strong><small>{completed ? "COMPLETE" : "AVAILABLE"}</small></button>)}<span className="quest-path-line" aria-hidden="true" /><span className="quest-next-marker">→</span></div></div>}
      {mode === "play" && <GameContainer locale={locale} onClose={() => setMode("menu")} />}
    </div>
    <div className="quest-meta"><div><span className="eyebrow">{pt ? "HABILIDADES INICIAIS" : "INITIAL SKILLS"}</span><p>{questSkills.slice(0, 4).map((skill) => skill.label[locale]).join(" · ")}</p></div><span className="quest-focus-note mono">{pt ? "Clique em JOGAR para carregar o módulo" : "Select PLAY to load the module"}</span></div>
  </section>;
}
