"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Plus, SlidersHorizontal } from "lucide-react";
import { BEVERAGES, MENU_FILTERS, fmt, unitPrice, DEFAULT_CONFIG, type MenuFilter } from "@/data/beverages";
import { useApp } from "./AppProvider";

export default function BeverageMenu() {
  const { addQuick, customize } = useApp();
  const [filter, setFilter] = useState<MenuFilter>("All");
  const grid = useRef<HTMLUListElement>(null);
  const head = useRef<HTMLDivElement>(null);

  const items = BEVERAGES.filter((b) => filter === "All" || b.filters.includes(filter));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".menu-card", {
        y: 50,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, grid);
    return () => ctx.revert();
  }, [filter]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".menu-head > *", {
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: head.current, start: "top 85%", once: true },
      });
    }, head);
    return () => ctx.revert();
  }, []);

  return (
    <section id="menu" className="relative bg-[#0d0b09] px-5 py-24 sm:px-8 lg:py-32 xl:px-12">
      <div className="mx-auto max-w-[1400px]">
        <div ref={head} className="menu-head">
          <p className="text-xs tracking-[0.4em] text-white/50">THE MENU</p>
          <h2 className="font-display mt-3 text-[clamp(3rem,9vw,8rem)] leading-[0.95]">
            SIX WORLDS.<br />
            <span className="text-white/35">ONE ORBIT.</span>
          </h2>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter drinks">
            {MENU_FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                  filter === f
                    ? "border-white bg-white text-black"
                    : "border-white/25 text-white/70 hover:border-white/60 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <ul ref={grid} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((b) => (
            <li
              key={b.id}
              className="menu-card group relative flex flex-col overflow-hidden rounded-[2rem] p-6 pt-5"
              style={{
                color: b.ink,
                background: `radial-gradient(circle at 50% 38%, ${b.palette.secondary} 0%, ${b.palette.primary} 72%)`,
              }}
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-3xl leading-none">{b.index}</span>
                <span className="text-right text-[10px] font-semibold uppercase tracking-[0.2em] opacity-80">
                  {b.filters.join(" · ")}
                </span>
              </div>

              <div className="relative mx-auto my-2 h-72 w-56 transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:rotate-3 group-hover:scale-105">
                <Image
                  src={b.image}
                  alt={b.name}
                  fill
                  sizes="224px"
                  className="object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.4)]"
                />
              </div>

              <h3 className="font-serif text-3xl italic leading-tight">{b.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] opacity-80">{b.category}</p>
              <p className="mt-3 line-clamp-2 text-sm opacity-90">{b.description}</p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="font-display text-2xl tracking-wide">
                  {fmt(unitPrice(b, DEFAULT_CONFIG))}
                  <span className="ml-1 text-[10px] tracking-widest opacity-70">MEDIUM</span>
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => customize(b.id)}
                    className="flex items-center gap-1.5 rounded-full border border-current px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition hover:bg-white/15"
                  >
                    <SlidersHorizontal size={13} /> Customize
                  </button>
                  <button
                    onClick={() => addQuick(b.id)}
                    aria-label={`Add ${b.name} to bag`}
                    className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition hover:scale-105 active:scale-95"
                    style={{ background: b.ink, color: b.palette.primary }}
                  >
                    <Plus size={13} strokeWidth={3} /> Add
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
