"use client";
import { useState } from "react";
import type { Locale, ProductExplorerView, Project } from "../../lib/projects/types";
import { copy } from "../../lib/projects/types";
import "../../app/uni-explorer.css";
import "../../app/uni-inspector.css";

export default function UniSENAIExplorer({ project, locale }: { project: Project; locale: Locale }) {
  const views = project.productExplorer ?? [];
  const [viewId, setViewId] = useState<ProductExplorerView["id"]>("ecosystem");
  const view = views.find((item) => item.id === viewId) ?? views[0];
  const [selectedId, setSelectedId] = useState<string | undefined>(view?.items[0]?.id);
  if (!view) return null;
  const selected = view.items.find((item) => item.id === selectedId) ?? view.items[0];
  const label = (id: ProductExplorerView["id"]) =>
    locale === "pt"
      ? { ecosystem: "Ecossistema", identity: "Identidade", data: "Dados", governance: "Governança" }[id]
      : { ecosystem: "Ecosystem", identity: "Identity", data: "Data", governance: "Governance" }[id];
  const statusLabel = (status: ProductExplorerView["items"][number]["status"]) => locale === "pt"
    ? { implemented: "Implementado", partial: "Parcial", future: "Planejado", documented: "Definido" }[status]
    : { implemented: "Implemented", partial: "Partial", future: "Planned", documented: "Defined" }[status];
  return (
    <section className="explorer uni-explorer" id="ecosystem" aria-labelledby="unisenai-explorer-title">
      <div className="explorer-head">
        <div>
          <div className="eyebrow">04 / {locale === "pt" ? "ECOSSISTEMA DO PRODUTO" : "PRODUCT ECOSYSTEM"}</div>
          <h2 id="unisenai-explorer-title">{locale === "pt" ? "Como a plataforma se organiza" : "How the platform is organized"}</h2>
          <p>{locale === "pt" ? "Uma leitura de produto para separar módulos, fronteiras de acesso, dados e decisões de governança." : "A product view separating modules, access boundaries, data and governance decisions."}</p>
        </div>
        <div className="level-tabs" role="tablist" aria-label={locale === "pt" ? "Visões do produto" : "Product views"}>
          {views.map((item) => <button type="button" role="tab" aria-selected={view.id === item.id} className={view.id === item.id ? "active" : ""} key={item.id} onClick={() => { setViewId(item.id); setSelectedId(item.items[0]?.id); }}>{label(item.id)}</button>)}
        </div>
      </div>
      <div className="uni-map-grid">
        <div className="uni-map" aria-label={copy(view.title, locale)}>
          <div className="uni-map-heading"><span>{copy(view.title, locale)}</span><small>{view.items.length.toString().padStart(2, "0")} NODES</small></div>
          <div className="uni-map-items">
            {view.items.map((item) => <button type="button" className={`uni-map-item ${selected?.id === item.id ? "active" : ""}`} key={item.id} onClick={() => setSelectedId(item.id)}><span>{item.id.toUpperCase()}</span><strong>{copy(item.label, locale)}</strong><small>{copy(item.type, locale)}</small></button>)}
          </div>
          <div className="uni-map-connections" aria-hidden="true">
            {view.connections.map((connection) => <span key={`${connection.from}-${connection.to}`}>{connection.from} → {connection.to}{connection.label ? ` · ${copy(connection.label, locale)}` : ""}</span>)}
          </div>
        </div>
        <aside className="uni-inspector" aria-live="polite">
          <div className="eyebrow">{locale === "pt" ? "DETALHE DO ELEMENTO" : "ELEMENT DETAIL"}</div>
          <h3>{copy(selected.label, locale)}</h3>
          <p className="inspector-type">{copy(selected.type, locale)} · {statusLabel(selected.status)}</p>
          <p>{copy(selected.responsibility, locale)}</p>
          <p className="inspector-detail">{copy(selected.details, locale)}</p>
          <div className="inspector-facts">
            {selected.actors && <div><strong>{locale === "pt" ? "Atores" : "Actors"}</strong><span>{selected.actors.map((item) => copy(item, locale)).join(" · ")}</span></div>}
            {selected.inputs && <div><strong>{locale === "pt" ? "Entradas" : "Inputs"}</strong><span>{selected.inputs.map((item) => copy(item, locale)).join(" · ")}</span></div>}
            {selected.outputs && <div><strong>{locale === "pt" ? "Saídas" : "Outputs"}</strong><span>{selected.outputs.map((item) => copy(item, locale)).join(" · ")}</span></div>}
            {selected.dependencies && <div><strong>{locale === "pt" ? "Dependências" : "Dependencies"}</strong><span>{selected.dependencies.map((item) => copy(item, locale)).join(" · ")}</span></div>}
          </div>
        </aside>
      </div>
      <details className="architecture-text"><summary>{locale === "pt" ? "Ver alternativa textual completa" : "View complete text alternative"}</summary>{view.items.map((item) => <div className="architecture-text-node" key={item.id}><strong>{copy(item.label, locale)}</strong><span>{copy(item.responsibility, locale)}</span></div>)}</details>
    </section>
  );
}
