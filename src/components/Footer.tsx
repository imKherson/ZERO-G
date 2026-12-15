"use client";

import { useApp } from "./AppProvider";

const NAV = [
  { label: "Home", target: "home" },
  { label: "Our Drinks", target: "our-drinks" },
  { label: "Menu", target: "menu" },
  { label: "Our Story", target: "our-story" },
];

export default function Footer() {
  const { scrollToId } = useApp();
  return (
    <footer className="bg-[#080706] px-5 py-14 text-white/70 sm:px-8 xl:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-5xl tracking-[0.1em] text-white">ZERO-G</p>
          <p className="mt-2 text-xs tracking-[0.4em]">EVERY SIP, A DIFFERENT WORLD</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em]">
            {NAV.map((n) => (
              <li key={n.label}>
                <button onClick={() => scrollToId(n.target)} className="transition hover:text-white">
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1400px] flex-col gap-2 border-t border-white/10 pt-6 text-[11px] tracking-wider text-white/40 sm:flex-row sm:justify-between">
        <p>© 2026 ZERO-G Beverage Studio. All rights reserved.</p>
        <p>A concept storefront — checkout is simulated.</p>
      </div>
    </footer>
  );
}
