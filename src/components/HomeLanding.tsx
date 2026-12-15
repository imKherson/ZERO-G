"use client";

import { useEffect, useLayoutEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { BEVERAGES, type BeverageId } from "@/data/beverages";
import { useApp } from "./AppProvider";

// Signature drinks showcased on the landing screen: [id, rotation, offset, delay].
const SHOWCASE: { id: BeverageId; rot: number; lift: string; delay: string; scale: number }[] = [
  { id: "strawberry", rot: -12, lift: "translate-y-6", delay: "-1.2s", scale: 0.86 },
  { id: "matcha", rot: 0, lift: "-translate-y-4", delay: "0s", scale: 1 },
  { id: "caramel", rot: 12, lift: "translate-y-6", delay: "-2.4s", scale: 0.86 },
];

/** Full-screen brand landing shown above the interactive carousel. */
export default function HomeLanding() {
  const { introDone, goTo, scrollToId } = useApp();

  useLayoutEffect(() => {
    gsap.set(".home-in", { autoAlpha: 0, y: 50 });
  }, []);
  useEffect(() => {
    if (!introDone) return;
    const tween = gsap.to(".home-in", {
      autoAlpha: 1,
      y: 0,
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.12,
      clearProps: "transform",
    });
    return () => {
      tween.kill();
    };
  }, [introDone]);

  const open = (id: BeverageId) => {
    goTo(BEVERAGES.findIndex((b) => b.id === id));
    scrollToId("our-drinks");
  };

  return (
    <section
      id="home"
      className="relative flex h-[100svh] min-h-[640px] w-full flex-col overflow-hidden bg-[#0d0b09] text-[#f5efe6]"
    >
      {/* colour glows from the signature drinks */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-[10%] top-[18%] h-[55vh] w-[55vh] rounded-full bg-[#F19CB3] opacity-30 blur-[120px]" />
        <div className="absolute left-1/2 top-[10%] h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-[#8EA85D] opacity-35 blur-[130px]" />
        <div className="absolute -right-[10%] top-[18%] h-[55vh] w-[55vh] rounded-full bg-[#BC8246] opacity-35 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0d0b09] to-transparent" />
      </div>

      {/* wordmark: keep centering translate on wrapper so GSAP .home-in y-tween cannot overwrite -translate-y-1/2 */}
      <div className="pointer-events-none absolute left-1/2 top-[44%] z-0 -translate-x-1/2 -translate-y-1/2">
        <h1
          className="home-in font-display select-none whitespace-nowrap text-[clamp(6.5rem,min(30vw,50svh),32rem)] leading-none tracking-tight"
          aria-label="ZERO-G"
        >
          ZERO-G
        </h1>
      </div>

      {/* showcase */}
      <ul className="absolute left-1/2 top-[52%] z-10 flex -translate-x-1/2 -translate-y-1/2 items-end justify-center">
        {SHOWCASE.map((s, i) => {
          const b = BEVERAGES.find((x) => x.id === s.id)!;
          return (
            <li key={s.id} className={`${s.lift} ${i === 1 ? "z-10" : ""} -mx-3 sm:-mx-6`}>
              <div className="home-in">
                <button
                  onClick={() => open(s.id)}
                  aria-label={`Explore ${b.name}`}
                  className="drift group relative block h-[min(42vh,430px)] aspect-[3/4] transition-transform duration-500 hover:scale-105"
                  style={
                    {
                      "--r": `${s.rot}deg`,
                      animation: `drift 6s ease-in-out ${s.delay} infinite`,
                      scale: s.scale,
                    } as React.CSSProperties
                  }
                >
                  <Image
                    src={b.image}
                    alt={`${b.name} — ${b.category}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 40vw, 340px"
                    draggable={false}
                    className="object-contain drop-shadow-[0_30px_35px_rgba(0,0,0,0.55)]"
                  />
                  <span className="font-display absolute -bottom-2 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-sm tracking-[0.2em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block">
                    {b.index} · {b.name.toUpperCase()}
                  </span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {/* copy + CTA */}
      <div className="relative z-20 mt-auto flex flex-col items-center justify-between gap-6 px-5 pb-10 text-center sm:px-8 md:flex-row md:items-end md:text-left xl:px-12">
        <div className="home-in max-w-md">
          <p className="font-display text-[clamp(1.4rem,2.6vw,2.2rem)] leading-tight tracking-wide">
            EVERY SIP, A DIFFERENT WORLD.
          </p>
          <p className="mt-2 hidden text-sm text-[#f5efe6]/70 sm:block">
            Six flavour universes, crafted in suspension and made entirely your way.
          </p>
        </div>

        <div className="home-in flex flex-col items-center gap-3 md:items-end">
          <button
            onClick={() => scrollToId("our-drinks")}
            className="group flex items-center gap-3 rounded-full bg-[#E3EBCB] px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-[#294D32] shadow-xl transition hover:scale-105 active:scale-95"
          >
            Explore Our Drinks
            <ArrowDown size={16} className="transition-transform group-hover:translate-y-1" />
          </button>
          <span className="text-[10px] tracking-[0.3em] text-[#f5efe6]/50">SCROLL TO ORBIT</span>
        </div>
      </div>
    </section>
  );
}
