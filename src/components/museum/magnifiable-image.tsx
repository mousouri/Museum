"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Pos = { x: number; y: number };

type Props = {
  src: string;
  alt: string;
  zoom: number;
  className?: string;
  /** If provided, the lens follows this position instead of the local cursor (sync mode). */
  externalPos?: Pos | null;
  /** Reports cursor position (in % of the image, 0–100) when the user hovers. */
  onCursorMove?: (pos: Pos | null) => void;
  lensSize?: number;
};

export function MagnifiableImage({
  src,
  alt,
  zoom,
  className = "",
  externalPos,
  onCursorMove,
  lensSize = 200,
}: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [localCursor, setLocalCursor] = useState<Pos | null>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const rafRef = useRef<number | null>(null);

  const synced = externalPos !== undefined;

  // Track stage dimensions
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setDims({ w: r.width, h: r.height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Derive cursor: in sync mode, compute from externalPos + dims during render
  // (no setState-in-effect). In local mode, use the tracked cursor.
  const cursor: Pos | null = synced
    ? externalPos === null || dims.w === 0
      ? null
      : {
          x: (externalPos.x / 100) * dims.w,
          y: (externalPos.y / 100) * dims.h,
        }
    : localCursor;

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (synced) return; // in sync mode, ignore local cursor
      const el = stageRef.current;
      if (!el || dims.w === 0) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setLocalCursor({ x, y });
        if (onCursorMove) {
          onCursorMove({
            x: (x / r.width) * 100,
            y: (y / r.height) * 100,
          });
        }
      });
    },
    [dims.w, synced, onCursorMove]
  );

  const onLeave = useCallback(() => {
    if (synced) return;
    setLocalCursor(null);
    if (onCursorMove) onCursorMove(null);
  }, [synced, onCursorMove]);

  const ls = Math.min(lensSize, dims.w * 0.5) || lensSize;
  const half = ls / 2;

  // Clamp lens so it stays within the image
  const lensX = cursor ? Math.max(half, Math.min(dims.w - half, cursor.x)) : 0;
  const lensY = cursor ? Math.max(half, Math.min(dims.h - half, cursor.y)) : 0;

  return (
    <div
      ref={stageRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative overflow-hidden ${synced ? "" : "cursor-none"} ${className}`}
      style={{ touchAction: "none" }}
    >
      <img
        src={src}
        alt={alt}
        className="pointer-events-none h-full w-full select-none object-cover"
        draggable={false}
      />

      {/* Dimmed backdrop with clear hole under the lens */}
      {cursor && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(circle ${half}px at ${lensX}px ${lensY}px, transparent 0%, transparent 60%, oklch(0.10 0.005 75 / 0.55) 100%)`,
          }}
        />
      )}

      {/* The magnifier lens */}
      {cursor && dims.w > 0 && (
        <div
          className="pointer-events-none absolute z-20 rounded-full"
          style={{
            width: ls,
            height: ls,
            left: lensX - half,
            top: lensY - half,
            backgroundImage: `url(${src})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: `${dims.w * zoom}px ${dims.h * zoom}px`,
            backgroundPosition: `${-(cursor.x * zoom - half)}px ${
              -(cursor.y * zoom - half)
            }px`,
            boxShadow:
              "0 0 0 1px oklch(0.82 0.115 84 / 0.9), 0 0 0 5px oklch(0.10 0.005 75 / 0.8), 0 12px 40px oklch(0 0 0 / 0.7), inset 0 0 18px oklch(0 0 0 / 0.4)",
          }}
        >
          <div className="absolute inset-0 rounded-full ring-1 ring-gold/40" />
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gold/30" />
          <div className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-gold/30" />
          <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/60" />
        </div>
      )}
    </div>
  );
}
