"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { journeyStages, type JourneyLocale } from "../../lib/journey";
import JourneyAvatar from "./JourneyAvatar";
import "../../app/journey.css";

export default function JourneySection({ locale }: { locale: JourneyLocale }) {
  const pt = locale === "pt";
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    const update = () => {
      const element = sectionRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const travel = Math.max(element.offsetHeight - window.innerHeight, 1);
      const nextProgress = Math.min(1, Math.max(0, -rect.top / travel));
      setProgress(nextProgress);
      setActiveIndex(Math.min(journeyStages.length - 1, Math.floor(nextProgress * journeyStages.length)));
    };
    updateMotion(); update();
    motionQuery.addEventListener("change", updateMotion);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { motionQuery.removeEventListener("change", updateMotion); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  const active = journeyStages[activeIndex];
  const selectStage = (index: number) => {
    setActiveIndex(index);
    setProgress(index / (journeyStages.length - 1));
  };

  return <section className="section journey-section" id="experience" ref={sectionRef} aria-labelledby="journey-title">
    <div className="journey-head"><div>
      <div className="eyebrow">03 / {pt ? "TRAJETÓRIA EM CONSTRUÇÃO" : "JOURNEY THROUGH SYSTEMS"}</div>
      <h2 id="journey-title">{pt ? "Uma trajetória feita de sistemas." : "A journey made of systems."}</h2>
      <p className="journey-intro">{pt ? "O avatar avança conforme você percorre a seção. Cada checkpoint abre uma camada da história — formação, prática, sistemas e próxima fase." : "The avatar advances as you move through the section. Each checkpoint opens a layer of the story — study, practice, systems and what comes next."}</p>
    </div><span className="journey-mode">SCROLL MODE / ACTIVE</span></div>
    <div className="journey-layout">
      <div className="journey-track-shell" aria-label={pt ? "Linha do tempo da trajetória" : "Journey timeline"}>
        <div className="journey-track" style={{ "--journey-progress": progress } as CSSProperties}>
          <div className="journey-track-line" /><div className="journey-track-signal" />
          <div className="journey-character-anchor"><JourneyAvatar state={active.kind === "next" ? "celebrate" : active.kind === "system" ? "inspect" : progress > 0.04 ? "walk" : "idle"} /></div>
          <ol className="journey-checkpoints">
            {journeyStages.map((stage, index) => <li key={stage.id} id={`journey-stage-${index}`} className={index === activeIndex ? "is-active" : index < activeIndex ? "is-complete" : ""}>
              <button type="button" onClick={() => selectStage(index)} aria-current={index === activeIndex ? "step" : undefined}><span className="journey-node">{stage.index}</span><span className="journey-stage-label">{stage.label[locale]}</span><strong>{stage.title[locale]}</strong></button>
            </li>)}
          </ol>
        </div>
        <div className="journey-track-footer mono"><span>{pt ? "SCROLL PARA AVANÇAR" : "SCROLL TO ADVANCE"}</span><span>{String(activeIndex + 1).padStart(2, "0")} / {String(journeyStages.length).padStart(2, "0")}</span></div>
      </div>
      <article className="journey-inspector" aria-live="polite"><div className="eyebrow">{active.index} / {active.label[locale]}</div><h3>{active.title[locale]}</h3><p className="journey-period">{active.period[locale]}</p><p className="journey-description">{active.description[locale]}</p><p className="journey-detail">{active.detail[locale]}</p><div className="journey-signal"><span>{pt ? "SINAL" : "SIGNAL"}</span><strong>{active.signal[locale]}</strong></div><div className="journey-alt"><span>{pt ? "Alternativa textual" : "Text alternative"}</span><p>{journeyStages.map((stage) => stage.title[locale]).join(" → ")}</p></div></article>
    </div>
  </section>;
}
