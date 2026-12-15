"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Beverage } from "@/data/beverages";

// Deterministic pseudo-random so particle layout is stable between renders.
const rnd = (i: number, seed: number) => {
  const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const DESKTOP_COUNT = 16;
const MOBILE_COUNT = 8;

/** Ambient particles (bubbles, sparkles or mist) tinted with the active accent. */
export default function IngredientParticles({ beverage }: { beverage: Beverage }) {
  // Rendered after mount only, so SSR markup never depends on float maths.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (!mounted) return;
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [mounted]);

  // Only animate particles while the hero section is near/inside the viewport so mobile
  // doesn't burn GPU during the intro loader or HomeLanding.
  useEffect(() => {
    const el = rootRef.current;
    if (!mounted || !el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "150px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted]);

  if (!mounted) return null;

  const color = beverage.palette.accent;
  const kind = beverage.particle;
  const count = isMobile ? MOBILE_COUNT : DESKTOP_COUNT;

  return (
    <div
      ref={rootRef}
      key={beverage.id}
      aria-hidden
      className="fx pointer-events-none absolute inset-0 overflow-hidden transition-colors duration-1000"
      style={{ color, animationDuration: "1.2s" }}
    >
      {inView &&
        Array.from({ length: count }, (_, i) => {
          const left = Math.round(rnd(i, 1) * 100);
          const top = Math.round(rnd(i, 2) * 100);
          const size = kind === "mist" ? 160 + rnd(i, 3) * 200 : 6 + rnd(i, 3) * 20;
          const delay = -rnd(i, 4) * 14;
          const dur = (kind === "mist" ? 14 : kind === "sparkle" ? 3.5 : 9) + rnd(i, 5) * 8;
          const base: React.CSSProperties = {
            position: "absolute",
            left: `${left}%`,
            width: size,
            height: size,
            animationDelay: `${delay}s`,
            animationDuration: `${dur}s`,
            animationIterationCount: "infinite",
            willChange: "transform, opacity",
            ["--dx" as string]: `${Math.round((rnd(i, 6) - 0.5) * 120)}px`,
          };
          if (kind === "bubble") {
            return (
              <span
                key={i}
                style={{
                  ...base,
                  top: "100%",
                  borderRadius: "50%",
                  border: "1.5px solid currentColor",
                  background: "radial-gradient(circle at 30% 30%, currentColor 0%, transparent 45%)",
                  ["--po" as string]: 0.5,
                  animationName: "particle-rise",
                  animationTimingFunction: "ease-in",
                }}
              />
            );
          }
          if (kind === "sparkle") {
            return (
              <span
                key={i}
                style={{
                  ...base,
                  top: `${top}%`,
                  background: "currentColor",
                  clipPath:
                    "polygon(50% 0%, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0% 50%, 39% 39%)",
                  ["--po" as string]: 0.9,
                  animationName: "sparkle",
                  animationTimingFunction: "ease-in-out",
                }}
              />
            );
          }
          return (
            <span
              key={i}
              style={{
                ...base,
                top: `${top}%`,
                borderRadius: "50%",
                background: "radial-gradient(circle, currentColor 0%, transparent 70%)",
                ["--po" as string]: 0.22,
                animationName: "mist-drift",
                animationTimingFunction: "ease-in-out",
              }}
            />
          );
        })}
    </div>
  );
}
