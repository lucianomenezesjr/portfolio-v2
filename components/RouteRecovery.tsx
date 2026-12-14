"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import "../app/route-recovery.css";
import "../app/route-recovery-mobile.css";
import "../app/route-recovery-redirect.css";

type Locale = "pt" | "en";
type NodeId = "source" | "relay-a" | "relay-b" | "relay-c" | "relay-d" | "target" | "fault";
type Point = { id: NodeId; x: number; y: number; label: string; kind: "source" | "target" | "relay" | "fault" };
type Edge = { from: NodeId; to: NodeId; broken?: boolean };
type Graph = { points: Point[]; edges: Edge[]; solution: NodeId[]; variant: string };

const basePoints: Point[] = [
  { id: "source", x: 74, y: 245, label: "SOURCE", kind: "source" },
  { id: "relay-a", x: 218, y: 136, label: "RLY-01", kind: "relay" },
  { id: "relay-b", x: 218, y: 354, label: "RLY-02", kind: "relay" },
  { id: "relay-c", x: 414, y: 245, label: "CORE-01", kind: "relay" },
  { id: "relay-d", x: 610, y: 136, label: "RLY-03", kind: "relay" },
  { id: "fault", x: 610, y: 354, label: "FAULT-01", kind: "fault" },
  { id: "target", x: 806, y: 245, label: "TARGET", kind: "target" },
];

const baseEdges: Edge[] = [
  { from: "source", to: "relay-a" },
  { from: "source", to: "relay-b" },
  { from: "relay-a", to: "relay-c" },
  { from: "relay-b", to: "relay-c" },
  { from: "relay-c", to: "relay-d" },
  { from: "relay-c", to: "fault", broken: true },
  { from: "relay-d", to: "target" },
  { from: "fault", to: "target", broken: true },
];

const baseSolution: NodeId[] = ["source", "relay-a", "relay-c", "relay-d", "target"];

const graphVariants: Graph[] = [
  { points: basePoints, edges: baseEdges, solution: baseSolution, variant: "A" },
  {
    points: basePoints.map((item) => item.id === "relay-a" || item.id === "relay-b" ? { ...item, y: item.id === "relay-a" ? 354 : 136 } : item),
    edges: baseEdges,
    solution: ["source", "relay-b", "relay-c", "relay-d", "target"],
    variant: "B",
  },
  {
    points: basePoints.map((item) => item.id === "relay-c" || item.id === "relay-d" ? { ...item, x: item.id === "relay-c" ? 450 : 690 } : item),
    edges: [
      { from: "source", to: "relay-a" }, { from: "source", to: "relay-b" },
      { from: "relay-a", to: "relay-c" }, { from: "relay-b", to: "relay-c" },
      { from: "relay-c", to: "relay-d" }, { from: "relay-c", to: "fault", broken: true },
      { from: "relay-d", to: "target" }, { from: "fault", to: "target", broken: true },
    ],
    solution: baseSolution,
    variant: "C",
  },
];

export default function RouteRecovery() {
  const pathname = usePathname();
  const router = useRouter();
  const locale: Locale = pathname?.startsWith("/en") ? "en" : "pt";
  const pt = locale === "pt";
  const [theme, setTheme] = useState("dark");
  const [route, setRoute] = useState<NodeId[]>(["source"]);
  const [suggested, setSuggested] = useState<NodeId | null>(null);
  const [invalid, setInvalid] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [graph, setGraph] = useState<Graph>(graphVariants[0]);
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme") ?? "dark";
    setTheme(stored);
    document.documentElement.dataset.theme = stored;
    const media = window.matchMedia("(max-width: 650px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    const previous = Number(localStorage.getItem("route-graph-index") ?? "-1");
    const next = (previous + 1) % graphVariants.length;
    localStorage.setItem("route-graph-index", String(next));
    setGraph(graphVariants[next]);
    setRoute(["source"]);
    setSuggested(null);
    setInvalid(false);
    setHintUsed(false);
    return () => media.removeEventListener("change", update);
  }, []);

  const current = route[route.length - 1];
  const complete = current === "target";
  const nextSolution = graph.solution[route.length];

  useEffect(() => {
    if (!complete) {
      setRedirecting(false);
      return;
    }
    setRedirecting(true);
    const timeout = window.setTimeout(() => router.push(`/${locale}`), 2800);
    return () => window.clearTimeout(timeout);
  }, [complete, locale, router]);
  const adjacent = useMemo(() => new Set(graph.edges.flatMap((edge) => {
    if (edge.broken) return [];
    if (edge.from === current) return [edge.to];
    if (edge.to === current) return [edge.from];
    return [];
  })), [current, graph]);

  const text = {
    eyebrow: pt ? "SYS.ERR / HTTP 404" : "SYS.ERR / HTTP 404",
    title: pt ? "Você saiu da rota." : "You left the route.",
    description: pt ? "O endereço solicitado não existe. Mas toda conexão pode ser reconstruída." : "The requested address does not exist. But every connection can be rebuilt.",
    home: pt ? "Voltar ao início" : "Return home",
    work: pt ? "Explorar projetos" : "Explore projects",
    optional: pt ? "Ou recuperar a conexão" : "Or recover the connection",
    module: pt ? "MÓDULO DE RECUPERAÇÃO DE REDE" : "NETWORK RECOVERY MODULE",
    instruction: pt ? "Selecione nós conectados para reconstruir uma rota entre SOURCE e TARGET." : "Select connected nodes to rebuild a route between SOURCE and TARGET.",
    current: pt ? "NÓ ATUAL" : "CURRENT NODE",
    available: pt ? "DISPONÍVEIS" : "AVAILABLE",
    route: pt ? "ROTA" : "ROUTE",
    reset: pt ? "Reiniciar" : "Restart",
    hint: pt ? "Solicitar dica" : "Request hint",
    success: pt ? "Rota reconstruída / conexão restabelecida" : "Route rebuilt / connection restored",
    redirecting: pt ? "Conexão restabelecida — redirecionando ao início..." : "Connection restored — returning home...",
    fail: pt ? "Conexão inválida — escolha um nó adjacente disponível." : "Invalid connection — choose an available adjacent node.",
    footer: pt ? "CONEXÃO / NÃO RESOLVIDA" : "CONNECTION / UNRESOLVED",
  };

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  }

  function selectNode(id: NodeId) {
    if (id === "source") return;
    if (route.includes(id)) {
      setRoute((value) => {
        const index = value.indexOf(id);
        return index === value.length - 1 ? value.slice(0, -1) : value.slice(0, index + 1);
      });
      setSuggested(null);
      setInvalid(false);
      return;
    }
    if (!adjacent.has(id) || route.includes(id)) {
      if (!complete) setInvalid(true);
      return;
    }
    setInvalid(false);
    setSuggested(null);
    setRoute((value) => [...value, id]);
  }

  function undo() {
    if (route.length > 1) {
      setRoute((value) => value.slice(0, -1));
      setInvalid(false);
    }
  }

  function hint() {
    if (!nextSolution) return;
    setHintUsed(true);
    setSuggested(nextSolution);
  }

  function reset() {
    setRoute(["source"]);
    setSuggested(null);
    setInvalid(false);
    setHintUsed(false);
  }

  const displayPoints = mobile
    ? graph.points.map((item) => ({ ...item, x: { source: 42, "relay-a": 120, "relay-b": 120, "relay-c": 210, "relay-d": 300, fault: 300, target: 378 }[item.id], y: { source: 210, "relay-a": 116, "relay-b": 304, "relay-c": 210, "relay-d": 116, fault: 304, target: 210 }[item.id] }))
    : graph.points;
  const point = (id: NodeId) => displayPoints.find((item) => item.id === id)!;
  const nodeState = (item: Point) => {
    if (item.kind === "fault") return "fault";
    if (route.includes(item.id)) return item.id === current ? "current" : "active";
    if (suggested === item.id) return "suggested";
    if (adjacent.has(item.id)) return "available";
    return "idle";
  };

  return (
    <main className="recovery-page">
      <header className="recovery-header">
        <Link href={`/${locale}`} className="recovery-mark" aria-label="LM_ home">LM_</Link>
        <span className="recovery-system">SYSTEM INTERFACE / RECOVERY</span>
        <div className="recovery-actions">
          <button type="button" onClick={toggleTheme} aria-label={pt ? "Alternar tema" : "Toggle theme"}>{theme === "dark" ? "☼" : "◐"}</button>
          <Link href={`/${locale === "pt" ? "en" : "pt"}`} aria-label={pt ? "Mudar para inglês" : "Switch to Portuguese"}>{locale === "pt" ? "EN" : "PT"}</Link>
        </div>
      </header>
      <div className="recovery-layout">
        <section className="recovery-copy" aria-labelledby="recovery-title">
          <span className="recovery-eyebrow">{text.eyebrow}</span>
          <div className="recovery-code">404<span>.</span></div>
          <h1 id="recovery-title">{text.title}</h1>
          <p>{text.description}</p>
          <div className="recovery-links">
            <Link href={`/${locale}`} className="recovery-primary">{text.home} <span>↓</span></Link>
            <Link href={`/${locale}#work`} className="recovery-secondary">{text.work} ↗</Link>
          </div>
          <p className="recovery-optional">{text.optional} <span>↓</span></p>
          <div className="recovery-status" role="status" aria-live="polite">
            <span className={complete ? "status-dot complete" : "status-dot"} />
            {redirecting ? text.redirecting : complete ? text.success : invalid ? text.fail : `${text.current} / ${point(current).label}`}
          </div>
        </section>
        <section className="network-module" aria-labelledby="network-title">
          <div className="network-heading">
            <div><span className="recovery-eyebrow">04 / {text.module}</span><h2 id="network-title">Network Recovery</h2><p>{text.instruction}</p></div>
            <span className="network-counter">GRAPH {graph.variant} · {String(route.length - 1).padStart(2, "0")} / {String(graph.solution.length - 1).padStart(2, "0")}</span>
          </div>
          <div className="network-canvas">
            <svg viewBox={mobile ? "0 0 420 420" : "0 0 880 490"} role="img" aria-label={text.instruction}>
              <defs><pattern id="recovery-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="1" /></pattern></defs>
              <rect width="100%" height="100%" fill="url(#recovery-grid)" className="network-grid" />
              {graph.edges.map((edge) => {
                const from = point(edge.from);
                const to = point(edge.to);
                const active = route.includes(edge.from) && route.includes(edge.to);
                const available = edge.from === current || edge.to === current;
                return (
                  <g key={`${edge.from}-${edge.to}`} className={`network-edge ${edge.broken ? "broken" : ""} ${active ? "active" : ""} ${available ? "available" : ""}`}>
                    <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} />
                    <text x={(from.x + to.x) / 2} y={(from.y + to.y) / 2 - 8}>{edge.broken ? "//" : active ? "LINK" : ""}</text>
                    {active && <circle r="5" className="signal"><animateMotion dur="1.8s" repeatCount="indefinite" path={`M ${from.x} ${from.y} L ${to.x} ${to.y}`} /></circle>}
                  </g>
                );
              })}
              {displayPoints.map((item) => {
                const state = nodeState(item);
                return (
                  <g key={item.id} className={`network-node node-${state}`} role={item.kind === "fault" ? undefined : "button"} tabIndex={item.kind === "fault" ? -1 : 0} aria-label={`${item.label} / ${state}`} data-next={item.id === nextSolution ? "true" : undefined} onClick={() => selectNode(item.id)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); selectNode(item.id); } }}>
                    <circle cx={item.x} cy={item.y} r={item.kind === "source" || item.kind === "target" ? 24 : 20} />
                    <text x={item.x} y={item.y + 4}>{item.kind === "fault" ? "×" : item.kind === "source" ? "S" : item.kind === "target" ? "T" : "·"}</text>
                    <text className="node-label" x={item.x} y={item.y + 43}>{item.label}</text>
                  </g>
                );
              })}
            </svg>
            {redirecting && <div className="recovery-redirect" role="status"><span className="redirect-pulse" />{text.redirecting}</div>}
          </div>
          <div className="network-controls">
            <div><span>{text.route}</span><strong>{route.map((id) => point(id).label).join(" → ")}</strong></div>
            <div className="network-buttons"><button type="button" onClick={undo} disabled={route.length <= 1}>{pt ? "← Desfazer" : "← Undo"}</button><button type="button" onClick={hint} disabled={complete}>{text.hint}{hintUsed ? " ✓" : ""}</button><button type="button" onClick={reset}>{text.reset}</button></div>
          </div>
          <div className="network-legend"><span><i className="legend-source" /> SOURCE</span><span><i className="legend-available" /> {text.available}</span><span><i className="legend-fault" /> FAULT</span><span><i className="legend-target" /> TARGET</span></div>
        </section>
      </div>
      <footer className="recovery-footer"><span>LM_ / SYSTEM RECOVERY MODULE</span><span>{complete ? "CONNECTION / RESTORED" : text.footer}</span></footer>
    </main>
  );
}
