"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import {
  MILKS,
  SIZES,
  TEA_BASES,
  extraLabel,
  fmt,
  getBeverage,
  unitPrice,
} from "@/data/beverages";
import { useApp } from "./AppProvider";

type Stage = "bag" | "processing" | "done";

export default function ShoppingBagDrawer() {
  const { bag, bagCount, bagSubtotal, drawerOpen, closeBag, changeQty, removeItem, clearBag, scrollToId } =
    useApp();
  const [stage, setStage] = useState<Stage>("bag");
  const [orderNo, setOrderNo] = useState("");
  const [paid, setPaid] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!drawerOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeBag();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, closeBag]);

  // Return to the bag view next time it opens after a finished order.
  useEffect(() => {
    if (!drawerOpen && stage === "done") {
      const t = setTimeout(() => setStage("bag"), 500);
      return () => clearTimeout(t);
    }
  }, [drawerOpen, stage]);

  const checkout = () => {
    setPaid(bagSubtotal);
    setStage("processing");
    timer.current = setTimeout(() => {
      setOrderNo(`ZG-${Math.floor(10000 + Math.random() * 90000)}`);
      clearBag();
      setStage("done");
    }, 1600);
  };

  return (
    <>
      <div
        onClick={closeBag}
        aria-hidden
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-[440px] flex-col bg-[#14110e] text-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <h2 className="font-display flex items-center gap-3 text-2xl tracking-wide">
            <ShoppingBag size={22} /> YOUR BAG
            {bagCount > 0 && stage === "bag" && (
              <span className="text-sm text-white/50">({bagCount})</span>
            )}
          </h2>
          <button ref={closeRef} onClick={closeBag} aria-label="Close bag" className="rounded-full p-2 hover:bg-white/10">
            <X size={20} />
          </button>
        </header>

        {stage === "processing" && (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 text-white/70">
            <div className="h-10 w-10 rounded-full border-2 border-white/20 border-t-white" style={{ animation: "spin 0.8s linear infinite" }} />
            <p className="text-sm tracking-widest">PLACING YOUR ORDER…</p>
          </div>
        )}

        {stage === "done" && (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <CheckCircle2 size={56} className="text-[#8EA85D]" />
            <h3 className="font-display text-4xl tracking-wide">ORDER CONFIRMED</h3>
            <p className="text-white/70">
              Order <strong className="text-white">{orderNo}</strong> · {fmt(paid)}
            </p>
            <p className="max-w-xs text-sm text-white/50">
              Your drinks are being prepared in suspension. This is a simulated checkout — nothing was charged.
            </p>
            <button
              onClick={() => {
                closeBag();
                scrollToId("our-drinks");
              }}
              className="mt-4 rounded-full bg-white px-8 py-3 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:scale-105"
            >
              Keep Exploring
            </button>
          </div>
        )}

        {stage === "bag" && (
          <>
            {bag.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center text-white/60">
                <ShoppingBag size={44} strokeWidth={1.2} />
                <p className="font-display text-3xl text-white">YOUR BAG IS EMPTY</p>
                <p className="text-sm">Pick a universe and make it yours.</p>
                <button
                  onClick={() => {
                    closeBag();
                    scrollToId("menu");
                  }}
                  className="rounded-full border border-white/30 px-6 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <ul data-lenis-prevent className="flex-1 divide-y divide-white/10 overflow-y-auto px-6">
                {bag.map((item) => {
                  const b = getBeverage(item.beverageId);
                  const c = item.config;
                  const unit = unitPrice(b, c);
                  const size = SIZES.find((s) => s.id === c.size)!.label;
                  const milk = MILKS.find((m) => m.id === c.milk)!.label;
                  const teaBase = TEA_BASES.find((t) => t.id === (c.teaBase ?? "jasmine"))!.label;
                  const details = [
                    size,
                    b.supportsMilk ? `${milk} milk` : `${teaBase} base`,
                    `${c.ice[0].toUpperCase()}${c.ice.slice(1)} ice`,
                    `${c.sweetness}% sweet`,
                    ...c.extras.map((e) => extraLabel(e, b)),
                  ].filter(Boolean);
                  return (
                    <li key={item.key} className="flex gap-4 py-5">
                      <div
                        className="relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl"
                        style={{ background: `radial-gradient(circle, ${b.palette.secondary}, ${b.palette.primary})` }}
                      >
                        <Image src={b.image} alt={b.name} fill sizes="80px" className="object-contain p-1" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-lg italic leading-tight">{b.name}</h3>
                          <button
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${b.name}`}
                            className="rounded-full p-1.5 text-white/50 transition hover:bg-white/10 hover:text-white"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-white/55">{details.join(" · ")}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-white/20">
                            <button
                              onClick={() => changeQty(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="rounded-full p-2 hover:bg-white/10"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-6 text-center text-sm tabular-nums">{item.qty}</span>
                            <button
                              onClick={() => changeQty(item.key, 1)}
                              aria-label="Increase quantity"
                              className="rounded-full p-2 hover:bg-white/10"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <span className="font-semibold tabular-nums">{fmt(unit * item.qty)}</span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {bag.length > 0 && (
              <footer className="border-t border-white/10 px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.25em] text-white/60">Subtotal</span>
                  <span className="font-display text-3xl tabular-nums">{fmt(bagSubtotal)}</span>
                </div>
                <p className="mt-1 text-xs text-white/40">Taxes calculated at pickup.</p>
                <button
                  onClick={checkout}
                  className="mt-4 w-full rounded-full bg-white py-3.5 text-xs font-bold uppercase tracking-[0.25em] text-black transition hover:scale-[1.02] active:scale-95"
                >
                  Checkout
                </button>
              </footer>
            )}
          </>
        )}
      </aside>
    </>
  );
}
