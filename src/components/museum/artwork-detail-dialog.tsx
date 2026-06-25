"use client";

import { useState } from "react";
import { X, Plus, Check, Microscope, ScrollText, Compass, Headphones } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { MagnifiableImage } from "./magnifiable-image";
import { getPiece, getRelated, type CollectionPiece } from "@/lib/collection";
import { tracks, formatTime } from "@/lib/museum-data";
import { useMuseum } from "@/lib/museum-store";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";

export function ArtworkDetailDialog() {
  const detailId = useMuseum((s) => s.detailId);
  const closeDetail = useMuseum((s) => s.closeDetail);
  const openDetail = useMuseum((s) => s.openDetail);
  const toggleCompare = useMuseum((s) => s.toggleCompare);
  const compareIds = useMuseum((s) => s.compareIds);

  const piece = detailId ? getPiece(detailId) : undefined;
  const [magnify, setMagnify] = useState(false);
  const [lastDetailId, setLastDetailId] = useState(detailId);

  // Reset magnifier when the dialog target changes (render-time adjustment)
  if (lastDetailId !== detailId) {
    setLastDetailId(detailId);
    setMagnify(false);
  }

  const open = Boolean(piece);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && closeDetail()}>
      <DialogContent
        className="max-h-[92vh] overflow-y-auto scroll-museum border-border/60 bg-card p-0 sm:max-w-5xl"
        ariaDescribedBy="detail-desc"
      >
        <VisuallyHidden.Root>
          <DialogTitle>
            {piece ? piece.title : "Artwork detail"}
          </DialogTitle>
        </VisuallyHidden.Root>

        {piece && (
          <DetailBody
            piece={piece}
            magnify={magnify}
            setMagnify={setMagnify}
            inCompare={compareIds.includes(piece.id)}
            onToggleCompare={() => toggleCompare(piece.id)}
            compareFull={compareIds.length >= 2 && !compareIds.includes(piece.id)}
            onOpenRelated={(id) => openDetail(id)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

function DetailBody({
  piece,
  magnify,
  setMagnify,
  inCompare,
  onToggleCompare,
  compareFull,
  onOpenRelated,
}: {
  piece: CollectionPiece;
  magnify: boolean;
  setMagnify: (v: boolean) => void;
  inCompare: boolean;
  onToggleCompare: () => void;
  compareFull: boolean;
  onOpenRelated: (id: string) => void;
}) {
  const related = getRelated(piece);
  const track = piece.audioTrackId
    ? tracks.find((t) => t.id === piece.audioTrackId)
    : undefined;

  return (
    <div className="flex flex-col">
      {/* Close button (custom, since the default is inside content) */}
      <button
        onClick={() => useMuseum.getState().closeDetail()}
        aria-label="Close"
        className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/80 text-muted-foreground backdrop-blur transition hover:border-gold hover:text-gold"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Image section */}
      <div className="relative">
        <MagnifiableImage
          src={piece.image}
          alt={piece.title}
          zoom={4}
          className={`aspect-[3/2] w-full bg-black ${magnify ? "cursor-none" : ""}`}
        />
        {/* Magnifier toggle */}
        <button
          onClick={() => setMagnify(!magnify)}
          className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-gold/40 bg-background/80 px-3 py-1.5 text-[10px] uppercase tracking-widest text-gold backdrop-blur transition hover:bg-gold/10"
        >
          <Microscope className="h-3.5 w-3.5" />
          {magnify ? "Magnifier on" : "Enable magnifier"}
        </button>
      </div>

      {/* Content */}
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
        {/* Left: description */}
        <div>
          <span
            className="text-[10px] uppercase tracking-museum"
            style={{ color: piece.accent }}
          >
            {piece.movement}
          </span>
          <h2 className="mt-2 font-serif text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
            {piece.title}
          </h2>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="text-foreground/90">{piece.artist}</span>
            <span className="text-gold/50">·</span>
            <span>{piece.year}</span>
          </div>

          <p className="mt-5 text-[15px] leading-relaxed text-foreground/75">
            {piece.description}
          </p>

          {/* Conservator's notes */}
          <div className="mt-6 rounded-sm border border-border/50 bg-background/50 p-4">
            <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-museum text-gold/70">
              <Microscope className="h-3.5 w-3.5" />
              Conservator's Notes
            </div>
            <p className="text-[13px] leading-relaxed text-foreground/65">
              {piece.conservatorNotes}
            </p>
          </div>

          {/* Inline audio */}
          {track && (
            <div className="mt-6 flex items-center gap-4 rounded-sm border border-border/50 bg-background/50 p-4">
              <Headphones className="h-5 w-5 shrink-0 text-gold/70" />
              <div className="min-w-0 flex-1">
                <div className="text-[10px] uppercase tracking-museum text-gold/60">
                  Audio Guide · Track {track.index}
                </div>
                <div className="truncate font-serif text-sm text-foreground">
                  {track.title}
                </div>
              </div>
              <a
                href="#audio"
                onClick={() => useMuseum.getState().closeDetail()}
                className="shrink-0 rounded-sm border border-gold/50 px-3 py-1.5 text-[10px] uppercase tracking-widest text-gold transition hover:bg-gold/10"
              >
                Listen
              </a>
            </div>
          )}
        </div>

        {/* Right: metadata + provenance */}
        <div className="flex flex-col gap-6">
          {/* Metadata table */}
          <div>
            <div className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-museum text-gold/70">
              <ScrollText className="h-3.5 w-3.5" />
              Object Record
            </div>
            <dl className="divide-y divide-border/30 border-y border-border/30">
              {[
                ["Artist", piece.artist],
                ["Date", piece.year],
                ["Movement", piece.movement],
                ["Medium", piece.medium],
                ["Dimensions", piece.dimensions],
                ["Gallery", piece.gallery],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[11px] uppercase tracking-wider text-muted-foreground/70">
                    {k}
                  </dt>
                  <dd className="text-right text-[13px] text-foreground/90">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Provenance */}
          <div>
            <div className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-museum text-gold/70">
              <Compass className="h-3.5 w-3.5" />
              Provenance
            </div>
            <ol className="relative space-y-3 border-l border-gold/25 pl-4">
              {piece.provenance.map((p, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[21px] top-1 h-2 w-2 rounded-full border border-gold/50 bg-background" />
                  <span className="font-mono text-[11px] text-gold/80">
                    {p.year}
                  </span>
                  <p className="text-[12px] leading-snug text-foreground/65">
                    {p.note}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Compare button */}
          <button
            onClick={onToggleCompare}
            disabled={compareFull}
            className={`flex items-center justify-center gap-2 rounded-sm border px-4 py-3 text-[11px] uppercase tracking-widest transition ${
              inCompare
                ? "border-gold bg-gold/15 text-gold"
                : compareFull
                ? "border-border/40 text-muted-foreground/40"
                : "border-gold/50 text-gold hover:bg-gold/10"
            }`}
          >
            {inCompare ? (
              <>
                <Check className="h-4 w-4" /> In comparison tray
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" /> Add to comparison
              </>
            )}
          </button>
        </div>
      </div>

      {/* Related works */}
      {related.length > 0 && (
        <div className="border-t border-border/40 p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-2 text-[10px] uppercase tracking-museum text-gold/70">
            <Compass className="h-3.5 w-3.5" />
            Related Works
          </div>
          <div className="hide-scrollbar flex gap-4 overflow-x-auto pb-2">
            {related.map((r) => (
              <button
                key={r.id}
                onClick={() => onOpenRelated(r.id)}
                className="group w-40 shrink-0 text-left"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-border/40">
                  <img
                    src={r.image}
                    alt={r.title}
                    className="h-full w-full object-cover transition group-hover:scale-105"
                    draggable={false}
                  />
                  <div
                    className="absolute inset-0 mix-blend-multiply opacity-15"
                    style={{ background: r.accent }}
                  />
                </div>
                <p className="mt-2 font-mono text-[9px] tracking-wider text-muted-foreground/60">
                  {r.year}
                </p>
                <p className="font-serif text-[13px] leading-tight text-foreground">
                  {r.title}
                </p>
                <p className="text-[10px] text-muted-foreground">{r.artist}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
