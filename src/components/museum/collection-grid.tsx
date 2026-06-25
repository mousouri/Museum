"use client";

import { useMemo, useState } from "react";
import { Search, Plus, Check, X, Layers } from "lucide-react";
import { collection, movements, getPiece } from "@/lib/collection";
import { useMuseum } from "@/lib/museum-store";

export function CollectionGrid() {
  const [filter, setFilter] = useState<string>("All");
  const [query, setQuery] = useState("");
  const openDetail = useMuseum((s) => s.openDetail);
  const toggleCompare = useMuseum((s) => s.toggleCompare);
  const compareIds = useMuseum((s) => s.compareIds);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return collection
      .filter((p) => (filter === "All" ? true : p.movement === filter))
      .filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.artist.toLowerCase().includes(q) ||
          p.movement.toLowerCase().includes(q)
      )
      .sort((a, b) => a.yearNum - b.yearNum);
  }, [filter, query]);

  return (
    <section
      id="collection"
      className="relative border-t border-border/40 bg-background py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-flex h-px w-8 bg-gold/70" />
              <span className="text-[11px] uppercase tracking-museum text-gold/80">
                The Collection
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Thirteen works,
              <br className="hidden sm:block" />
              <span className="text-gold-gradient"> eight centuries.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Browse the full collection. Filter by movement, search by title or
            artist, open any work for its full record, or add two to the
            comparison tray.
          </p>
        </div>

        {/* Controls */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Filter pills */}
          <div className="hide-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {["All", ...movements].map((m) => (
              <button
                key={m}
                onClick={() => setFilter(m)}
                aria-pressed={filter === m}
                className="shrink-0 rounded-sm border px-3.5 py-1.5 text-[11px] uppercase tracking-widest transition"
                style={{
                  borderColor:
                    filter === m
                      ? "oklch(0.82 0.115 84 / 0.7)"
                      : "oklch(0.40 0.012 78 / 45%)",
                  background:
                    filter === m ? "oklch(0.82 0.115 84 / 0.12)" : "transparent",
                  color: filter === m ? "var(--gold)" : "var(--muted-foreground)",
                }}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title or artist…"
              className="w-full rounded-sm border border-border/50 bg-card/40 py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-gold/60 focus:outline-none focus:ring-1 focus:ring-gold/30"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Result count */}
        <p className="mb-6 text-xs uppercase tracking-widest text-muted-foreground/60">
          {filtered.length} {filtered.length === 1 ? "work" : "works"} on view
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((piece) => {
            const inCompare = compareIds.includes(piece.id);
            const compareFull = compareIds.length >= 2 && !inCompare;
            return (
              <article
                key={piece.id}
                className="group relative flex flex-col overflow-hidden rounded-sm border border-border/50 bg-card/30 transition-all duration-300 hover:border-gold/40 hover:shadow-2xl"
              >
                {/* Image */}
                <button
                  onClick={() => openDetail(piece.id)}
                  className="relative block aspect-[4/5] w-full overflow-hidden"
                  aria-label={`View ${piece.title}`}
                >
                  <img
                    src={piece.image}
                    alt={piece.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    draggable={false}
                    loading="lazy"
                  />
                  {/* accent tint */}
                  <div
                    className="absolute inset-0 mix-blend-multiply opacity-15"
                    style={{ background: piece.accent }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  {/* movement label */}
                  <span
                    className="absolute left-3 top-3 rounded-sm border bg-background/80 px-2 py-0.5 text-[9px] uppercase tracking-widest backdrop-blur"
                    style={{
                      borderColor: `${piece.accent}55`,
                      color: piece.accent,
                    }}
                  >
                    {piece.movement}
                  </span>
                  {/* hover "view" hint */}
                  <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded-full border border-gold/50 bg-background/80 px-4 py-2 text-[10px] uppercase tracking-museum text-gold backdrop-blur">
                      View Record
                    </span>
                  </span>
                </button>

                {/* Meta */}
                <div className="flex flex-1 flex-col p-4">
                  <p className="font-mono text-[10px] tracking-wider text-muted-foreground/70">
                    {piece.year}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold leading-tight text-foreground">
                    {piece.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {piece.artist}
                  </p>
                  <p className="mt-2 line-clamp-2 text-[12px] leading-snug text-foreground/55">
                    {piece.blurb}
                  </p>

                  {/* Actions */}
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <button
                      onClick={() => openDetail(piece.id)}
                      className="text-[11px] uppercase tracking-widest text-muted-foreground transition hover:text-gold"
                    >
                      Details →
                    </button>
                    <button
                      onClick={() => toggleCompare(piece.id)}
                      disabled={compareFull}
                      aria-label={
                        inCompare
                          ? `Remove ${piece.title} from comparison`
                          : `Add ${piece.title} to comparison`
                      }
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                        inCompare
                          ? "border-gold bg-gold/15 text-gold"
                          : compareFull
                          ? "border-border/40 text-muted-foreground/30"
                          : "border-border/60 text-muted-foreground hover:border-gold hover:text-gold"
                      }`}
                    >
                      {inCompare ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
            <Layers className="h-8 w-8 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground">
              No works match your search.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setFilter("All");
              }}
              className="text-[11px] uppercase tracking-widest text-gold hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
