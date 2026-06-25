"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Calendar, Users } from "lucide-react";
import { eras, type Era } from "@/lib/museum-data";

export function GenreTimeline() {
  const [selected, setSelected] = useState<Era>(eras[0]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Convert vertical wheel movement into horizontal scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, []);

  const scrollBy = (dir: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  const selectAndScroll = (era: Era, i: number) => {
    setSelected(era);
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(`[data-idx="${i}"]`);
    if (card) {
      const target =
        card.offsetLeft - el.clientWidth / 2 + card.clientWidth / 2;
      el.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
    }
  };

  return (
    <section
      id="timeline"
      className="relative border-t border-border/40 bg-card/30 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-3 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-flex h-px w-8 bg-gold/70" />
              <span className="text-[11px] uppercase tracking-museum text-gold/80">
                Eight Centuries, One Ribbon
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Trace the movements,
              <br className="hidden sm:block" />
              <span className="text-gold-gradient"> sized by their reign.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Each column is drawn in proportion to how long the movement held the
            frame. Scroll, or turn the mouse wheel, to travel from Gothic gold
            to mid-century abstraction.
          </p>
        </div>

        {/* Timeline track */}
        <div className="relative">
          {/* Top axis with year ticks */}
          <div className="mb-3 flex items-center justify-between px-1 text-[10px] font-mono uppercase tracking-widest text-muted-foreground/60">
            <span>1150</span>
            <span>— eight centuries of painting —</span>
            <span>1970</span>
          </div>

          {/* Scroll controls */}
          <div className="pointer-events-none absolute -left-3 top-1/2 z-10 hidden -translate-y-1/2 sm:block">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Scroll timeline left"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/80 text-gold backdrop-blur transition hover:border-gold hover:bg-gold/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
          <div className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 sm:block">
            <button
              onClick={() => scrollBy(1)}
              aria-label="Scroll timeline right"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/80 text-gold backdrop-blur transition hover:border-gold hover:bg-gold/10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="hide-scrollbar flex gap-3 overflow-x-auto scroll-smooth pb-4"
            style={{ scrollSnapType: "x proximity" }}
          >
            {eras.map((era, i) => {
              const isActive = selected.id === era.id;
              const span = era.end - era.start;
              return (
                <button
                  key={era.id}
                  data-idx={i}
                  onClick={() => selectAndScroll(era, i)}
                  aria-pressed={isActive}
                  style={{
                    flexGrow: span,
                    flexShrink: 0,
                    flexBasis: "150px",
                    scrollSnapAlign: "center",
                  }}
                  className="group relative h-[360px] overflow-hidden rounded-sm border text-left transition-all duration-300 sm:h-[440px]"
                  aria-label={`${era.name}, ${era.start}–${era.end}`}
                >
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                    style={{
                      transform: isActive ? "scale(1.04)" : undefined,
                    }}
                  >
                    <img
                      src={era.image}
                      alt={era.name}
                      className="h-full w-full object-cover"
                      draggable={false}
                      loading="lazy"
                    />
                  </div>
                  {/* Accent tint */}
                  <div
                    className="absolute inset-0 mix-blend-multiply opacity-30"
                    style={{ background: era.accent }}
                  />
                  {/* Gradient for legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  {/* Active ring */}
                  <div
                    className="absolute inset-0 rounded-sm transition-all duration-300"
                    style={{
                      boxShadow: isActive
                        ? `inset 0 0 0 2px ${era.accent}, 0 0 30px ${era.accent}40`
                        : "inset 0 0 0 1px oklch(0.40 0.012 78 / 40%)",
                    }}
                  />
                  {/* Top label: span */}
                  <div className="absolute left-0 right-0 top-0 flex items-center justify-between px-3 py-2.5">
                    <span
                      className="text-[10px] font-mono uppercase tracking-widest"
                      style={{ color: era.accent }}
                    >
                      {span} yrs
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-foreground/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Bottom content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="mb-1 font-mono text-[11px] tracking-wider text-foreground/60">
                      {era.start}–{era.end}
                    </p>
                    <h3 className="font-serif text-xl font-semibold leading-tight text-foreground sm:text-2xl">
                      {era.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[12px] leading-snug text-foreground/65">
                      {era.essence}
                    </p>
                  </div>
                </button>
              );
            })}
            {/* trailing spacer for snap */}
            <div className="w-px shrink-0" aria-hidden />
          </div>
        </div>

        {/* Detail panel */}
        <div
          key={selected.id}
          className="mt-10 grid gap-6 rounded-sm border border-border/50 bg-background/60 p-6 opacity-0 animate-[museum-fade_0.5s_forwards] sm:p-8 lg:grid-cols-[1fr_1.4fr] lg:gap-10"
        >
          {/* Image side */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm sm:aspect-[16/10]">
            <img
              src={selected.image}
              alt={selected.name}
              className="h-full w-full object-cover"
              draggable={false}
            />
            <div
              className="absolute inset-0 mix-blend-multiply opacity-20"
              style={{ background: selected.accent }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-4">
              <span
                className="text-[10px] font-mono uppercase tracking-widest"
                style={{ color: selected.accent }}
              >
                {selected.start} – {selected.end}
              </span>
            </div>
          </div>

          {/* Text side */}
          <div className="flex flex-col justify-center">
            <h3 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              {selected.name}
            </h3>
            <p
              className="mt-2 text-sm italic"
              style={{ color: selected.accent }}
            >
              {selected.essence}
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-foreground/75">
              {selected.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gold/60" />
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    Span
                  </div>
                  <div className="font-mono text-sm text-foreground">
                    {selected.end - selected.start} years
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-gold/60" />
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    Key figures
                  </div>
                  <div className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-foreground/80">
                    {selected.artists.map((a, idx) => (
                      <span key={a}>
                        {a}
                        {idx < selected.artists.length - 1 && (
                          <span className="text-gold/40"> ·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
