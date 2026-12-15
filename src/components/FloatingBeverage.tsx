"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { BEVERAGES } from "@/data/beverages";

type Props = { index: number; dir: 1 | -1; dragRef: React.RefObject<HTMLDivElement | null> };

/** Centerpiece cup: all six are stacked, the active one swings in while the old one swings out. */
export default function FloatingBeverage({ index, dir, dragRef }: Props) {
  const cups = useRef<(HTMLDivElement | null)[]>([]);
  const floatRef = useRef<HTMLDivElement>(null);
  const prev = useRef(index);
  const first = useRef(true);
  const [initial] = useState(index);

  useLayoutEffect(() => {
    const dist = () => window.innerWidth * 0.32;
    cups.current.forEach((el, i) => {
      if (!el) return;
      if (first.current) {
        gsap.set(el, { autoAlpha: i === index ? 1 : 0 });
        return;
      }
      if (i === index) {
        gsap.fromTo(
          el,
          { x: dir * dist(), rotation: dir * 16, scale: 0.8, autoAlpha: 0 },
          { x: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 1.1, ease: "power3.out" },
        );
      } else if (i === prev.current) {
        gsap.to(el, {
          x: -dir * dist(),
          rotation: -dir * 16,
          scale: 0.8,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.in",
        });
      }
    });
    first.current = false;
    prev.current = index;
  }, [index, dir]);

  // Continuous levitation.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.to(floatRef.current, {
      y: -14,
      rotation: 1.8,
      duration: 3.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <div
      ref={dragRef}
      className="pointer-events-none relative z-10 mx-auto aspect-[3/4] h-[248px] w-auto shrink-0 sm:h-[288px] md:absolute md:left-1/2 md:top-[50%] md:mx-0 md:h-[min(54vh,500px)] md:w-auto md:-translate-x-1/2 md:-translate-y-1/2 lg:h-[min(62vh,640px)] lg:scale-110"
    >
      <div ref={floatRef} className="relative h-full w-full">
        {BEVERAGES.map((b, i) => (
          <div
            key={b.id}
            ref={(el) => {
              cups.current[i] = el;
            }}
            className="absolute inset-0"
            style={{ opacity: i === initial ? 1 : 0, visibility: i === initial ? "visible" : "hidden" }}
          >
            <Image
              src={b.image}
              alt={`${b.name} — ${b.category}`}
              fill
              priority={i === initial}
              sizes="(max-width: 768px) 240px, 460px"
              draggable={false}
              className="select-none object-contain md:drop-shadow-[0_32px_36px_rgba(0,0,0,0.42)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
