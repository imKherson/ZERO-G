"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BEVERAGES } from "@/data/beverages";

type Props = { index: number; dir: 1 | -1 };

export default function FlavourTypography({ index, dir }: Props) {
  const words = useRef<(HTMLDivElement | null)[]>([]);
  const prev = useRef(index);
  const first = useRef(true);
  const [initial] = useState(index);

  useLayoutEffect(() => {
    const shift = () => window.innerWidth * 0.45;
    words.current.forEach((el, i) => {
      if (!el) return;
      if (first.current) {
        gsap.set(el, { x: 0, autoAlpha: i === index ? 1 : 0 });
        return;
      }
      if (i === index) {
        gsap.fromTo(
          el,
          { x: dir * shift(), autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 1.3, ease: "power3.out" },
        );
      } else if (i === prev.current) {
        gsap.to(el, { x: -dir * shift(), autoAlpha: 0, duration: 0.9, ease: "power3.in" });
      }
    });
    first.current = false;
    prev.current = index;
  }, [index, dir]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden opacity-15 md:-translate-y-[4%]"
    >
      {BEVERAGES.map((b, i) => (
        <div
          key={b.id}
          ref={(el) => {
            words.current[i] = el;
          }}
          className="font-display select-none whitespace-nowrap text-center uppercase leading-none"
          style={{
            position: "absolute",
            fontSize: `clamp(4.5rem, ${Math.min(22, 130 / b.word.length)}vw, 22rem)`,
            color: b.palette.accent,
            opacity: i === initial ? 1 : 0,
            visibility: i === initial ? "visible" : "hidden",
          }}
        >
          {b.word}
        </div>
      ))}
    </div>
  );
}