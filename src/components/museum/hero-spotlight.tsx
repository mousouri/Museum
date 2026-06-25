"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Pause, ChevronDown, Sparkles } from "lucide-react";
import { heroArtworks } from "@/lib/museum-data";

const SLIDE_MS = 6500;

export function HeroSpotlight() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [pos, setPos] = useState({ x: 50, y: 45 });
  const [hovered, setHovered] = useState(false);
  const rafRef = useRef<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const next = useCallback(
    () => setActive((a) => (a + 1) % heroArtworks.length),
    []
  );

  // Auto-advance
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(next, SLIDE_MS);
    return () => clearInterval(id);
  }, [playing, next]);

  // Progress reset on slide change (render-time adjustment — no setState in effect)
  const [progress, setProgress] = useState(0);
  const [lastActive, setLastActive] = useState(active);
  if (lastActive !== active) {
    setLastActive(active);
    setProgress(0);
  }
  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / SLIDE_MS);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, playing]);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => setPos({ x, y }));
  }, []);

  const onMouseEnter = useCallback(() => setHovered(true), []);
  const onMouseLeave = useCallback(() => setHovered(false), []);

  const current = heroArtworks[active];

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={onMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="relative h-[92vh] min-h-[560px] w-full overflow-hidden bg-background texture-grain select-none"
    >
      {/* Image layers */}
      {heroArtworks.map((art, i) => (
        <div
          key={art.id}
          className="absolute inset-0 transition-opacity duration-[1400ms] ease-in-out"
          style={{ opacity: i === active ? 1 : 0 }}
          aria-hidden={i !== active}
        >
          <img
            src={art.image}
            alt={art.title}
            className="h-full w-full object-cover"
            style={{
              transform: "scale(1.001)",
              animation:
                i === active
                  ? "museum-kenburns 16s ease-in-out infinite alternate"
                  : undefined,
            }}
            loading={i === 0 ? "eager" : "lazy"}
            draggable={false}
          />
        </div>
      ))}

      {/* Spotlight overlay — brightens the canvas around the cursor */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, transparent 0%, transparent 26%, oklch(0.10 0.005 75 / 0.55) 72%, oklch(0.10 0.005 75 / 0.7) 100%)`,
        }}
      />

      {/* Baseline dimming for text legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/30" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/40" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-12 sm:px-10 sm:pb-16 lg:px-20 lg:pb-20">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="mb-4 flex items-center gap-3 opacity-0 animate-[museum-fade_0.8s_0.1s_forwards]">
            <span className="inline-flex h-px w-8 bg-gold/70" />
            <span
              className="text-[11px] uppercase tracking-museum text-gold/90"
              style={{ color: current.accent }}
            >
              {current.movement}
            </span>
            <Sparkles className="h-3.5 w-3.5 text-gold/70" />
          </div>

          {/* Title */}
          <h1
            key={`title-${active}`}
            className="font-serif text-4xl font-semibold leading-[1.05] text-foreground opacity-0 animate-[museum-fade_1s_0.2s_forwards] sm:text-6xl lg:text-7xl"
          >
            {current.title}
          </h1>

          {/* Meta */}
          <p
            key={`meta-${active}`}
            className="mt-4 text-sm text-muted-foreground opacity-0 animate-[museum-fade_1s_0.4s_forwards] sm:text-base"
          >
            <span className="text-foreground/90">{current.artist}</span>
            <span className="mx-2 text-gold/50">·</span>
            <span>{current.year}</span>
            <span className="mx-2 text-gold/50">·</span>
            <span className="italic">{current.medium}</span>
          </p>

          {/* Blurb + note */}
          <p
            key={`blurb-${active}`}
            className="mt-5 max-w-xl text-[15px] leading-relaxed text-foreground/70 opacity-0 animate-[museum-fade_1s_0.55s_forwards] sm:text-base"
          >
            {current.blurb}
          </p>
          <p
            key={`note-${active}`}
            className="mt-3 flex items-start gap-2 text-[13px] italic leading-relaxed text-gold/80 opacity-0 animate-[museum-fade_1s_0.7s_forwards]"
          >
            <span className="mt-1.5 inline-block h-px w-5 bg-gold/60" />
            {current.note}
          </p>
        </div>

        {/* Controls */}
        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          {/* Thumbnail rail */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-background/40 text-gold backdrop-blur transition hover:border-gold hover:bg-gold/10"
            >
              {playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 translate-x-px" />
              )}
            </button>

            <div className="flex items-center gap-2">
              {heroArtworks.map((art, i) => (
                <button
                  key={art.id}
                  onClick={() => setActive(i)}
                  aria-label={`Show ${art.title}`}
                  aria-current={i === active}
                  className="group relative h-12 w-16 overflow-hidden rounded-sm border transition sm:h-14 sm:w-20"
                  style={{
                    borderColor: i === active ? art.accent : "oklch(0.40 0.012 78 / 50%)",
                    opacity: i === active ? 1 : 0.55,
                  }}
                >
                  <img
                    src={art.image}
                    alt=""
                    className="h-full w-full object-cover transition group-hover:opacity-90"
                    draggable={false}
                  />
                  {/* progress fill for active */}
                  {i === active && playing && (
                    <span
                      className="absolute bottom-0 left-0 h-0.5"
                      style={{
                        width: `${progress * 100}%`,
                        background: art.accent,
                      }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Slide counter + hint */}
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs tracking-widest text-muted-foreground">
              <span className="text-gold">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span className="mx-1 text-muted-foreground/50">/</span>
              {String(heroArtworks.length).padStart(2, "0")}
            </span>
            <span className="hidden items-center gap-2 text-[11px] uppercase tracking-museum text-muted-foreground sm:flex">
              Move to spotlight
            </span>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#magnifier"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-muted-foreground/60 transition hover:text-gold lg:flex"
        aria-label="Scroll to next section"
      >
        <span className="text-[10px] uppercase tracking-museum">Continue</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
