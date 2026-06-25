"use client";

import { useEffect, useState } from "react";
import { Menu, X, Gem } from "lucide-react";
import { HeroSpotlight } from "@/components/museum/hero-spotlight";
import { MagnifierLens } from "@/components/museum/magnifier-lens";
import { GenreTimeline } from "@/components/museum/genre-timeline";
import { VirtualTour } from "@/components/museum/virtual-tour";
import { AudioGuide } from "@/components/museum/audio-guide";
import { CollectionGrid } from "@/components/museum/collection-grid";
import { ArtworkDetailDialog } from "@/components/museum/artwork-detail-dialog";
import { ComparisonTool } from "@/components/museum/comparison-tool";
import { CompareTray } from "@/components/museum/compare-tray";

const NAV = [
  { href: "#hero", label: "Spotlight" },
  { href: "#magnifier", label: "Magnifier" },
  { href: "#timeline", label: "Timeline" },
  { href: "#collection", label: "Collection" },
  { href: "#tour", label: "Tour" },
  { href: "#audio", label: "Audio Guide" },
];

function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-4 py-10">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/40 sm:w-24" />
      <span className="rotate-45 text-gold/50">
        <Gem className="h-3 w-3" />
      </span>
      <span className="text-[10px] uppercase tracking-museum text-muted-foreground/70">
        {label}
      </span>
      <span className="rotate-45 text-gold/50">
        <Gem className="h-3 w-3" />
      </span>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/40 sm:w-24" />
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/60 bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
        {/* Wordmark */}
        <a href="#hero" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 text-gold transition group-hover:bg-gold/10">
            <Gem className="h-3.5 w-3.5 rotate-45" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-wide text-foreground">
              SENZIA
            </span>
            <span className="text-[9px] uppercase tracking-museum text-muted-foreground">
              Museum of Art History
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[12px] uppercase tracking-widest text-muted-foreground transition hover:text-gold"
            >
              {n.label}
            </a>
          ))}
          <a
            href="#audio"
            className="rounded-sm border border-gold/50 px-4 py-2 text-[11px] uppercase tracking-widest text-gold transition hover:bg-gold/10"
          >
            Begin Visit
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-9 w-9 items-center justify-center rounded-sm border border-border/60 text-foreground md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile panel */}
      {open && (
        <nav className="border-t border-border/60 bg-background/95 backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-6 py-3">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/30 py-3 text-sm uppercase tracking-widest text-muted-foreground transition hover:text-gold"
              >
                {n.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-auto border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 text-gold">
                <Gem className="h-3.5 w-3.5 rotate-45" />
              </span>
              <span className="font-serif text-lg font-semibold text-foreground">
                SENZIA
              </span>
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted-foreground">
              A digital museum of art history — eight centuries of painting,
              gathered under one quiet roof.
            </p>
          </div>

          {/* Visit */}
          <div>
            <h4 className="text-[10px] uppercase tracking-museum text-gold/70">
              Visit
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>Open Tue – Sun</li>
              <li>10:00 – 18:00</li>
              <li>Galleries close at 17:30</li>
              <li className="pt-1 text-foreground/80">Admission free</li>
            </ul>
          </div>

          {/* Galleries */}
          <div>
            <h4 className="text-[10px] uppercase tracking-museum text-gold/70">
              Galleries
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition hover:text-gold">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-[10px] uppercase tracking-museum text-gold/70">
              Connect
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>membership@senzia.museum</li>
              <li>Press inquiries</li>
              <li>Education & tours</li>
              <li className="pt-1 text-foreground/80">Newsletter</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/40 pt-6 sm:flex-row">
          <p className="text-[11px] text-muted-foreground/70">
            © {new Date().getFullYear()} Senzia Museum of Art History. A
            fictional educational project.
          </p>
          <p className="text-[11px] uppercase tracking-museum text-muted-foreground/60">
            Curated with light
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <HeroSpotlight />
        <Divider label="Examine" />
        <MagnifierLens />
        <Divider label="Contextualise" />
        <GenreTimeline />
        <Divider label="Browse" />
        <CollectionGrid />
        <Divider label="Enter" />
        <VirtualTour />
        <Divider label="Listen" />
        <AudioGuide />
      </main>
      <Footer />

      {/* Overlays (modals + floating tray) */}
      <ArtworkDetailDialog />
      <ComparisonTool />
      <CompareTray />
    </div>
  );
}
