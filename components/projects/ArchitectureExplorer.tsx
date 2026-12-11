'use client';

import {useMemo, useState} from 'react';
import {Background, Controls, Handle, Position, ReactFlow, type Edge, type Node, type NodeProps} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import type {ArchitectureLevel, ArchitectureNode, Project} from '../../lib/projects/types';
import {copy, type Locale} from '../../lib/projects/types';

type Props = {project: Project; locale: Locale; focusIds?: string[]};

type SystemNodeData = {model: ArchitectureNode; active: boolean; locale: Locale};
function SystemNode({data}: NodeProps<Node<SystemNodeData>>) {
  const item = data.model;
  return <div className={`arch-node ${data.active ? 'is-active' : ''}`}>
    <Handle type="target" position={Position.Left}/>
    <div className="arch-node-kind">{copy(item.type, data.locale)}</div>
    <strong>{copy(item.label, data.locale)}</strong>
    {item.technology && <span>{item.technology}</span>}
    <Handle type="source" position={Position.Right}/>
  </div>;
}

export default function ArchitectureExplorer({project, locale, focusIds = []}: Props) {
  const levels: ArchitectureLevel[] = ['context', 'containers', 'components'];
  const [level, setLevel] = useState<ArchitectureLevel>('containers');
  const [selected, setSelected] = useState<string | null>(null);
  const view = project.architecture[level];
  const nodes = useMemo<Node[]>(() => view.nodes.map((item) => ({id: item.id, type: 'system', position: item.position, data: {model: item, active: selected === item.id || focusIds.includes(item.id)}})), [view, selected, focusIds]);
  const edges = useMemo<Edge[]>(() => view.edges.map((edge) => ({id: edge.id, source: edge.source, target: edge.target, label: edge.label ? copy(edge.label, locale) : undefined, type: 'smoothstep', animated: focusIds.includes(edge.source) && focusIds.includes(edge.target), style: {stroke: focusIds.length ? (focusIds.includes(edge.source) || focusIds.includes(edge.target) ? 'var(--blue)' : 'var(--line)') : 'var(--blue)'}})), [view, locale, focusIds]);
  const item = project.architecture[level].nodes.find((node) => node.id === selected) ?? view.nodes[0];
  return <section className="explorer" aria-labelledby={`${project.slug}-architecture-title`}>
    <div className="explorer-head"><div><div className="eyebrow">04 / SYSTEM ARCHITECTURE</div><h2 id={`${project.slug}-architecture-title`}>{locale === 'pt' ? 'Explore o sistema.' : 'Explore the system.'}</h2><p>{locale === 'pt' ? 'Selecione um nível C4 e um componente para ver sua responsabilidade e fonte.' : 'Select a C4 level and a component to see its responsibility and source.'}</p></div><div className="level-tabs" role="tablist" aria-label={locale === 'pt' ? 'Nível de arquitetura' : 'Architecture level'}>{levels.map((value) => <button key={value} role="tab" aria-selected={level === value} className={level === value ? 'active' : ''} onClick={() => {setLevel(value); setSelected(null)}}>{value}</button>)}</div></div>
    <div className="explorer-grid"><div className="flow-canvas" aria-label={locale === 'pt' ? `Diagrama ${level}` : `${level} diagram`}><ReactFlow nodes={nodes} edges={edges} nodeTypes={{system: (props) => <SystemNode {...props} data={{...props.data, locale}}/>}} fitView fitViewOptions={{padding: .2}} onNodeClick={(_, node) => setSelected(node.id)} nodesDraggable={false} nodesConnectable={false} proOptions={{hideAttribution: true}}><Background color="var(--line)" gap={24} size={1}/><Controls showInteractive={false}/></ReactFlow></div><aside className="inspector" aria-live="polite"><div className="eyebrow">COMPONENT INSPECTOR</div>{item ? <><h3>{copy(item.label, locale)}</h3><p className="inspector-type">{copy(item.type, locale)}{item.technology ? ` · ${item.technology}` : ''}</p><p>{copy(item.responsibility, locale)}</p><div className="inspector-list"><span>{locale === 'pt' ? 'Referências' : 'References'}</span>{item.references.map((ref) => <code key={ref}>{ref}</code>)}</div></> : <p>{locale === 'pt' ? 'Selecione um nó.' : 'Select a node.'}</p>}</aside></div>
    <p className="accessible-note">{locale === 'pt' ? 'Alternativa textual: os nós e suas responsabilidades estão listados no painel do componente selecionado e nas etapas dos casos de uso.' : 'Text alternative: nodes and responsibilities are listed in the selected component panel and in use-case steps.'}</p>
  </section>;
}
