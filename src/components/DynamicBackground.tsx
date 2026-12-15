"use client";

import type { CSSProperties } from "react";
import type { Palette } from "@/data/beverages";

/** Gradient layer that cross-fades between flavour palettes (via @property). */
export default function DynamicBackground({ palette }: { palette: Palette }) {
  return (
    <div
      aria-hidden
      className="dyn-bg pointer-events-none absolute inset-0"
      style={{ "--bg1": palette.primary, "--bg2": palette.secondary } as CSSProperties}
    >
      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.38)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/35 to-transparent" />
      {/* grain */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />
    </div>
  );
}
