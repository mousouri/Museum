"use client";

import { X, GitCompare, Trash2 } from "lucide-react";
import { getPiece } from "@/lib/collection";
import { useMuseum } from "@/lib/museum-store";

export function CompareTray() {
  const compareIds = useMuseum((s) => s.compareIds);
  const removeFromCompare = useMuseum((s) => s.removeFromCompare);
  const clearCompare = useMuseum((s) => s.clearCompare);
  const openCompare = useMuseum((s) => s.openCompare);
  const compareOpen = useMuseum((s) => s.compareOpen);

  if (compareIds.length === 0 || compareOpen) return null;

  const pieces = compareIds
    .map((id) => getPiece(id))
    .filter(Boolean);

  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2">
      <div className="flex items-center gap-3 rounded-sm border border-gold/40 bg-card/95 p-3 shadow-2xl backdrop-blur-md">
        {/* Selected thumbnails */}
        <div className="flex flex-1 items-center gap-2">
          {pieces.map((p, i) => (
            <div key={p!.id} className="group relative h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-border/60">
              <img
                src={p!.image}
                alt={p!.title}
                className="h-full w-full object-cover"
                draggable={false}
              />
              <button
                onClick={() => removeFromCompare(p!.id)}
                aria-label={`Remove ${p!.title}`}
                className="absolute inset-0 flex items-center justify-center bg-background/80 opacity-0 transition group-hover:opacity-100"
              >
                <X className="h-4 w-4 text-gold" />
              </button>
            </div>
          ))}
          {/* Empty slot */}
          {compareIds.length < 2 && (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-dashed border-border/60 text-muted-foreground/40">
              <span className="text-xs">+</span>
            </div>
          )}
          <div className="ml-1 hidden sm:block">
            <p className="text-[10px] uppercase tracking-museum text-gold/70">
              Compare Tray
            </p>
            <p className="text-[11px] text-muted-foreground">
              {compareIds.length === 1
                ? "Select one more"
                : "Ready to compare"}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {compareIds.length > 0 && (
            <button
              onClick={clearCompare}
              aria-label="Clear comparison tray"
              className="flex h-9 w-9 items-center justify-center rounded-sm border border-border/60 text-muted-foreground transition hover:border-gold hover:text-gold"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={openCompare}
            disabled={compareIds.length < 2}
            className="flex items-center gap-2 rounded-sm border border-gold/50 bg-gold/10 px-4 py-2 text-[11px] uppercase tracking-widest text-gold transition hover:bg-gold/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <GitCompare className="h-4 w-4" />
            Compare
          </button>
        </div>
      </div>
    </div>
  );
}
