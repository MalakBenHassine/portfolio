"use client";

import { useEffect, useState } from "react";
import { ArchitectureDiagram } from "@/components/architecture/ArchitectureDiagram";
import { cn } from "@/lib/cn";
import type { SystemDiagram } from "@/lib/types";

/**
 * One tab per system. A link to `#arch-<id>` from anywhere on the page selects that
 * system, so "See the architecture" lands on the right diagram.
 */
export function ArchitectureTabs({ diagrams }: { diagrams: SystemDiagram[] }) {
  const [activeId, setActiveId] = useState(diagrams[0].id);

  useEffect(() => {
    const selectFromHash = () => {
      const match = window.location.hash.match(/^#arch-(.+)$/);
      if (match && diagrams.some((diagram) => diagram.id === match[1])) setActiveId(match[1]);
    };

    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, [diagrams]);

  const active = diagrams.find((diagram) => diagram.id === activeId) ?? diagrams[0];

  return (
    <div>
      <div role="tablist" aria-label="Systems" className="flex flex-wrap gap-2">
        {diagrams.map((diagram) => {
          const isActive = diagram.id === active.id;
          return (
            <button
              key={diagram.id}
              id={`arch-${diagram.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`arch-panel-${diagram.id}`}
              onClick={() => setActiveId(diagram.id)}
              className={cn(
                "min-h-11 scroll-mt-24 rounded-full border px-4 py-2 text-sm transition-[color,background-color,border-color,transform] duration-200 hover:-translate-y-0.5",
                isActive
                  ? "border-(--tint) bg-(--tint)/12 text-(--tint-deep)"
                  : "border-line bg-card text-muted hover:border-(--tint)/40 hover:text-ink",
              )}
            >
              {diagram.title}
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        id={`arch-panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`arch-${active.id}`}
        className="mt-8"
      >
        <p className="text-[15px] leading-relaxed text-ink">{active.summary}</p>
        <p className="mt-1 font-mono text-[12px] text-muted">Drawn from {active.source}.</p>
        <div className="mt-8">
          <ArchitectureDiagram diagram={active} />
        </div>
      </div>
    </div>
  );
}
