"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Headphones, Volume2 } from "lucide-react";
import { tracks, formatTime } from "@/lib/museum-data";

const RING_R = 42;
const CIRC = 2 * Math.PI * RING_R;
// 60 tick marks
const TICKS = Array.from({ length: 60 }, (_, i) => i);
// round SVG coords to 2dp so SSR and CSR serialize identically
const r2 = (n: number) => Math.round(n * 100) / 100;
// fixed waveform pattern (28 bars, integer % heights to keep SSR/CSR identical)
const WAVE = [
  42, 68, 52, 88, 36, 64, 78, 48, 72, 44, 84, 58, 32, 70, 54, 92, 40, 66,
  80, 50, 74, 46, 60, 86, 38, 72, 56, 90,
];

export function AudioGuide() {
  const [currentId, setCurrentId] = useState(tracks[0].id);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const currentIdRef = useRef(currentId);
  const elapsedRef = useRef(0);
  const lastTsRef = useRef(0);

  const setCurrent = useCallback((id: string) => {
    currentIdRef.current = id;
    setCurrentId(id);
  }, []);

  const current = tracks.find((t) => t.id === currentId) ?? tracks[0];

  // Simulated playback via rAF
  useEffect(() => {
    if (!playing) {
      lastTsRef.current = 0;
      return;
    }
    let raf = 0;
    const step = (ts: number) => {
      if (!lastTsRef.current) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;
      let e = elapsedRef.current + dt;
      const tr =
        tracks.find((t) => t.id === currentIdRef.current) ?? tracks[0];
      if (e >= tr.duration) {
        const idx = tracks.findIndex((t) => t.id === tr.id);
        const nxt = tracks[(idx + 1) % tracks.length];
        e = 0;
        elapsedRef.current = 0;
        setElapsed(0);
        setCurrent(nxt.id);
        lastTsRef.current = ts;
      } else {
        elapsedRef.current = e;
        setElapsed(e);
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      lastTsRef.current = 0;
    };
  }, [playing, setCurrent]);

  const toggle = (id: string) => {
    if (id === currentId) {
      setPlaying((p) => !p);
    } else {
      elapsedRef.current = 0;
      setElapsed(0);
      setCurrent(id);
      setPlaying(true);
    }
  };

  const skip = (dir: number) => {
    const idx = tracks.findIndex((t) => t.id === currentId);
    const nxt = tracks[(idx + dir + tracks.length) % tracks.length];
    elapsedRef.current = 0;
    setElapsed(0);
    setCurrent(nxt.id);
  };

  const frac = current.duration > 0 ? elapsed / current.duration : 0;

  return (
    <section
      id="audio"
      className="relative border-t border-border/40 bg-card/30 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-3 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-flex h-px w-8 bg-gold/70" />
              <span className="text-[11px] uppercase tracking-museum text-gold/80">
                The Audio Guide
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Let the curators
              <br className="hidden sm:block" />
              <span className="text-gold-gradient"> speak to you.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Six recorded commentaries, each a few minutes long. Tap a ring to
            begin; the ring fills as the track plays, and the guide moves on
            when it ends.
          </p>
        </div>

        {/* Rings grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-6">
          {tracks.map((tr) => {
            const isCurrent = tr.id === currentId;
            const f = isCurrent ? frac : 0;
            const isPlayingThis = isCurrent && playing;
            return (
              <button
                key={tr.id}
                onClick={() => toggle(tr.id)}
                className="group flex flex-col items-center text-center"
                aria-label={`Play track ${tr.index}: ${tr.title}`}
              >
                <div className="relative h-32 w-32 sm:h-36 sm:w-36">
                  {/* glow when current */}
                  <span
                    className="absolute inset-0 rounded-full transition-opacity duration-500"
                    style={{
                      opacity: isCurrent ? 0.6 : 0,
                      boxShadow: `0 0 30px 2px ${tr ? "oklch(0.82 0.115 84 / 0.35)" : "transparent"}`,
                    }}
                  />
                  <svg
                    viewBox="0 0 100 100"
                    className="h-full w-full -rotate-90"
                  >
                    {/* tick marks */}
                    {TICKS.map((i) => {
                      const a = (i / 60) * Math.PI * 2;
                      const long = i % 5 === 0;
                      const r1 = 47.5;
                      const rt = long ? 45.5 : 46.5;
                      return (
                        <line
                          key={i}
                          x1={r2(50 + Math.sin(a) * r1)}
                          y1={r2(50 - Math.cos(a) * r1)}
                          x2={r2(50 + Math.sin(a) * rt)}
                          y2={r2(50 - Math.cos(a) * rt)}
                          stroke="oklch(0.82 0.115 84 / 0.28)"
                          strokeWidth={long ? 0.9 : 0.5}
                        />
                      );
                    })}
                    {/* background ring */}
                    <circle
                      cx="50"
                      cy="50"
                      r={RING_R}
                      fill="none"
                      stroke="oklch(0.40 0.012 78 / 0.4)"
                      strokeWidth="1.5"
                    />
                    {/* progress arc */}
                    <circle
                      cx="50"
                      cy="50"
                      r={RING_R}
                      fill="none"
                      stroke="oklch(0.82 0.115 84)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray={CIRC}
                      strokeDashoffset={CIRC * (1 - f)}
                      style={{ transition: isCurrent ? "none" : "stroke-dashoffset 0.4s" }}
                    />
                  </svg>
                  {/* center image */}
                  <div className="absolute inset-[22%] overflow-hidden rounded-full border border-gold/30">
                    <img
                      src={tr.artwork}
                      alt=""
                      className="h-full w-full object-cover transition group-hover:scale-105"
                      draggable={false}
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-[1px] transition-opacity duration-300"
                      style={{ opacity: isPlayingThis ? 0 : 1 }}
                    >
                      <span className="group-hover:opacity-100 opacity-0 transition flex h-8 w-8 items-center justify-center rounded-full border border-gold/50 bg-background/70 text-gold">
                        <Play className="h-3.5 w-3.5 translate-x-px" />
                      </span>
                    </div>
                    {isPlayingThis && (
                      <div className="absolute inset-0 flex items-center justify-center bg-background/40">
                        <Pause className="h-5 w-5 text-gold" />
                      </div>
                    )}
                  </div>
                  {/* index badge */}
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border border-gold/40 bg-background text-[10px] font-mono text-gold">
                    {tr.index}
                  </span>
                </div>

                <div className="mt-4 max-w-[150px]">
                  <div className="text-[9px] uppercase tracking-museum text-gold/60">
                    {tr.movement}
                  </div>
                  <div className="mt-1 font-serif text-[13px] leading-tight text-foreground">
                    {tr.title}
                  </div>
                  <div className="mt-1 text-[11px] text-muted-foreground">
                    {tr.narrator}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-muted-foreground/70">
                    {formatTime(tr.duration)}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Now playing bar */}
        <div className="mt-12 flex flex-col gap-4 rounded-sm border border-border/50 bg-background/60 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => skip(-1)}
              aria-label="Previous track"
              className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:text-gold"
            >
              <SkipBack className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause" : "Play"}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-gold transition hover:bg-gold/20"
            >
              {playing ? (
                <Pause className="h-5 w-5" />
              ) : (
                <Play className="h-5 w-5 translate-x-px" />
              )}
            </button>
            <button
              onClick={() => skip(1)}
              aria-label="Next track"
              className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:text-gold"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>

          {/* Track info */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-museum text-gold/70">
              <Headphones className="h-3 w-3" />
              Now playing · Track {current.index}
            </div>
            <div className="mt-0.5 truncate font-serif text-lg text-foreground">
              {current.title}
            </div>
            <div className="truncate text-xs text-muted-foreground">
              {current.narrator} · {current.movement}
            </div>
            <p className="mt-1.5 line-clamp-1 text-[12px] italic text-foreground/60">
              {current.description}
            </p>
          </div>

          {/* Waveform */}
          <div className="hidden items-end gap-[3px] md:flex" style={{ height: 36 }}>
            {WAVE.map((h, i) => (
              <span
                key={i}
                className="w-[3px] origin-bottom rounded-full bg-gold/70"
                style={{
                  height: `${h}%`,
                  transform: playing ? undefined : "scaleY(0.3)",
                  animation: playing
                    ? `museum-wave ${0.8 + (i % 5) * 0.12}s ease-in-out ${i * 0.04}s infinite`
                    : undefined,
                }}
              />
            ))}
          </div>

          {/* Time */}
          <div className="flex items-center gap-3">
            <Volume2 className="hidden h-4 w-4 text-muted-foreground sm:block" />
            <span className="font-mono text-xs text-muted-foreground">
              <span className="text-gold">{formatTime(elapsed)}</span>
              <span className="mx-1 text-muted-foreground/50">/</span>
              {formatTime(current.duration)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
