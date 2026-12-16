import { systemDiagrams } from "@/data/architecture";

const NODE_W = 200;
const NODE_H = 62;

/**
 * A small, wordless preview of a system's architecture: the same boxes and connectors as
 * the full diagram, drawn at a glance. Decorative — the diagram itself carries the content.
 */
export function ArchitecturePreview({ diagramId }: { diagramId: string }) {
  const diagram = systemDiagrams.find((item) => item.id === diagramId);
  if (!diagram) return null;

  const nodesById = new Map(diagram.nodes.map((node) => [node.id, node]));

  return (
    <svg
      viewBox={`-10 -10 1020 ${diagram.height + 20}`}
      aria-hidden="true"
      className="h-28 w-full sm:h-32"
      preserveAspectRatio="xMidYMid meet"
    >
      {diagram.edges.map((edge) => {
        const from = nodesById.get(edge.from);
        const to = nodesById.get(edge.to);
        if (!from || !to) return null;
        return (
          <line
            key={`${edge.from}-${edge.to}`}
            x1={from.x + NODE_W / 2}
            y1={from.y + NODE_H / 2}
            x2={to.x + NODE_W / 2}
            y2={to.y + NODE_H / 2}
            stroke="var(--color-line-strong)"
            strokeWidth={2}
            strokeOpacity={edge.dashed ? 0.5 : 0.9}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}

      {diagram.nodes.map((node) => (
        <rect
          key={node.id}
          x={node.x}
          y={node.y}
          width={NODE_W}
          height={NODE_H}
          rx={12}
          fill="color-mix(in srgb, var(--tint) 14%, #ffffff)"
          stroke="var(--tint)"
          strokeOpacity={0.5}
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
