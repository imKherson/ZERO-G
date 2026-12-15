"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BEVERAGES } from "@/data/beverages";

type Props = { index: number; dir: 1 | -1; dragRef: React.RefObject<HTMLDivElement | null> };

/** Oversized condensed words behind the cup; they slide slower than the cup for parallax. */
export default function FlavourTypography({ index, dir, dragRef }: Props) {
  const words = useRef<(HTMLDivElement | null)[]>([]);
  const prev = useRef(index);
  const first = useRef(true);
  const [initial] = useState(index);

  useLayoutEffect(() => {
    const shift = () => window.innerWidth * 0.45;
    words.current.forEach((el, i) => {
      if (!el) return;
      if (first.current) {
        gsap.set(el, { autoAlpha: i === index ? 1 : 0, xPercent: -50, yPercent: -50 });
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
    <div ref={dragRef} aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-15">
      {BEVERAGES.map((b, i) => (
        <div
          key={b.id}
          ref={(el) => {
            words.current[i] = el;
          }}
          className="font-display absolute left-1/2 top-1/2 select-none whitespace-nowrap uppercase leading-none md:top-[46%]"
          style={{
            fontSize: `${Math.min(26, 150 / b.word.length)}vw`,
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
