"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SlidersHorizontal } from "lucide-react";
import { fmt } from "@/data/beverages";
import { useApp } from "./AppProvider";
import DynamicBackground from "./DynamicBackground";
import FlavourTypography from "./FlavourTypography";
import FloatingBeverage from "./FloatingBeverage";
import IngredientParticles from "./IngredientParticles";
import BeverageSelector from "./BeverageSelector";
import ProductCustomization from "./ProductCustomization";

const DRAG_THRESHOLD = 70;

export default function BeverageHero() {
  const { slide, active, next, prev, introDone } = useApp();
  const [panelOpen, setPanelOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const cupDrag = useRef<HTMLDivElement>(null);
  const wordDrag = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, dx: 0, t: 0 });
  const { ink } = active;

  // Close mobile bottom-sheet automatically if resized up to md (>= 768px).
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setPanelOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Hide UI chrome until the intro lifts, then reveal it.
  // `.hero-fade` uses opacity only (no transform) so fixed descendants inside ProductCustomization stay viewport-anchored.
  useLayoutEffect(() => {
    gsap.set(".hero-in", { autoAlpha: 0, y: 32 });
    gsap.set(".hero-fade", { autoAlpha: 0 });
  }, []);
  useEffect(() => {
    if (!introDone) return;
    const tl = gsap.timeline();
    tl.to(".hero-in", {
      autoAlpha: 1,
      y: 0,
      duration: 0.95,
      ease: "power3.out",
      stagger: 0.1,
      clearProps: "transform",
    }).to(
      ".hero-fade",
      {
        autoAlpha: 1,
        duration: 0.85,
        ease: "power2.out",
      },
      0.1,
    );
    return () => {
      tl.kill();
    };
  }, [introDone]);

  // Keyboard navigation.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  /* Pointer drag / swipe across the stage. */
  const applyDrag = (dx: number) => {
    gsap.set(cupDrag.current, { x: dx * 0.7, rotation: dx * 0.015 });
    gsap.set(wordDrag.current, { x: dx * 0.25 });
  };
  const onDown = (e: React.PointerEvent) => {
    drag.current = { active: true, startX: e.clientX, dx: 0, t: performance.now() };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    drag.current.dx = e.clientX - drag.current.startX;
    applyDrag(drag.current.dx);
  };
  const onUp = () => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    const velocity = Math.abs(d.dx) / Math.max(1, performance.now() - d.t);
    const commit = Math.abs(d.dx) > DRAG_THRESHOLD || (velocity > 0.5 && Math.abs(d.dx) > 25);
    gsap.to([cupDrag.current, wordDrag.current], {
      x: 0,
      rotation: 0,
      duration: 0.8,
      ease: "power3.out",
    });
    if (commit) (d.dx < 0 ? next : prev)();
  };

  return (
    <section
      id="our-drinks"
      ref={rootRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-start gap-3 overflow-x-clip px-6 pt-20 pb-8 md:block md:h-[100svh] md:min-h-[640px] md:overflow-hidden md:p-0"
      aria-roledescription="carousel"
      aria-label="ZERO-G beverages"
    >
      {/* Background gradient & ambient particles */}
      <DynamicBackground palette={active.palette} />
      <IngredientParticles beverage={active} />

      {/* Desktop (>= 768px) full-bleed drag surface (below side panels, above visuals) */}
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="absolute inset-0 z-[15] hidden cursor-grab touch-pan-y active:cursor-grabbing md:block"
        aria-hidden
      />

      {/* Top visual stage on mobile (< 768px): fixed-height shared stage so the watermark word and cup share one vertical center (static passthrough on md+) */}
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="relative z-10 mt-4 flex h-[280px] w-full shrink-0 cursor-grab touch-pan-y items-center justify-center active:cursor-grabbing sm:h-[320px] md:static md:mt-0 md:h-auto md:cursor-auto"
      >
        <FlavourTypography index={slide.index} dir={slide.dir} dragRef={wordDrag} />
        <FloatingBeverage index={slide.index} dir={slide.dir} dragRef={cupDrag} />
      </div>

      {/* Middle on mobile (< 768px), below the cup · Left column on desktop (>= 768px) */}
      <div className="hero-in relative z-20 flex w-full flex-col items-center text-center md:pointer-events-none md:absolute md:inset-y-0 md:left-6 md:right-auto md:flex md:w-[235px] md:items-center md:px-0 md:pt-20 md:pb-24 md:text-left lg:left-8 lg:w-[30%] lg:min-w-[310px] xl:left-12">
        <div key={active.id} style={{ color: ink }} className="mx-auto max-w-md md:mx-0">
          <div className="fx flex items-center justify-center gap-2.5 text-[11px] tracking-[0.26em] md:justify-start md:gap-3 md:text-xs md:tracking-[0.3em]">
            <span className="font-display text-2xl leading-none tracking-wide md:text-3xl">
              {active.index}
            </span>
            <span className="h-px w-6 bg-current opacity-60 md:w-8" />
            <span className="uppercase opacity-85">{active.category}</span>
          </div>

          <h1
            className="fx font-serif mt-2 text-3xl italic leading-[1.04] sm:text-4xl md:mt-3 md:text-[clamp(2rem,3.6vw,4.2rem)]"
            style={{ animationDelay: "0.08s" }}
          >
            {active.name}
          </h1>

          <p
            className="fx font-display mt-1.5 text-sm leading-tight tracking-wide sm:text-base md:mt-2.5 md:text-[clamp(1.05rem,1.8vw,1.65rem)]"
            style={{ animationDelay: "0.16s" }}
          >
            {active.headline}
          </p>

          <p
            className="fx mx-auto mt-2.5 block max-w-xs text-xs leading-relaxed opacity-90 md:mx-0 md:max-w-sm lg:mt-3 lg:text-sm"
            style={{ animationDelay: "0.24s" }}
          >
            {active.description}
          </p>

          <ul
            className="fx mt-3.5 flex flex-wrap justify-center gap-1.5 md:hidden lg:flex lg:justify-start lg:gap-2"
            style={{ animationDelay: "0.32s" }}
          >
            {active.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-current px-3 py-1 text-[10px] font-semibold tracking-[0.18em] opacity-90"
              >
                {t}
              </li>
            ))}
          </ul>

          <p
            className="fx font-display mt-2 text-lg tracking-wider md:mt-4 md:text-2xl"
            style={{ animationDelay: "0.38s" }}
          >
            FROM {fmt(active.basePrice)}
          </p>
        </div>
      </div>

      {/* Bottom on mobile (< 768px): thumbnail selector + MAKE IT YOURS trigger */}
      <div className="relative z-20 mt-auto flex w-full flex-col items-center gap-4 pt-4 md:static md:mt-0 md:pt-0">
        <BeverageSelector />

        <button
          type="button"
          onClick={() => setPanelOpen(true)}
          className="hero-in flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-xs font-bold tracking-widest shadow-xl transition hover:scale-105 active:scale-95 md:hidden"
          style={{ background: ink, color: active.id === "mango" ? "#FFF0AF" : active.palette.primary }}
        >
          <SlidersHorizontal size={14} /> MAKE IT YOURS
        </button>
      </div>

      {/* Right panel on md+ (>= 768px) · High-z-index frosted bottom-sheet modal below md (< 768px) */}
      <ProductCustomization mobileOpen={panelOpen} onClose={() => setPanelOpen(false)} />
    </section>
  );
}
