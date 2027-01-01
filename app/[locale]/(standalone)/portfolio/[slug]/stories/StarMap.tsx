'use client';

import { CheckSquare, FileText, Scale, Star, StickyNote, Users, type LucideIcon } from 'lucide-react';
import { useRef, useState, type PointerEvent } from 'react';

type Kind = 'note' | 'project' | 'task' | 'file' | 'meeting' | 'decision';
export type StarNode = { id: string; kind: Kind; type: string; title: string; href: string; x: number; y: number };
export type StarEdge = { from: string; to: string; why: string };

const icons: Record<Kind, LucideIcon> = { note: StickyNote, project: Star, task: CheckSquare, file: FileText, meeting: Users, decision: Scale };
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/** The page's table of contents, drawn the way the product draws work: typed things with a reason between them. */
export default function StarMap({ nodes, edges, label, rtl }: { nodes: StarNode[]; edges: StarEdge[]; label: string; rtl: boolean }) {
  const area = useRef<HTMLElement>(null);
  const drag = useRef<{ id: string; x: number; y: number; moved: boolean } | null>(null);
  const [places, setPlaces] = useState(() => Object.fromEntries(nodes.map(node => [node.id, { x: node.x, y: node.y }])));

  const move = (event: PointerEvent) => {
    const current = drag.current;
    const box = area.current?.getBoundingClientRect();
    if (!current || !box) return;
    const dx = ((event.clientX - current.x) / box.width) * 100 * (rtl ? -1 : 1);
    const dy = ((event.clientY - current.y) / box.height) * 100;
    if (!current.moved && Math.hypot(event.clientX - current.x, event.clientY - current.y) < 5) return;
    drag.current = { ...current, x: event.clientX, y: event.clientY, moved: true };
    setPlaces(now => ({ ...now, [current.id]: { x: clamp(now[current.id].x + dx, 12, 88), y: clamp(now[current.id].y + dy, 6, 94) } }));
  };

  return (
    <nav className="sl-map" aria-label={label} ref={area}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {edges.map(edge => (
          <line key={edge.from + edge.to} vectorEffect="non-scaling-stroke"
            x1={places[edge.from].x} y1={places[edge.from].y} x2={places[edge.to].x} y2={places[edge.to].y} />
        ))}
      </svg>
      {edges.map(edge => (
        <span className="sl-why" aria-hidden="true" key={edge.from + edge.to}
          style={{ insetInlineStart: `${(places[edge.from].x + places[edge.to].x) / 2}%`, top: `${(places[edge.from].y + places[edge.to].y) / 2}%` }}>
          {edge.why}
        </span>
      ))}
      <ul>
        {nodes.map(node => {
          const Icon = icons[node.kind];
          return (
            <li key={node.id} style={{ insetInlineStart: `${places[node.id].x}%`, top: `${places[node.id].y}%` }}>
              <a href={node.href} data-kind={node.kind} draggable={false}
                onPointerDown={event => {
                  // Touch keeps scrolling the page; dragging is for a mouse or a pen.
                  if (event.pointerType === 'touch') return;
                  drag.current = { id: node.id, x: event.clientX, y: event.clientY, moved: false };
                  event.currentTarget.setPointerCapture(event.pointerId);
                }}
                onPointerMove={move}
                onPointerUp={() => { window.setTimeout(() => { drag.current = null; }); }}
                onPointerCancel={() => { drag.current = null; }}
                onClick={event => { if (drag.current?.moved) event.preventDefault(); }}>
                <i><Icon size={19} aria-hidden="true" /></i>
                <span><strong>{node.title}</strong><small>{node.type}</small></span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
