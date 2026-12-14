"use client";
import { useEffect, useMemo, useState } from "react";
import {
  Background,
  Handle,
  Panel,
  Position,
  ReactFlow,
  useReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import type {
  ArchitectureLevel,
  ArchitectureNode,
  Project,
} from "../../lib/projects/types";
import { copy, type Locale } from "../../lib/projects/types";
import { caseSectionNumber } from "../../lib/projects/section-config";

type Props = { project: Project; locale: Locale; focusIds?: string[] };
type SystemNodeData = {
  model: ArchitectureNode;
  active: boolean;
  locale: Locale;
};
function SystemNode({ data }: NodeProps<Node<SystemNodeData>>) {
  const item = data.model;
  return (
    <div className={`arch-node ${data.active ? "is-active" : ""}`}>
      <Handle
        type="target"
        position={Position.Left}
        aria-label={data.locale === "pt" ? "Conexão de entrada" : "Incoming connection"}
      />
      <div className="arch-node-kind">{copy(item.type, data.locale)}</div>
      <strong>{copy(item.label, data.locale)}</strong>
      {item.technology && <span>{item.technology}</span>}
      <Handle
        type="source"
        position={Position.Right}
        aria-label={data.locale === "pt" ? "Conexão de saída" : "Outgoing connection"}
      />
    </div>
  );
}

function ViewportControls({ locale }: { locale: Locale }) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  return (
    <Panel
      position="bottom-left"
      className="flow-controls"
      aria-label={
        locale === "pt" ? "Controles do diagrama" : "Diagram controls"
      }
    >
      <button
        type="button"
        onClick={() => zoomIn({ duration: 180 })}
        aria-label={locale === "pt" ? "Aumentar zoom" : "Zoom in"}
      >
        +
      </button>
      <button
        type="button"
        onClick={() => zoomOut({ duration: 180 })}
        aria-label={locale === "pt" ? "Reduzir zoom" : "Zoom out"}
      >
        −
      </button>
      <button
        type="button"
        onClick={() =>
          fitView({ padding: 0.9, minZoom: 0.25, maxZoom: 0.9, duration: 220 })
        }
        aria-label={locale === "pt" ? "Ajustar diagrama" : "Fit diagram"}
      >
        ↺
      </button>
    </Panel>
  );
}

function FitOnResize() {
  const { fitView } = useReactFlow();
  useEffect(() => {
    const fit = () => fitView({ padding: 0.72, minZoom: 0.3, maxZoom: 1.05, duration: 160 });
    window.addEventListener("resize", fit, { passive: true });
    return () => window.removeEventListener("resize", fit);
  }, [fitView]);
  return null;
}

export default function ArchitectureExplorer({
  project,
  locale,
  focusIds = [],
}: Props) {
  const levels: ArchitectureLevel[] = ["context", "containers", "components"];
  const [level, setLevel] = useState<ArchitectureLevel>("containers");
  const [selected, setSelected] = useState<string | null>(null);
  const view = project.architecture[level];
  const nodes = useMemo<Node[]>(
    () =>
      view.nodes.map((item) => ({
        id: item.id,
        type: "system",
        position: item.position,
        data: {
          model: item,
          active: selected === item.id || focusIds.includes(item.id),
        },
      })),
    [view, selected, focusIds],
  );
  const edges = useMemo<Edge[]>(
    () =>
      view.edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label ? copy(edge.label, locale) : undefined,
        type: "smoothstep",
        className: edge.id === "case-c3" ? "worker-cycle-edge" : undefined,
        animated:
          edge.id === "case-c3" ||
          (focusIds.includes(edge.source) && focusIds.includes(edge.target)),
        ariaLabel: edge.label ? copy(edge.label, locale) : undefined,
        style: {
          stroke: focusIds.length
            ? focusIds.includes(edge.source) || focusIds.includes(edge.target)
              ? "var(--blue)"
              : "var(--line)"
            : "var(--blue)",
        },
      })),
    [view, locale, focusIds],
  );
  const item = view.nodes.find((node) => node.id === selected) ?? view.nodes[0];
  return (
    <section
      className="explorer"
      id="architecture"
      aria-labelledby={`${project.slug}-architecture-title`}
    >
      <div className="explorer-head">
        <div>
          <div className="eyebrow">
            {caseSectionNumber(project, project.slug === "unisenai" ? "solution" : "architecture")} /{" "}
            {locale === "pt" ? "ARQUITETURA DO SISTEMA" : "SYSTEM ARCHITECTURE"}
          </div>
          <h2 id={`${project.slug}-architecture-title`}>
            {locale === "pt" ? "Arquitetura do sistema" : "System architecture"}
          </h2>
          <p>
            {locale === "pt"
              ? "Alterne entre contexto, contêineres e componentes. Selecione um nó para ver sua responsabilidade."
              : "Switch between context, containers and components. Select a node to see its responsibility."}
          </p>
        </div>
        <div
          className="level-tabs"
          role="tablist"
          aria-label={
            locale === "pt" ? "Nível de arquitetura" : "Architecture level"
          }
        >
          {levels.map((value) => (
            <button
              key={value}
              role="tab"
              aria-selected={level === value}
              className={level === value ? "active" : ""}
              onClick={() => {
                setLevel(value);
                setSelected(null);
              }}
            >
              {locale === "pt"
                ? {
                    context: "Contexto",
                    containers: "Contêineres",
                    components: "Componentes",
                  }[value]
                : value}
            </button>
          ))}
        </div>
      </div>
      <div className="explorer-grid">
        <div
          className="flow-canvas"
          aria-label={
            locale === "pt"
              ? `Diagrama interativo de ${level}. Use Tab e Enter para selecionar um nó.`
              : `Interactive ${level} diagram. Use Tab and Enter to select a node.`
          }
        >
          <ReactFlow
            key={level}
            nodes={nodes}
            edges={edges}
            nodeTypes={{
              system: (props) => (
                <SystemNode {...props} data={{ ...props.data, locale }} />
              ),
            }}
            fitView
            fitViewOptions={{ padding: 0.9, minZoom: 0.25, maxZoom: 0.9 }}
            onInit={(instance) => {
              instance.fitView({ padding: 0.9, minZoom: 0.25, maxZoom: 0.9 });
              window.setTimeout(
                () =>
                  instance.fitView({
                    padding: 0.9,
                    minZoom: 0.25,
                    maxZoom: 0.9,
                  }),
                80,
              );
            }}
            onNodeClick={(_, node) => setSelected(node.id)}
            nodesDraggable={false}
            nodesConnectable={false}
            elementsSelectable
            selectionOnDrag={false}
            deleteKeyCode={null}
            proOptions={{ hideAttribution: true }}
          >
            <Background color="var(--line)" gap={24} size={1} />
            <FitOnResize />
            <ViewportControls locale={locale} />
          </ReactFlow>
        </div>
        <aside className="inspector" aria-live="polite">
          <div className="eyebrow">
            {locale === "pt" ? "DETALHE DO COMPONENTE" : "COMPONENT DETAIL"}
          </div>
          {item ? (
            <>
              <h3>{copy(item.label, locale)}</h3>
              <p className="inspector-type">
                {copy(item.type, locale)}
                {item.technology ? ` · ${item.technology}` : ""}
              </p>
              <p>{copy(item.responsibility, locale)}</p>
              {item.details && (
                <p className="inspector-detail">{copy(item.details, locale)}</p>
              )}
              {(item.inputs || item.outputs || item.dependencies) && (
                <div className="inspector-facts">
                  {item.inputs && (
                    <div>
                      <strong>{locale === "pt" ? "Entradas" : "Inputs"}</strong>
                      <span>
                        {item.inputs
                          .map((value) => copy(value, locale))
                          .join(" · ")}
                      </span>
                    </div>
                  )}
                  {item.outputs && (
                    <div>
                      <strong>{locale === "pt" ? "Saídas" : "Outputs"}</strong>
                      <span>
                        {item.outputs
                          .map((value) => copy(value, locale))
                          .join(" · ")}
                      </span>
                    </div>
                  )}
                  {item.dependencies && (
                    <div>
                      <strong>
                        {locale === "pt" ? "Dependências" : "Dependencies"}
                      </strong>
                      <span>
                        {item.dependencies
                          .map((value) => copy(value, locale))
                          .join(" · ")}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            <p>{locale === "pt" ? "Selecione um nó." : "Select a node."}</p>
          )}
        </aside>
      </div>
      <details className="architecture-text">
        <summary>
          {locale === "pt"
            ? "Ver alternativa textual completa"
            : "View complete text alternative"}
        </summary>
        {view.nodes.map((node) => (
          <div className="architecture-text-node" key={node.id}>
            <strong>{copy(node.label, locale)}</strong>
            <span>{copy(node.responsibility, locale)}</span>
          </div>
        ))}
        <div className="architecture-text-edges">
          <h3>{locale === "pt" ? "Conexões" : "Connections"}</h3>
          {view.edges.map((edge) => (
            <p key={edge.id}>
              {copy(
                view.nodes.find((node) => node.id === edge.source)?.label ?? {
                  pt: edge.source,
                  en: edge.source,
                },
                locale,
              )}{" "}
              →{" "}
              {copy(
                view.nodes.find((node) => node.id === edge.target)?.label ?? {
                  pt: edge.target,
                  en: edge.target,
                },
                locale,
              )}
              {edge.label ? ` · ${copy(edge.label, locale)}` : ""}
            </p>
          ))}
        </div>
      </details>
    </section>
  );
}
