"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Compass, Move, MapPin, Navigation, Info } from "lucide-react";
import { halls, type Hall } from "@/lib/museum-data";

// round SVG coords to 2dp so SSR and CSR serialize identically
const r2 = (n: number) => Math.round(n * 100) / 100;

export function VirtualTour() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  const [hall, setHall] = useState<Hall>(halls[0]);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");

  // pan state (mirrored in refs for the inertia loop)
  const [offset, setOffset] = useState(0);
  const [ty, setTy] = useState(0);
  const offsetRef = useRef(0);
  const tyRef = useRef(0);
  const velRef = useRef(0);
  const velYRef = useRef(0);

  const [dims, setDims] = useState({ vw: 0, iw: 0, ih: 0 });
  const [dragging, setDragging] = useState(false);
  const [hint, setHint] = useState(true);
  const [infoId, setInfoId] = useState<string | null>(null);

  const dragState = useRef({
    active: false,
    pid: -1,
    startX: 0,
    startY: 0,
    startOff: 0,
    startTy: 0,
    lastX: 0,
    lastY: 0,
    lastT: 0,
  });
  const maxPan = Math.max(0, dims.iw - dims.vw);
  const MAX_TY = 36;

  // Measure viewport + image
  useEffect(() => {
    const vp = viewportRef.current;
    const img = imgRef.current;
    if (!vp) return;
    const measure = () => {
      const vr = vp.getBoundingClientRect();
      const ir = img?.getBoundingClientRect();
      setDims({
        vw: vr.width,
        iw: ir?.width ?? vr.width,
        ih: ir?.height ?? vr.height,
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(vp);
    if (img) ro.observe(img);
    return () => ro.disconnect();
  }, [hall.id]);

  // Re-center the panorama when the hall or measured dimensions change.
  // State updates happen during render (React's blessed adjustment pattern);
  // the matching ref sync is done in a refs-only effect below.
  const centerSig = `${hall.id}:${dims.iw}:${dims.vw}`;
  const [lastCenterSig, setLastCenterSig] = useState(centerSig);
  if (lastCenterSig !== centerSig) {
    setLastCenterSig(centerSig);
    const center = Math.max(0, dims.iw - dims.vw) / 2;
    setOffset(center);
    setTy(0);
  }
  // Sync refs to the freshly-centered values (refs only — no setState here).
  useEffect(() => {
    const center = Math.max(0, dims.iw - dims.vw) / 2;
    offsetRef.current = center;
    tyRef.current = 0;
    velRef.current = 0;
    velYRef.current = 0;
  }, [dims.iw, dims.vw, hall.id]);

  // Inertia loop
  useEffect(() => {
    let raf = 0;
    const step = () => {
      const mp = Math.max(0, dims.iw - dims.vw);
      let v = velRef.current;
      let vy = velYRef.current;
      let o = offsetRef.current;
      let t = tyRef.current;
      let moved = false;
      if (Math.abs(v) > 0.3) {
        o += v;
        v *= 0.92;
        velRef.current = v;
        moved = true;
      } else {
        velRef.current = 0;
      }
      if (Math.abs(vy) > 0.2) {
        t += vy;
        vy *= 0.88;
        velYRef.current = vy;
        moved = true;
      } else {
        velYRef.current = 0;
      }
      // clamp + bounce-stop
      if (o < 0) {
        o = 0;
        velRef.current = 0;
      }
      if (o > mp) {
        o = mp;
        velRef.current = 0;
      }
      if (t > MAX_TY) {
        t = MAX_TY;
        velYRef.current = 0;
      }
      if (t < -MAX_TY) {
        t = -MAX_TY;
        velYRef.current = 0;
      }
      if (moved) {
        offsetRef.current = o;
        tyRef.current = t;
        setOffset(o);
        setTy(t);
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [dims.iw, dims.vw]);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      const ds = dragState.current;
      ds.active = true;
      ds.pid = e.pointerId;
      ds.startX = e.clientX;
      ds.startY = e.clientY;
      ds.startOff = offsetRef.current;
      ds.startTy = tyRef.current;
      ds.lastX = e.clientX;
      ds.lastY = e.clientY;
      ds.lastT = performance.now();
      velRef.current = 0;
      velYRef.current = 0;
      setDragging(true);
      setHint(false);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    []
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      const ds = dragState.current;
      if (!ds.active || e.pointerId !== ds.pid) return;
      const dx = e.clientX - ds.startX;
      const dy = e.clientY - ds.startY;
      const mp = Math.max(0, dims.iw - dims.vw);
      let o = ds.startOff - dx;
      let t = ds.startTy - dy * 0.5;
      o = Math.max(0, Math.min(mp, o));
      t = Math.max(-MAX_TY, Math.min(MAX_TY, t));
      offsetRef.current = o;
      tyRef.current = t;
      setOffset(o);
      setTy(t);
      // velocity from last sample (per-frame at ~16ms)
      const now = performance.now();
      const dt = Math.max(1, now - ds.lastT);
      const dxs = e.clientX - ds.lastX;
      const dys = e.clientY - ds.lastY;
      velRef.current = (-(dxs / dt)) * 16;
      velYRef.current = (-(dys / dt)) * 16 * 0.5;
      ds.lastX = e.clientX;
      ds.lastY = e.clientY;
      ds.lastT = now;
    },
    [dims.iw, dims.vw]
  );

  const endDrag = useCallback((e: React.PointerEvent) => {
    const ds = dragState.current;
    if (!ds.active || e.pointerId !== ds.pid) return;
    ds.active = false;
    setDragging(false);
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      /* noop */
    }
  }, []);

  // Teleport with cross-fade
  const teleport = useCallback(
    (targetId: string) => {
      if (targetId === hall.id || phase !== "idle") return;
      setPhase("out");
      velRef.current = 0;
      velYRef.current = 0;
      window.setTimeout(() => {
        const next = halls.find((h) => h.id === targetId) ?? halls[0];
        setHall(next);
        setInfoId(null);
        setPhase("in");
        window.setTimeout(() => setPhase("idle"), 450);
      }, 380);
    },
    [hall.id, phase]
  );

  // bearing + fov for compass
  const frac = maxPan > 0 ? offset / maxPan : 0.5;
  const bearing = (frac - 0.5) * 180; // -90..+90, 0 = forward
  const fovDeg = Math.max(34, Math.min(72, (dims.vw / Math.max(1, dims.iw)) * 360));

  // nearest artwork to viewport center
  const centerPx = offset + dims.vw / 2;
  const centerFrac = centerPx / Math.max(1, dims.iw);
  const nearest = hall.artworks.reduce(
    (acc, a) => {
      const d = Math.abs(a.x / 100 - centerFrac);
      return d < acc.d ? { a, d } : acc;
    },
    { a: hall.artworks[0], d: Infinity }
  ).a;

  const layerOpacity = phase === "out" ? 0 : 1;

  return (
    <section
      id="tour"
      className="relative border-t border-border/40 bg-background py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-flex h-px w-8 bg-gold/70" />
              <span className="text-[11px] uppercase tracking-museum text-gold/80">
                Walk the Galleries
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Drag to look around.
              <br className="hidden sm:block" />
              <span className="text-gold-gradient"> Step through to the next wing.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Click and drag (or touch and drag) to pan each gallery. Release to
            coast. Pulsing markers teleport you between wings; the compass tracks
            your bearing.
          </p>
        </div>

        {/* Viewport */}
        <div
          ref={viewportRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-sm border border-border/60 bg-black sm:aspect-[16/9] texture-grain"
          style={{
            touchAction: "none",
            cursor: dragging ? "grabbing" : "grab",
          }}
        >
          {/* Moving layer */}
          <div
            ref={layerRef}
            className="absolute inset-0 transition-opacity duration-300"
            style={{ opacity: layerOpacity }}
          >
            <img
              ref={imgRef}
              src={hall.image}
              alt={hall.name}
              draggable={false}
              className="absolute left-0 top-1/2 h-full w-auto max-w-none -translate-y-1/2"
              style={{
                transform: `translate3d(${-offset}px, ${-ty}px, 0)`,
                height: "100%",
                width: "auto",
                maxWidth: "none",
                filter: "saturate(1.05) contrast(1.03)",
              }}
            />

            {/* Artwork markers on the wall */}
            {hall.artworks.map((a) => {
              const left = (a.x / 100) * dims.iw - offset;
              const visible = left > -40 && left < dims.vw + 40;
              const isNear = nearest.title === a.title;
              return (
                <div
                  key={a.title}
                  className="pointer-events-none absolute top-1/2 z-10 -translate-y-1/2 transition-opacity duration-300"
                  style={{
                    left: `${a.x}%`,
                    top: "44%",
                    opacity: visible ? (isNear ? 1 : 0.5) : 0,
                  }}
                >
                  <div className="flex flex-col items-center gap-1">
                    <span
                      className="block h-2 w-2 rounded-full"
                      style={{
                        background: hall.accent,
                        boxShadow: `0 0 12px ${hall.accent}`,
                      }}
                    />
                    <span
                      className="whitespace-nowrap rounded-sm border bg-background/85 px-2 py-0.5 text-[10px] tracking-wide text-foreground/90 backdrop-blur"
                      style={{ borderColor: `${hall.accent}55` }}
                    >
                      {a.title} · {a.year}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Teleport + info hotspots */}
            {hall.hotspots.map((hs) => {
              const left = (hs.x / 100) * dims.iw - offset;
              const visible = left > -60 && left < dims.vw + 60;
              return (
                <button
                  key={hs.id}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (hs.kind === "teleport") teleport(hs.toHall);
                    else setInfoId(infoId === hs.id ? null : hs.id);
                  }}
                  className="absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 transition-opacity duration-300"
                  style={{
                    left: `${hs.x}%`,
                    top: `${hs.y}%`,
                    opacity: visible ? 1 : 0,
                    pointerEvents: visible ? "auto" : "none",
                  }}
                  aria-label={hs.label}
                >
                  <span className="relative flex h-9 w-9 items-center justify-center">
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `${hall.accent}33`,
                        animation: "museum-pulse-ring 2.2s ease-out infinite",
                      }}
                    />
                    <span
                      className="relative flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur"
                      style={{
                        borderColor: hall.accent,
                        background: `${hall.accent}22`,
                      }}
                    >
                      {hs.kind === "teleport" ? (
                        <Navigation
                          className="h-4 w-4"
                          style={{ color: hall.accent }}
                        />
                      ) : (
                        <Info className="h-4 w-4" style={{ color: hall.accent }} />
                      )}
                    </span>
                  </span>
                  <span
                    className="whitespace-nowrap rounded-sm border bg-background/90 px-2 py-0.5 text-[10px] tracking-wide text-foreground/90 backdrop-blur"
                    style={{ borderColor: `${hall.accent}55` }}
                  >
                    {hs.label}
                  </span>
                  {hs.kind === "info" && infoId === hs.id && hs.info && (
                    <span className="mt-1 max-w-[220px] rounded-sm border border-border/60 bg-background/95 p-2.5 text-[11px] leading-snug text-foreground/80 backdrop-blur">
                      {hs.info}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Vignette */}
          <div className="pointer-events-none absolute inset-0 vignette" />

          {/* Top-left: hall name */}
          <div className="pointer-events-none absolute left-0 top-0 p-4 sm:p-6">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex h-px w-6"
                style={{ background: hall.accent }}
              />
              <span
                className="text-[10px] font-mono uppercase tracking-widest"
                style={{ color: hall.accent }}
              >
                {hall.subtitle}
              </span>
            </div>
            <h3 className="mt-1.5 font-serif text-xl font-semibold text-foreground drop-shadow sm:text-2xl">
              {hall.name}
            </h3>
          </div>

          {/* Top-right: compass */}
          <div className="pointer-events-none absolute right-0 top-0 p-4 sm:p-6">
            <div className="flex flex-col items-center gap-1">
              <div className="relative h-16 w-16 sm:h-20 sm:w-20">
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    fill="oklch(0.10 0.005 75 / 0.7)"
                    stroke="oklch(0.82 0.115 84 / 0.5)"
                    strokeWidth="1"
                  />
                  {/* tick marks */}
                  {Array.from({ length: 24 }).map((_, i) => {
                    const a = (i / 24) * Math.PI * 2;
                    const r1 = 42;
                    const rt = i % 6 === 0 ? 36 : 39;
                    return (
                      <line
                        key={i}
                        x1={r2(50 + Math.sin(a) * r1)}
                        y1={r2(50 - Math.cos(a) * r1)}
                        x2={r2(50 + Math.sin(a) * rt)}
                        y2={r2(50 - Math.cos(a) * rt)}
                        stroke="oklch(0.82 0.115 84 / 0.4)"
                        strokeWidth="0.6"
                      />
                    );
                  })}
                  {/* FOV arc */}
                  {(() => {
                    const half = (fovDeg / 2 / 360) * Math.PI * 2;
                    const start = -Math.PI / 2 - half;
                    const end = -Math.PI / 2 + half;
                    const x1 = r2(50 + Math.cos(start) * 40);
                    const y1 = r2(50 + Math.sin(start) * 40);
                    const x2 = r2(50 + Math.cos(end) * 40);
                    const y2 = r2(50 + Math.sin(end) * 40);
                    return (
                      <path
                        d={`M ${x1} ${y1} A 40 40 0 0 1 ${x2} ${y2}`}
                        fill="none"
                        stroke={hall.accent}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    );
                  })()}
                  {/* bearing needle */}
                  <g style={{ transform: `rotate(${bearing}deg)`, transformOrigin: "50px 50px", transition: "transform 80ms linear" }}>
                    <polygon
                      points="50,18 46,52 54,52"
                      fill={hall.accent}
                    />
                    <polygon
                      points="50,82 46,48 54,48"
                      fill="oklch(0.5 0.01 75)"
                    />
                  </g>
                  <circle cx="50" cy="50" r="3" fill={hall.accent} />
                </svg>
              </div>
              <div className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-foreground/70">
                <Compass className="h-3 w-3 text-gold/60" />
                {Math.round(((bearing + 90) / 180) * 360)}°
              </div>
            </div>
          </div>

          {/* Bottom: now-viewing + hall pills */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex flex-col gap-2 bg-gradient-to-t from-background/90 to-transparent p-4 sm:flex-row sm:items-end sm:justify-between sm:p-6">
            <div>
              <div className="text-[10px] uppercase tracking-museum text-muted-foreground">
                Now viewing
              </div>
              <div className="font-serif text-base text-foreground sm:text-lg">
                {nearest.title}
                <span className="ml-2 font-sans text-xs text-muted-foreground">
                  {nearest.year}
                </span>
              </div>
            </div>
            <div className="pointer-events-auto flex items-center gap-2">
              {halls.map((h) => (
                <button
                  key={h.id}
                  onClick={() => teleport(h.id)}
                  className={`pointer-events-auto rounded-sm border px-3 py-1.5 text-[11px] tracking-wide transition ${
                    h.id === hall.id
                      ? "bg-gold/15 text-gold"
                      : "border-border/50 text-muted-foreground hover:text-foreground"
                  }`}
                  style={{
                    borderColor: h.id === hall.id ? h.accent : undefined,
                  }}
                >
                  {h.name.split(" — ")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Drag hint */}
          {hint && (
            <div className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-gold/40 bg-background/80 px-4 py-2 text-[11px] uppercase tracking-widest text-gold backdrop-blur">
              <Move className="h-3.5 w-3.5" />
              Drag to look around
            </div>
          )}

          {/* Loading veil during teleport */}
          {phase === "out" && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/60">
              <MapPin className="h-6 w-6 animate-pulse text-gold" />
            </div>
          )}
        </div>

        {/* Caption */}
        <p className="mt-4 text-center text-xs text-muted-foreground/70">
          {hall.name} · {hall.artworks.length} works on view · drag, release to
          coast, or tap a pulsing marker to teleport
        </p>
      </div>
    </section>
  );
}
