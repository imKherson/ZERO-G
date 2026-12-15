"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const PILLARS = [
  { n: "01", t: "Weightless Flavour", d: "Every recipe is built to feel light, clean and effortlessly balanced — flavour with nothing holding it down." },
  { n: "02", t: "Six Universes", d: "Matcha, caramel, strawberry, mango, berry and mocha — each with its own palette, mood and orbit." },
  { n: "03", t: "Made Your Way", d: "Size it, sweeten it, swap the milk. Gravity is optional; preferences are not." },
];

const WORDS = ["MATCHA", "CARAMEL", "STRAWBERRY", "MANGO", "BERRY", "MOCHA"];

export default function BrandStory() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".story-reveal").forEach((el) => {
        gsap.from(el, {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="our-story" ref={root} className="relative overflow-hidden bg-[#efe8da] text-[#1b1713]">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:py-36 xl:px-12">
        <p className="story-reveal text-xs tracking-[0.4em] text-[#1b1713]/55">OUR STORY</p>
        <h2 className="story-reveal font-display mt-4 max-w-5xl text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95]">
          BORN WITHOUT <span className="font-serif font-normal italic text-[#294D32]">gravity.</span>
        </h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <p className="story-reveal font-serif text-2xl leading-snug sm:text-3xl">
            ZERO-G started with one question: what would a drink taste like if nothing weighed it down?
          </p>
          <p className="story-reveal max-w-xl text-base leading-relaxed text-[#1b1713]/75">
            We craft each flavour like a small universe — ceremonial matcha whisked until it floats, espresso
            folded into golden caramel, fruit picked at the exact moment it turns sweet. Every cup is built
            in suspension: ingredients layered so they hover, swirl and settle just as you take the first sip.
            Zero gravity, full flavour.
          </p>
        </div>

        <ul className="mt-20 grid gap-10 border-t border-[#1b1713]/15 pt-10 md:grid-cols-3">
          {PILLARS.map((p) => (
            <li key={p.n} className="story-reveal">
              <span className="font-display text-5xl text-[#294D32]">{p.n}</span>
              <h3 className="mt-3 text-lg font-semibold">{p.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1b1713]/70">{p.d}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="overflow-hidden border-y border-[#1b1713]/15 bg-[#294D32] py-5 text-[#E3EBCB]" aria-hidden>
        <div className="flex w-max gap-10" style={{ animation: "marquee 28s linear infinite" }}>
          {[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => (
            <span key={i} className="font-display flex items-center gap-10 text-4xl tracking-wide">
              {w} <span className="text-2xl opacity-60">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
