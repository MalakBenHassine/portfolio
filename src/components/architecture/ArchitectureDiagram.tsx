"use client";

import { useState } from "react";
import type { DiagramEdge, DiagramNode, SystemDiagram } from "@/lib/types";

const NODE_W = 200;
const NODE_H = 62;

interface Anchor {
  x: number;
  y: number;
}

/** Where a connector leaves one box and where it meets the next, plus the curve between them. */
function edgePath(from: DiagramNode, to: DiagramNode): string {
  const horizontal = Math.abs(to.x - from.x) > NODE_W / 2;

  let start: Anchor;
  let end: Anchor;
  let control: [Anchor, Anchor];

  if (horizontal) {
    const goingRight = to.x > from.x;
    start = { x: goingRight ? from.x + NODE_W : from.x, y: from.y + NODE_H / 2 };
    end = { x: goingRight ? to.x : to.x + NODE_W, y: to.y + NODE_H / 2 };
    const bend = (end.x - start.x) / 2;
    control = [
      { x: start.x + bend, y: start.y },
      { x: end.x - bend, y: end.y },
    ];
  } else {
    const goingDown = to.y > from.y;
    start = { x: from.x + NODE_W / 2, y: goingDown ? from.y + NODE_H : from.y };
    end = { x: to.x + NODE_W / 2, y: goingDown ? to.y : to.y + NODE_H };
    const bend = (end.y - start.y) / 2;
    control = [
      { x: start.x, y: start.y + bend },
      { x: end.x, y: end.y - bend },
    ];
  }

  return `M ${start.x} ${start.y} C ${control[0].x} ${control[0].y}, ${control[1].x} ${control[1].y}, ${end.x} ${end.y}`;
}

function isOnPath(edge: DiagramEdge, activeId: string | null): boolean {
  return activeId !== null && (edge.from === activeId || edge.to === activeId);
}

/**
 * One system, drawn as boxes and connectors.
 *
 * Every box is a button: hovering, clicking or tabbing to it explains what the component
 * does and what it is built with, in the panel under the diagram. Below the `md`
 * breakpoint the drawing is replaced by the same components as a plain vertical list,
 * which is also what a screen reader is given.
 */
export function ArchitectureDiagram({ diagram }: { diagram: SystemDiagram }) {
  const [activeId, setActiveId] = useState<string | null>(diagram.nodes[0]?.id ?? null);
  const nodesById = new Map(diagram.nodes.map((node) => [node.id, node]));
  const active = activeId ? nodesById.get(activeId) : undefined;
  const arrowId = `arrow-${diagram.id}`;
  const arrowActiveId = `arrow-active-${diagram.id}`;

  return (
    <div>
      {/* The drawing. Decorative for assistive technology: the list below carries the same content. */}
      <div className="hidden md:block">
        <svg
          viewBox={`0 0 1000 ${diagram.height}`}
          aria-hidden="true"
          className="w-full"
          style={{ maxHeight: `${diagram.height * 0.9}px` }}
        >
          <defs>
            <marker id={arrowId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-line-strong)" />
            </marker>
            <marker
              id={arrowActiveId}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--tint)" />
            </marker>
          </defs>

          {diagram.edges.map((edge) => {
            const from = nodesById.get(edge.from);
            const to = nodesById.get(edge.to);
            if (!from || !to) return null;
            const highlighted = isOnPath(edge, activeId);
            return (
              <path
                key={`${edge.from}-${edge.to}`}
                className="connector"
                pathLength={1}
                d={edgePath(from, to)}
                fill="none"
                stroke={highlighted ? "var(--tint)" : "var(--color-line-strong)"}
                strokeWidth={highlighted ? 2 : 1.5}
                strokeOpacity={edge.dashed ? 0.65 : 1}
                markerEnd={`url(#${highlighted ? arrowActiveId : arrowId})`}
                style={edge.dashed ? { strokeDasharray: "0.012 0.012" } : undefined}
              />
            );
          })}

          {diagram.nodes.map((node) => (
            <g
              key={node.id}
              className="diagram-node"
              data-active={node.id === activeId}
              onMouseEnter={() => setActiveId(node.id)}
              onClick={() => setActiveId(node.id)}
            >
              <rect
                x={node.x}
                y={node.y}
                width={NODE_W}
                height={NODE_H}
                rx={10}
                fill="var(--color-card)"
                stroke="var(--color-line)"
                strokeWidth={1}
              />
              <text x={node.x + 16} y={node.y + 26} fontSize={15} fill="var(--color-ink)" fontWeight={600}>
                {node.label}
              </text>
              <text x={node.x + 16} y={node.y + 46} fontSize={12} fill="var(--color-muted)">
                {node.tech}
              </text>
            </g>
          ))}
        </svg>

        {/* What the selected component does. Also the keyboard path through the diagram. */}
        <div className="mt-6 rounded-xl border border-line bg-card p-5">
          <ul className="flex flex-wrap gap-2">
            {diagram.nodes.map((node) => (
              <li key={node.id}>
                <button
                  type="button"
                  aria-pressed={node.id === activeId}
                  onClick={() => setActiveId(node.id)}
                  onFocus={() => setActiveId(node.id)}
                  onMouseEnter={() => setActiveId(node.id)}
                  className={`chip ${node.id === activeId ? "border-(--tint) bg-(--tint)/12 text-(--tint-deep)" : ""}`}
                >
                  {node.label}
                </button>
              </li>
            ))}
          </ul>

          <div aria-live="polite" className="mt-4 min-h-20">
            {active ? (
              <>
                <p className="text-[15px] font-medium text-ink">
                  {active.label}
                  <span className="font-normal text-muted"> · {active.tech}</span>
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed">{active.detail}</p>
              </>
            ) : null}
          </div>
        </div>
      </div>

      {/* Small screens: the same components, stacked and already explained. */}
      <ol className="space-y-3 md:hidden">
        {diagram.nodes.map((node) => (
          <li key={node.id} className="rounded-xl border border-line bg-card p-4">
            <p className="text-[15px] font-medium text-ink">{node.label}</p>
            <p className="mt-0.5 font-mono text-[12px] text-(--tint-deep)">{node.tech}</p>
            <p className="mt-2 text-sm leading-relaxed">{node.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
