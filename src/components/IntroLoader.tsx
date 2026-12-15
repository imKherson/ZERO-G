"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useApp } from "./AppProvider";

const LOGO = "ZERO-G".split("");

/**
 * Cinematic opening (~1.8s) on initial page load AND reusable fast (~0.8s)
 * ZERO-G transition curtain whenever the user navigates via Navbar links.
 */
export default function IntroLoader() {
  const { finishIntro, navTransition, scrollToId, completeNavTransition } = useApp();
  const root = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [initialGone, setInitialGone] = useState(false);

  // Initial cinematic opening (~1.8s)
  useEffect(() => {
    if (initialGone) return;
    const ctx = gsap.context(() => {
      gsap.set(root.current, { yPercent: 0 });
      gsap.set(".intro-letter", { yPercent: 110 });
      gsap.set(".intro-line", { scaleX: 0 });
      gsap.set(".intro-tag", { opacity: 0, y: 12 });

      const tl = gsap.timeline({
        onComplete: () => setInitialGone(true),
      });
      tl.to(".intro-letter", {
        yPercent: 0,
        duration: 0.6,
        ease: "power4.out",
        stagger: 0.06,
      })
        .to(".intro-tag", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.35)
        .fromTo(
          ".intro-line",
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: "power2.inOut" },
          0.15,
        )
        .addLabel("exit", 1.2)
        .call(finishIntro, undefined, 1.35)
        .to(root.current, { yPercent: -100, duration: 0.6, ease: "power4.inOut" }, "exit");
      tlRef.current = tl;
    }, root);
    return () => ctx.revert();
  }, [finishIntro, initialGone]);

  // Fast (~0.8s) navigation transition triggered by Navbar links
  useLayoutEffect(() => {
    if (!navTransition) return;
    const { target } = navTransition;
    if (!initialGone) {
      // If clicked while initial intro is still active, jump immediately and clear state
      scrollToId(target, true);
      completeNavTransition();
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(root.current, { yPercent: 100 });
      gsap.set(".intro-letter", { yPercent: 110 });
      gsap.set(".intro-line", { scaleX: 0 });
      gsap.set(".intro-tag", { opacity: 0, y: 10 });

      const tl = gsap.timeline({
        onComplete: () => completeNavTransition(),
      });

      // Sweep curtain in (0 -> 0.28s) + animate ZERO-G branding
      tl.to(root.current, {
        yPercent: 0,
        duration: 0.28,
        ease: "power3.inOut",
      })
        .to(
          ".intro-letter",
          {
            yPercent: 0,
            duration: 0.26,
            ease: "power3.out",
            stagger: 0.025,
          },
          0.08,
        )
        .to(
          ".intro-line",
          { scaleX: 1, duration: 0.32, ease: "power2.out" },
          0.1,
        )
        .to(
          ".intro-tag",
          { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" },
          0.14,
        )
        // At peak (~400ms), scroll/navigate cleanly while screen is covered
        .call(() => scrollToId(target, true), undefined, 0.4)
        // Lift curtain away (0.48s -> 0.8s) to reveal target section cleanly
        .to(
          root.current,
          {
            yPercent: -100,
            duration: 0.32,
            ease: "power4.inOut",
          },
          0.48,
        );
      tlRef.current = tl;
    }, root);

    return () => ctx.revert();
  }, [navTransition, initialGone, scrollToId, completeNavTransition]);

  const visible = !initialGone || Boolean(navTransition);
  if (!visible) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#294D32] text-[#E3EBCB] will-change-transform"
      role="status"
      aria-label="ZERO-G transition"
    >
      <h1 className="font-display flex overflow-hidden text-[clamp(4rem,16vw,12rem)] leading-[1.05] tracking-wide">
        {LOGO.map((ch, i) => (
          <span key={i} className="intro-letter inline-block">
            {ch}
          </span>
        ))}
      </h1>
      <div className="intro-line mt-2 h-px w-[min(60vw,420px)] origin-left bg-[#E3EBCB]/70" />
      <p className="intro-tag mt-5 text-[11px] tracking-[0.5em] sm:text-sm">
        EVERY SIP, A DIFFERENT WORLD
      </p>
      {!initialGone && (
        <button
          onClick={() => tlRef.current?.seek("exit")}
          className="absolute right-6 top-6 rounded-full border border-[#E3EBCB]/40 px-4 py-2 text-xs tracking-widest transition hover:bg-[#E3EBCB] hover:text-[#294D32]"
        >
          Skip Intro
        </button>
      )}
    </div>
  );
}
