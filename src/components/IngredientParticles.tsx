"use client";

import { useSyncExternalStore } from "react";
import type { Beverage } from "@/data/beverages";

// Deterministic pseudo-random so particle layout is stable between renders.
const rnd = (i: number, seed: number) => {
  const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const COUNT = 22;

/** Ambient particles (bubbles, sparkles or mist) tinted with the active accent. */
export default function IngredientParticles({ beverage }: { beverage: Beverage }) {
  // Rendered after mount only, so SSR markup never depends on float maths.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  if (!mounted) return null;

  const color = beverage.palette.accent;
  const kind = beverage.particle;

  return (
    <div
      key={beverage.id}
      aria-hidden
      className="fx pointer-events-none absolute inset-0 overflow-hidden transition-colors duration-1000"
      style={{ color, animationDuration: "1.2s" }}
    >
      {Array.from({ length: COUNT }, (_, i) => {
        const left = Math.round(rnd(i, 1) * 100);
        const top = Math.round(rnd(i, 2) * 100);
        const size = kind === "mist" ? 140 + rnd(i, 3) * 220 : 6 + rnd(i, 3) * 20;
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
              filter: "blur(40px)",
              background: "currentColor",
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
