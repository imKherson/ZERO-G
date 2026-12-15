"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { BEVERAGES } from "@/data/beverages";

type Props = { index: number; dir: 1 | -1 };

export default function FloatingBeverage({ index, dir }: Props) {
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

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.to(floatRef.current, {
      y: -12,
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
    <div className="pointer-events-none relative z-10 aspect-[3/4] h-[250px] w-auto shrink-0 sm:h-[290px] md:absolute md:left-1/2 md:top-1/2 md:h-[min(54vh,500px)] md:-translate-x-1/2 md:-translate-y-1/2 lg:h-[min(62vh,640px)] lg:scale-110">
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
              sizes="(max-width: 1024px) 70vw, 480px"
              draggable={false}
              className="select-none object-contain drop-shadow-[0_40px_45px_rgba(0,0,0,0.45)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}