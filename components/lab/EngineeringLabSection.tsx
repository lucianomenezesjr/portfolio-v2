import type { CapabilityLocale } from "../../content/capabilities";
import "../../app/lab.css";

type Props = { locale: CapabilityLocale };

export default function EngineeringLabSection({ locale }: Props) {
  const pt = locale === "pt";
  return (
    <section className="section engineering-lab" id="lab" aria-labelledby="lab-title">
      <div className="eyebrow">06 / ENGINEERING LAB</div>
      <div className="lab-heading">
        <div>
          <h2 id="lab-title">{pt ? "Além do ambiente de produção." : "Beyond the production environment."}</h2>
          <p>{pt ? "Projetos para testar interfaces, agentes e a fronteira entre software e dispositivo." : "Projects that test interfaces, agents and the boundary between software and device."}</p>
        </div>
        <span className="lab-index mono">01 / FEATURED PROJECT</span>
      </div>

      <article className="lab-featured">
        <div className="lab-copy">
          <div className="lab-meta"><span>GEPETO</span><b>{pt ? "EM DESENVOLVIMENTO" : "IN DEVELOPMENT"}</b></div>
          <h3>Personal AI, on personal devices.</h3>
          <p>{pt ? "Workspace de agente pessoal com interface própria, conhecimento de projeto, ferramentas MCP, aprovações e observabilidade. A inferência local também pode apoiar fluxos privados e offline." : "A personal agent workspace with its own interface, project knowledge, MCP tools, approvals and observability. Local inference can also support private and offline workflows."}</p>
          <p className="lab-note">{pt ? "O Raspberry Pi / LCD permanece como direção futura de hardware." : "The Raspberry Pi / LCD remains a future hardware direction."}</p>
        </div>
        <div className="lab-architecture" aria-label={pt ? "Diagrama de arquitetura do Gepeto" : "Gepeto architecture diagram"}>
          <div className="architecture-label mono">ARCHITECTURE / SYSTEM MAP</div>
          <svg viewBox="0 0 640 340" role="img" aria-labelledby="architecture-title architecture-desc">
            <title id="architecture-title">Gepeto architecture</title>
            <desc id="architecture-desc">Hardware direction connected to the verified local software workspace and optional AI providers.</desc>
            <path className="arch-line" d="M155 170H250M390 170H485" />
            <path className="arch-line arch-line-dashed" d="M100 95V245M540 95V245" />
            <g className="arch-node arch-node-planned"><rect x="22" y="126" width="132" height="88" /><text x="38" y="151">NEXT STEP</text><text className="node-title" x="38" y="176">Pi / LCD</text><text x="38" y="197">hardware direction</text></g>
            <g className="arch-node"><rect x="250" y="105" width="140" height="130" /><text x="266" y="130">CORE</text><text className="node-title" x="266" y="158">Gepeto</text><text x="266" y="181">agent workspace</text><text x="266" y="204">MCP · approvals</text><text x="266" y="220">observability</text></g>
            <g className="arch-node"><rect x="485" y="126" width="132" height="88" /><text x="501" y="151">CONNECTIONS</text><text className="node-title" x="501" y="176">Codex</text><text x="501" y="197">local models</text></g>
            <g className="arch-port"><circle cx="155" cy="170" r="4" /><circle cx="250" cy="170" r="4" /><circle cx="390" cy="170" r="4" /><circle cx="485" cy="170" r="4" /></g>
          </svg>
          <div className="architecture-legend"><span><i className="legend-solid" />{pt ? "software em desenvolvimento" : "software in development"}</span><span><i className="legend-dashed" />{pt ? "hardware planejado" : "planned hardware"}</span></div>
        </div>
      </article>

      <div className="lab-stack">
        <div><span className="eyebrow">{pt ? "TECNOLOGIAS" : "TECHNOLOGIES"}</span><p>React · TypeScript · Vite · Python · Codex runtime · MCP · Ollama</p></div>
        <div><span className="eyebrow">{pt ? "PRÓXIMOS PASSOS" : "NEXT STEPS"}</span><p>{pt ? "Consolidar o workspace de agentes e evoluir a interface para um terminal físico, mantendo o hardware como etapa planejada." : "Consolidate the agent workspace and evolve the interface toward a physical terminal, keeping hardware as a planned step."}</p></div>
      </div>
    </section>
  );
}
