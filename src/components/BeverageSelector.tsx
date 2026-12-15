"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BEVERAGES } from "@/data/beverages";
import { useApp } from "./AppProvider";

/** Bottom bar: thumbnails, arrows, progress and counter. */
export default function BeverageSelector() {
  const { slide, active, goTo, next, prev } = useApp();
  const { ink } = active;
  const pct = ((slide.index + 1) / BEVERAGES.length) * 100;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      className="hero-in relative z-30 w-full md:absolute md:inset-x-0 md:bottom-0 md:px-6 md:pb-5 lg:px-8"
      style={{ color: ink }}
    >
      <div className="h-[2px] w-full overflow-hidden rounded bg-white/20">
        <div
          className="h-full rounded transition-[width] duration-700 ease-out"
          style={{ width: `${pct}%`, background: ink }}
        />
      </div>

      <div className="mt-3 flex flex-col items-center gap-2.5 md:flex-row md:justify-between md:gap-4">
        {/* Desktop left counter (padded past bottom-left corner badges) */}
        <div className="font-display hidden shrink-0 text-xl tracking-wider tabular-nums md:block md:w-32 md:pl-14 lg:w-40 lg:pl-16">
          {pad(slide.index + 1)}
          <span className="opacity-50"> / {pad(BEVERAGES.length)}</span>
        </div>

        {/* Thumbnails + prev/next controls */}
        <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous beverage"
            className="rounded-full border border-white/30 p-1.5 transition hover:bg-white/15 sm:p-2"
          >
            <ChevronLeft size={16} className="sm:h-[18px] sm:w-[18px]" />
          </button>
          <ul className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3">
            {BEVERAGES.map((b, i) => {
              const on = i === slide.index;
              return (
                <li key={b.id}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show ${b.name}`}
                    aria-current={on}
                    className="relative block h-9 w-9 overflow-hidden rounded-full transition-all duration-300 sm:h-11 sm:w-11 lg:h-14 lg:w-14"
                    style={{
                      background: b.palette.secondary,
                      boxShadow: on
                        ? `0 0 0 2px ${ink}, 0 0 0 4px rgba(255,255,255,0.15)`
                        : "none",
                      opacity: on ? 1 : 0.65,
                      transform: on ? "scale(1.08)" : "scale(1)",
                    }}
                  >
                    <Image
                      src={b.image}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover"
                      style={{ objectPosition: "50% 55%", transform: "scale(1.9)" }}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={next}
            aria-label="Next beverage"
            className="rounded-full border border-white/30 p-1.5 transition hover:bg-white/15 sm:p-2"
          >
            <ChevronRight size={16} className="sm:h-[18px] sm:w-[18px]" />
          </button>
        </div>

        {/* Mobile centered counter + swipe hint (avoids bottom-left corner badges) */}
        <div className="flex items-center gap-2 text-xs tracking-[0.22em] md:hidden">
          <span className="font-display text-sm tracking-wider tabular-nums">
            {pad(slide.index + 1)}
            <span className="opacity-50"> / {pad(BEVERAGES.length)}</span>
          </span>
          <span className="opacity-40">·</span>
          <span className="text-[10px] opacity-75">SWIPE ← →</span>
        </div>

        {/* Desktop right hint */}
        <div className="hidden w-24 text-right text-[10px] tracking-[0.25em] opacity-70 lg:block">
          DRAG · SWIPE · ← →
        </div>
      </div>
    </div>
  );
}
