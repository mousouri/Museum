"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ZoomIn, Crosshair, Move } from "lucide-react";
import { magnifierArtwork } from "@/lib/museum-data";

const LENS = 230; // lens diameter in px (desktop)

export function MagnifierLens() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(4);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [lens, setLens] = useState<{ x: number; y: number } | null>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const rafRef = useRef<number | null>(null);

  // Track stage dimensions
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      const el = stageRef.current;
      if (!el || size.w === 0) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Responsive lens size
      const lensSize = Math.min(LENS, rect.width * 0.55);
      const half = lensSize / 2;
      // Clamp lens center so the lens stays inside the painting
      const lx = Math.max(half, Math.min(rect.width - half, x));
      const ly = Math.max(half, Math.min(rect.height - half, y));

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setCursor({ x, y });
        setLens({ x: lx, y: ly });
      });
    },
    [size.w]
  );

  const onLeave = useCallback(() => {
    setCursor(null);
    setLens(null);
  }, []);

  const lensSize = Math.min(LENS, size.w * 0.55) || LENS;
  const half = lensSize / 2;

  // activeMarker is derived purely from cursor position + stage size
  const activeMarker = useMemo<string | null>(() => {
    if (!cursor) return null;
    for (const d of magnifierArtwork.details) {
      const dx = (d.x / 100) * size.w - cursor.x;
      const dy = (d.y / 100) * size.h - cursor.y;
      if (Math.hypot(dx, dy) < 60) return d.label;
    }
    return null;
  }, [cursor, size]);

  return (
    <section
      id="magnifier"
      className="relative border-t border-border/40 bg-background py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Section header */}
        <div className="mb-12 flex flex-col gap-3 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-flex h-px w-8 bg-gold/70" />
              <span className="text-[11px] uppercase tracking-museum text-gold/80">
                The Conservator's Lens
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Inspect the brushwork
              <br className="hidden sm:block" />
              <span className="text-gold-gradient"> up close.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Hover the painting to lift a magnifier that tracks your cursor.
            Switch between 2×, 4×, and 6× to read every thread of silk and
            spiral of peel.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          {/* Stage */}
          <div
            ref={stageRef}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="relative aspect-[3/2] w-full overflow-hidden rounded-sm border border-border/60 bg-card cursor-none shadow-2xl"
            style={{ touchAction: "none" }}
          >
            <img
              src={magnifierArtwork.image}
              alt={magnifierArtwork.title}
              className="pointer-events-none h-full w-full select-none object-cover"
              draggable={false}
            />

            {/* Dimmed backdrop with a clear hole under the lens */}
            {lens && (
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                style={{
                  background: `radial-gradient(circle ${half}px at ${lens.x}px ${lens.y}px, transparent 0%, transparent 60%, oklch(0.10 0.005 75 / 0.55) 100%)`,
                }}
              />
            )}

            {/* Detail markers */}
            {magnifierArtwork.details.map((d) => {
              const isNear = activeMarker === d.label;
              return (
                <div
                  key={d.label}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${d.x}%`, top: `${d.y}%` }}
                >
                  <span
                    className="block h-2.5 w-2.5 rounded-full border border-gold/80 bg-gold/20"
                    style={{
                      boxShadow: "0 0 0 0 oklch(0.82 0.115 84 / 0.5)",
                      animation: "museum-pulse-ring 2.6s ease-out infinite",
                      opacity: isNear ? 1 : 0.5,
                    }}
                  />
                  {isNear && (
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm border border-gold/30 bg-background/90 px-2 py-1 text-[10px] uppercase tracking-wider text-gold backdrop-blur">
                      {d.label}
                    </span>
                  )}
                </div>
              );
            })}

            {/* The magnifier lens */}
            {lens && size.w > 0 && (
              <div
                className="pointer-events-none absolute z-20 rounded-full"
                style={{
                  width: lensSize,
                  height: lensSize,
                  left: lens.x - half,
                  top: lens.y - half,
                  backgroundImage: `url(${magnifierArtwork.image})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: `${size.w * zoom}px ${size.h * zoom}px`,
                  backgroundPosition: `${-(cursor!.x * zoom - half)}px ${
                    -(cursor!.y * zoom - half)
                  }px`,
                  boxShadow:
                    "0 0 0 1px oklch(0.82 0.115 84 / 0.9), 0 0 0 5px oklch(0.10 0.005 75 / 0.8), 0 12px 40px oklch(0 0 0 / 0.7), inset 0 0 18px oklch(0 0 0 / 0.4)",
                }}
              >
                {/* Gold ring */}
                <div className="absolute inset-0 rounded-full ring-1 ring-gold/40" />
                {/* Crosshair */}
                <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gold/30" />
                <div className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-gold/30" />
                <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/60" />
                {/* Zoom badge */}
                <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-sm border border-gold/30 bg-background/90 px-2 py-0.5 text-[10px] font-mono tracking-wider text-gold backdrop-blur">
                  {zoom}×
                </div>
              </div>
            )}

            {/* Idle hint */}
            {!lens && (
              <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-border/50 bg-background/70 px-4 py-2 text-[11px] uppercase tracking-widest text-muted-foreground backdrop-blur">
                <Move className="h-3.5 w-3.5 text-gold/70" />
                Hover to magnify
              </div>
            )}
          </div>

          {/* Info panel */}
          <div className="flex flex-col justify-between gap-8">
            <div>
              <span className="text-[11px] uppercase tracking-museum text-gold/70">
                {magnifierArtwork.movement}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-foreground sm:text-3xl">
                {magnifierArtwork.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
                <span className="text-foreground/90">
                  {magnifierArtwork.artist}
                </span>
                <span className="text-gold/50">·</span>
                <span>{magnifierArtwork.year}</span>
                <span className="text-gold/50">·</span>
                <span className="italic">{magnifierArtwork.medium}</span>
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-foreground/70">
                {magnifierArtwork.blurb}
              </p>
            </div>

            {/* Zoom controls */}
            <div className="rounded-sm border border-border/50 bg-card/40 p-5">
              <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                <ZoomIn className="h-4 w-4 text-gold/70" />
                Magnification
              </div>
              <div className="flex gap-2">
                {[2, 4, 6].map((z) => (
                  <button
                    key={z}
                    onClick={() => setZoom(z)}
                    aria-pressed={zoom === z}
                    className="flex-1 rounded-sm border px-4 py-3 font-mono text-sm tracking-wider transition"
                    style={{
                      borderColor:
                        zoom === z
                          ? "oklch(0.82 0.115 84 / 0.8)"
                          : "oklch(0.40 0.012 78 / 50%)",
                      background:
                        zoom === z ? "oklch(0.82 0.115 84 / 0.12)" : "transparent",
                      color: zoom === z ? "var(--gold)" : "var(--muted-foreground)",
                    }}
                  >
                    {z}×
                  </button>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground/80">
                <Crosshair className="h-3.5 w-3.5 text-gold/60" />
                The crosshair marks the exact point under examination.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
