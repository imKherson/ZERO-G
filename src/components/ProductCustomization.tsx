"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Check, Minus, Plus, X } from "lucide-react";
import {
  EXTRAS,
  ICE_LEVELS,
  MILKS,
  SIZES,
  SWEETNESS_LEVELS,
  TEA_BASES,
  DEFAULT_CONFIG,
  extraLabel,
  fmt,
  unitPrice,
  type Beverage,
  type DrinkConfig,
} from "@/data/beverages";
import { useApp } from "./AppProvider";

type Props = { mobileOpen: boolean; onClose: () => void };

/**
 * Glassmorphism "Make it yours" panel.
 * - >= md (768px+): side-by-side right column card (w-[320px] at md, w-[356px] at lg), z-20.
 * - < md (< 768px): high-z-index (z-[65]) bottom-sheet modal with opaque/frosted dark
 *   backdrop and bg-[#142419]/95 backdrop-blur-2xl surface so underlying hero text never bleeds through.
 *
 * NOTE: No CSS transform is applied to an ancestor of the fixed mobile modal so
 * `position: fixed` always anchors cleanly to the viewport.
 */
export default function ProductCustomization(props: Props) {
  const { active } = useApp();
  return (
    <div className="hero-fade">
      <Panel key={active.id} beverage={active} {...props} />
    </div>
  );
}

function Group({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1 flex w-full items-baseline justify-between text-[10px] font-semibold uppercase tracking-[0.22em] opacity-75">
        <span>{title}</span>
        {note && <span className="tracking-normal opacity-80">{note}</span>}
      </legend>
      {children}
    </fieldset>
  );
}

function Panel({ beverage, mobileOpen, onClose }: Props & { beverage: Beverage }) {
  const { addToBag, openBag } = useApp();
  const [config, setConfig] = useState<DrinkConfig>(DEFAULT_CONFIG);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  // Use a luminous light accent on the dark card surface for all 6 drinks (including Mango).
  const cardInk = beverage.id === "mango" ? beverage.palette.accent : beverage.ink;
  const activeText = beverage.id === "mango" ? "#3A1F00" : beverage.palette.primary;
  const unit = unitPrice(beverage, config);
  const total = Math.round(unit * qty * 100) / 100;

  useEffect(() => {
    if (!justAdded) return;
    const t = setTimeout(() => setJustAdded(false), 1400);
    return () => clearTimeout(t);
  }, [justAdded]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, onClose]);

  const set = <K extends keyof DrinkConfig>(k: K, v: DrinkConfig[K]) =>
    setConfig((c) => ({ ...c, [k]: v }));

  const toggleExtra = (id: DrinkConfig["extras"][number]) =>
    setConfig((c) => ({
      ...c,
      extras: c.extras.includes(id) ? c.extras.filter((e) => e !== id) : [...c.extras, id],
    }));

  const chip = (selected: boolean) =>
    `rounded-full border px-2.5 py-1 text-[11px] lg:text-xs font-medium leading-tight transition-all duration-200 whitespace-nowrap ${
      selected
        ? "border-transparent shadow-md"
        : "border-white/25 hover:border-white/60"
    }`;
  const chipStyle = (selected: boolean) =>
    selected ? { background: cardInk, color: activeText } : { color: cardInk };

  const submit = () => {
    addToBag(beverage.id, config, qty);
    setJustAdded(true);
    onClose();
    openBag();
  };

  return (
    <>
      {/* Mobile (< 768px) dimmed backdrop above hero content & navbar */}
      <div
        onClick={onClose}
        aria-hidden
        className={`fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Desktop (>= 768px) right-column safe container; static/untransformed on mobile so fixed modal works */}
      <div className="pointer-events-none md:absolute md:inset-y-0 md:right-5 md:z-20 md:flex md:items-center md:pt-20 md:pb-24 lg:right-8 xl:right-12">
        <aside
          data-lenis-prevent
          aria-label="Customize your drink"
          className={`no-scrollbar flex flex-col justify-between overflow-y-auto shadow-2xl transition-transform duration-300 ease-out
            fixed inset-x-0 bottom-0 z-[65] max-h-[88svh] rounded-t-3xl border-t border-white/20 bg-[#142419]/95 p-6 backdrop-blur-2xl
            ${mobileOpen ? "pointer-events-auto translate-y-0" : "pointer-events-none translate-y-full"}
            md:pointer-events-auto md:static md:z-20 md:max-h-full md:min-h-[460px] md:w-[320px] md:translate-y-0 md:rounded-3xl md:border md:border-white/15 md:bg-black/40 md:p-4 md:backdrop-blur-xl lg:w-[356px]`}
          style={{ color: cardInk }}
        >
          {/* Mobile drag handle indicator */}
          <div className="mx-auto mb-3 h-1 w-10 shrink-0 rounded-full bg-white/25 md:hidden" aria-hidden />

          <div className="mb-3 flex items-center justify-between md:mb-2">
            <div>
              <h2 className="font-display text-xl tracking-wide">MAKE IT YOURS</h2>
              <p className="text-xs opacity-75 md:hidden">
                {beverage.name} · Base {fmt(beverage.basePrice)}
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close customization"
              className="rounded-full border border-white/20 p-1.5 hover:bg-white/15 md:hidden"
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between space-y-3.5 md:space-y-2.5">
            <Group title="Size">
              <div className="flex flex-wrap gap-1.5">
                {SIZES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={config.size === s.id}
                    onClick={() => set("size", s.id)}
                    className={chip(config.size === s.id)}
                    style={chipStyle(config.size === s.id)}
                  >
                    {s.label}
                    <span className="ml-1 text-[10px] opacity-75">+{fmt(s.price)}</span>
                  </button>
                ))}
              </div>
            </Group>

            <div className="md:min-h-[76px]">
              {beverage.supportsMilk ? (
                <Group title="Milk">
                  <div className="flex flex-wrap gap-1.5">
                    {MILKS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        aria-pressed={config.milk === m.id}
                        onClick={() => set("milk", m.id)}
                        className={chip(config.milk === m.id)}
                        style={chipStyle(config.milk === m.id)}
                      >
                        {m.label}
                        {m.price > 0 && <span className="ml-1 text-[10px] opacity-75">+{fmt(m.price)}</span>}
                      </button>
                    ))}
                  </div>
                </Group>
              ) : (
                <Group title="Tea / Base">
                  <div className="flex flex-wrap gap-1.5">
                    {TEA_BASES.map((t) => {
                      const activeBase = (config.teaBase ?? "jasmine") === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          aria-pressed={activeBase}
                          onClick={() => set("teaBase", t.id)}
                          className={chip(activeBase)}
                          style={chipStyle(activeBase)}
                        >
                          {t.label}
                          {t.price > 0 && <span className="ml-1 text-[10px] opacity-75">+{fmt(t.price)}</span>}
                        </button>
                      );
                    })}
                  </div>
                </Group>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 md:gap-2">
              <Group title="Ice">
                <div className="flex flex-wrap gap-1">
                  {ICE_LEVELS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      aria-pressed={config.ice === l.id}
                      onClick={() => set("ice", l.id)}
                      className={chip(config.ice === l.id)}
                      style={chipStyle(config.ice === l.id)}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </Group>
              <Group title="Sweetness">
                <div className="flex flex-wrap gap-1">
                  {SWEETNESS_LEVELS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      aria-pressed={config.sweetness === l.id}
                      onClick={() => set("sweetness", l.id)}
                      className={chip(config.sweetness === l.id)}
                      style={chipStyle(config.sweetness === l.id)}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </Group>
            </div>

            <Group title="Extras">
              <div className="flex flex-col gap-1.5 md:gap-1">
                {EXTRAS.map((e) => {
                  const on = config.extras.includes(e.id);
                  return (
                    <label
                      key={e.id}
                      className="flex cursor-pointer items-center justify-between rounded-xl border border-white/15 px-3 py-2 text-xs transition hover:border-white/50 md:px-2.5 md:py-1.5"
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => toggleExtra(e.id)}
                          className="peer sr-only"
                        />
                        <span
                          className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border transition peer-focus-visible:ring-2 peer-focus-visible:ring-white"
                          style={{
                            borderColor: cardInk,
                            background: on ? cardInk : "transparent",
                            color: activeText,
                          }}
                        >
                          {on && <Check size={11} strokeWidth={3} />}
                        </span>
                        <span className="truncate">{extraLabel(e.id, beverage)}</span>
                      </span>
                      <span className="ml-2 shrink-0 opacity-75">+{fmt(e.price)}</span>
                    </label>
                  );
                })}
              </div>
            </Group>

            <div className="flex items-center gap-2.5 pt-1">
              <div
                className="flex shrink-0 items-center rounded-full border border-white/25"
                role="group"
                aria-label="Quantity"
              >
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="rounded-full p-2 hover:bg-white/15"
                >
                  <Minus size={13} />
                </button>
                <span className="w-5 text-center text-xs font-semibold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="rounded-full p-2 hover:bg-white/15"
                >
                  <Plus size={13} />
                </button>
              </div>
              <button
                type="button"
                onClick={submit}
                className="flex-1 whitespace-nowrap rounded-full px-3.5 py-2.5 text-[11px] font-bold tracking-wider transition hover:scale-[1.02] active:scale-95 lg:px-4 lg:text-xs"
                style={{ background: cardInk, color: activeText }}
              >
                {justAdded ? "ADDED ✓" : `ADD TO BAG — ${fmt(total)}`}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
