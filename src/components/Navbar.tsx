"use client";

import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useApp } from "./AppProvider";

const LINKS = [
  { label: "Home", target: "home" },
  { label: "Our Drinks", target: "our-drinks" },
  { label: "Menu", target: "menu" },
  { label: "Our Story", target: "our-story" },
];

export default function Navbar() {
  const { active, bagCount, openBag, navigateWithTransition } = useApp();
  // home: over the landing screen · drinks: over the carousel · dark: below the hero
  const [mode, setMode] = useState<"home" | "drinks" | "dark">("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const drinks = document.getElementById("our-drinks");
      if (!drinks) return;
      const y = window.scrollY + 72;
      const top = drinks.offsetTop;
      setMode(y < top ? "home" : y < top + drinks.offsetHeight ? "drinks" : "dark");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrolled = mode === "dark";
  const color = open ? "#f5efe6" : mode === "drinks" ? active.ink : "#f5efe6";
  const go = (t: string) => {
    setOpen(false);
    navigateWithTransition(t);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-500 ${
        open
          ? "bg-[#0d0b09]/95 backdrop-blur-xl"
          : scrolled
            ? "bg-[#0d0b09]/80 backdrop-blur-lg"
            : "bg-transparent"
      }`}
      style={{ color }}
    >
      <nav
        className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between px-5 sm:px-8 md:h-[72px] xl:px-12"
        aria-label="Main"
      >
        <button
          type="button"
          onClick={() => go("home")}
          className="font-display shrink-0 pl-12 text-2xl tracking-[0.12em] md:pl-0"
          aria-label="ZERO-G home"
        >
          ZERO-G
        </button>

        <ul className="hidden items-center md:flex md:gap-5 lg:gap-9">
          {LINKS.map((l) => (
            <li key={l.label}>
              <button
                type="button"
                onClick={() => go(l.target)}
                className="group relative whitespace-nowrap text-xs font-medium uppercase tracking-[0.18em] lg:tracking-[0.2em]"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={openBag}
            aria-label={`Open shopping bag, ${bagCount} items`}
            className="relative rounded-full p-2 transition hover:bg-white/10"
          >
            <ShoppingBag size={21} />
            {bagCount > 0 && (
              <span
                key={bagCount}
                className="animate-pop absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold"
                style={{
                  background: color,
                  color: !open && mode === "drinks" ? active.palette.primary : "#0d0b09",
                }}
              >
                {bagCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => go("menu")}
            className="hidden whitespace-nowrap rounded-full border border-current px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition hover:bg-white hover:text-black md:inline-flex lg:px-5 lg:tracking-[0.2em]"
          >
            Order Now
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-full p-2 transition hover:bg-white/10 md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-b border-white/10 bg-[#0d0b09]/95 px-6 pb-6 pt-2 text-[#f5efe6] shadow-2xl backdrop-blur-sm md:hidden">
          {[...LINKS, { label: "Order Now", target: "menu" }].map((l) => (
            <li key={l.label}>
              <button
                type="button"
                onClick={() => go(l.target)}
                className="font-display w-full py-2 text-left text-2xl tracking-wide transition hover:opacity-75"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
