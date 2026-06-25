"use client";

import { useState, useCallback } from "react";
import { X, Link2, Unlink, ZoomIn, Columns2, ArrowLeftRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { MagnifiableImage } from "./magnifiable-image";
import { getPiece, type CollectionPiece } from "@/lib/collection";
import { useMuseum } from "@/lib/museum-store";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";

type Pos = { x: number; y: number };

export function ComparisonTool() {
  const compareOpen = useMuseum((s) => s.compareOpen);
  const closeCompare = useMuseum((s) => s.closeCompare);
  const compareIds = useMuseum((s) => s.compareIds);
  const removeFromCompare = useMuseum((s) => s.removeFromCompare);

  const pieces = compareIds.map((id) => getPiece(id)).filter(Boolean) as CollectionPiece[];
  const open = compareOpen && pieces.length === 2;

  const [synced, setSynced] = useState(true);
  const [zoom, setZoom] = useState(3);
  const [sharedPos, setSharedPos] = useState<Pos | null>(null);

  const onCursorMove = useCallback(
    (pos: Pos | null) => {
      if (synced) setSharedPos(pos);
    },
    [synced]
  );

  // Close sync pos when turning off sync
  const toggleSync = () => {
    setSynced((s) => {
      if (s) setSharedPos(null);
      return !s;
    });
  };

  const a = pieces[0];
  const b = pieces[1];

  const rows: { label: string; a: string; b: string }[] = a && b
    ? [
        { label: "Movement", a: a.movement, b: b.movement },
        { label: "Artist", a: a.artist, b: b.artist },
        { label: "Date", a: a.year, b: b.year },
        { label: "Medium", a: a.medium, b: b.medium },
        { label: "Dimensions", a: a.dimensions, b: b.dimensions },
      ]
    : [];

  return (
    <Dialog open={open} onOpenChange={(o) => !o && closeCompare()}>
      <DialogContent className="max-h-[95vh] overflow-y-auto scroll-museum border-border/60 bg-card p-0 sm:max-w-7xl">
        <VisuallyHidden.Root>
          <DialogTitle>Compare two artworks</DialogTitle>
        </VisuallyHidden.Root>

        {a && b && (
          <div className="flex flex-col">
            {/* Header bar */}
            <div className="sticky top-0 z-30 flex flex-col gap-3 border-b border-border/50 bg-card/95 px-5 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div className="flex items-center gap-2">
                <Columns2 className="h-5 w-5 text-gold" />
                <span className="font-serif text-lg text-foreground">
                  Side by Side
                </span>
                <span className="ml-2 text-[10px] uppercase tracking-museum text-muted-foreground/60">
                  Comparison
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Sync toggle */}
                <button
                  onClick={toggleSync}
                  aria-pressed={synced}
                  className={`flex items-center gap-2 rounded-sm border px-3 py-2 text-[10px] uppercase tracking-widest transition ${
                    synced
                      ? "border-gold bg-gold/15 text-gold"
                      : "border-border/60 text-muted-foreground hover:text-gold"
                  }`}
                >
                  {synced ? <Link2 className="h-3.5 w-3.5" /> : <Unlink className="h-3.5 w-3.5" />}
                  {synced ? "Magnifier synced" : "Independent"}
                </button>

                {/* Zoom selector */}
                <div className="flex items-center gap-1 rounded-sm border border-border/60 p-1">
                  <ZoomIn className="ml-1 h-3.5 w-3.5 text-muted-foreground" />
                  {[2, 3, 5].map((z) => (
                    <button
                      key={z}
                      onClick={() => setZoom(z)}
                      aria-pressed={zoom === z}
                      className="rounded-sm px-2.5 py-1 font-mono text-[11px] transition"
                      style={{
                        background:
                          zoom === z ? "oklch(0.82 0.115 84 / 0.15)" : "transparent",
                        color: zoom === z ? "var(--gold)" : "var(--muted-foreground)",
                      }}
                    >
                      {z}×
                    </button>
                  ))}
                </div>

                <button
                  onClick={closeCompare}
                  aria-label="Close comparison"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition hover:border-gold hover:text-gold"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Two panels */}
            <div className="grid flex-1 gap-px bg-border/40 lg:grid-cols-2">
              <ComparePanel
                piece={a}
                zoom={zoom}
                synced={synced}
                sharedPos={synced ? sharedPos : undefined}
                onCursorMove={onCursorMove}
                onRemove={() => removeFromCompare(a.id)}
              />
              <ComparePanel
                piece={b}
                zoom={zoom}
                synced={synced}
                sharedPos={synced ? sharedPos : undefined}
                onCursorMove={onCursorMove}
                onRemove={() => removeFromCompare(b.id)}
              />
            </div>

            {/* Comparison table */}
            <div className="border-t border-border/50 p-5 sm:p-8">
              <div className="mb-4 flex items-center gap-2 text-[10px] uppercase tracking-museum text-gold/70">
                <ArrowLeftRight className="h-3.5 w-3.5" />
                At a Glance
              </div>
              <div className="overflow-hidden rounded-sm border border-border/40">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/40 bg-background/40">
                      <th className="w-24 p-3 text-left text-[10px] uppercase tracking-wider text-muted-foreground/60" />
                      <th className="p-3 text-left font-serif text-foreground">
                        <span className="block text-[10px] uppercase tracking-wider text-muted-foreground/60">
                          Left
                        </span>
                        {a.title}
                      </th>
                      <th className="p-3 text-left font-serif text-foreground">
                        <span className="block text-[10px] uppercase tracking-wider text-muted-foreground/60">
                          Right
                        </span>
                        {b.title}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, i) => {
                      const same = row.a === row.b;
                      return (
                        <tr
                          key={row.label}
                          className={i < rows.length - 1 ? "border-b border-border/30" : ""}
                        >
                          <td className="p-3 text-[10px] uppercase tracking-wider text-muted-foreground/60">
                            {row.label}
                          </td>
                          <td className="p-3 text-foreground/85">
                            <span
                              className={same ? "" : ""}
                              style={{ color: same ? "var(--muted-foreground)" : undefined }}
                            >
                              {row.a}
                            </span>
                          </td>
                          <td className="p-3 text-foreground/85">
                            <span
                              style={{ color: same ? "var(--muted-foreground)" : undefined }}
                            >
                              {row.b}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[12px] italic leading-relaxed text-muted-foreground/70">
                {yearGap(a, b)} {Math.abs(a.yearNum - b.yearNum) === 1 ? "year" : "years"} apart —{" "}
                {a.yearNum < b.yearNum
                  ? `${a.title} was painted before ${b.title}.`
                  : a.yearNum > b.yearNum
                  ? `${b.title} was painted before ${a.title}.`
                  : "both were painted in the same year."}
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function yearGap(a: CollectionPiece, b: CollectionPiece) {
  const d = Math.abs(a.yearNum - b.yearNum);
  if (d === 0) return "0 years";
  return `${d}`;
}

function ComparePanel({
  piece,
  zoom,
  synced,
  sharedPos,
  onCursorMove,
  onRemove,
}: {
  piece: CollectionPiece;
  zoom: number;
  synced: boolean;
  sharedPos?: Pos | null;
  onCursorMove: (pos: Pos | null) => void;
  onRemove: () => void;
}) {
  return (
    <div className="flex flex-col bg-card">
      <div className="relative">
        <MagnifiableImage
          src={piece.image}
          alt={piece.title}
          zoom={zoom}
          className="aspect-[4/3] w-full bg-black"
          externalPos={sharedPos}
          onCursorMove={onCursorMove}
        />
        {/* Remove button */}
        <button
          onClick={onRemove}
          aria-label={`Remove ${piece.title}`}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-background/80 text-muted-foreground backdrop-blur transition hover:border-gold hover:text-gold"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="p-4 sm:p-5">
        <span
          className="text-[10px] uppercase tracking-museum"
          style={{ color: piece.accent }}
        >
          {piece.movement}
        </span>
        <h3 className="mt-1 font-serif text-lg font-semibold leading-tight text-foreground">
          {piece.title}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          {piece.artist} · {piece.year}
        </p>
        <p className="mt-2 line-clamp-3 text-[12px] leading-snug text-foreground/55">
          {piece.blurb}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-muted-foreground/60">
          <span>{piece.medium}</span>
          <span className="text-gold/40">·</span>
          <span>{piece.dimensions}</span>
        </div>
      </div>
    </div>
  );
}
