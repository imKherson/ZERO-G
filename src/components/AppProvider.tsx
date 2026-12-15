"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  BEVERAGES,
  DEFAULT_CONFIG,
  getBeverage,
  unitPrice,
  type Beverage,
  type BeverageId,
  type DrinkConfig,
} from "@/data/beverages";

gsap.registerPlugin(ScrollTrigger);

export type BagItem = {
  key: string;
  beverageId: BeverageId;
  config: DrinkConfig;
  qty: number;
};

type Slide = { index: number; dir: 1 | -1 };

type NavTransition = { id: number; target: string } | null;

type AppContextValue = {
  slide: Slide;
  active: Beverage;
  goTo: (index: number, dir?: 1 | -1) => void;
  next: () => void;
  prev: () => void;
  customize: (id: BeverageId) => void;
  scrollToId: (id: string, immediate?: boolean) => void;
  navigateWithTransition: (id: string) => void;
  navTransition: NavTransition;
  completeNavTransition: () => void;

  introDone: boolean;
  finishIntro: () => void;

  bag: BagItem[];
  bagCount: number;
  bagSubtotal: number;
  addToBag: (id: BeverageId, config: DrinkConfig, qty: number) => void;
  addQuick: (id: BeverageId) => void;
  changeQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearBag: () => void;
  drawerOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}

const STORAGE_KEY = "zero-g:bag:v1";
const N = BEVERAGES.length;
const wrap = (i: number) => ((i % N) + N) % N;

const configKey = (id: BeverageId, c: DrinkConfig) =>
  [
    id,
    c.size,
    c.milk,
    c.teaBase ?? "jasmine",
    c.ice,
    c.sweetness,
    [...c.extras].sort().join("+"),
  ].join("|");

export function AppProvider({ children }: { children: ReactNode }) {
  const [slide, setSlide] = useState<Slide>({ index: 0, dir: 1 });
  const [introDone, setIntroDone] = useState(false);
  const [navTransition, setNavTransition] = useState<NavTransition>(null);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [bagLoaded, setBagLoaded] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const introRef = useRef(false);
  const drawerRef = useRef(false);
  const navIdRef = useRef(0);

  /* ----------------------------- Lenis ----------------------------- */
  useEffect(() => {
    // Use native hardware-accelerated scrolling on touch/mobile devices.
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    // Scroll is locked until the intro finishes.
    if (!introRef.current) lenis.stop();
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const syncScrollLock = useCallback(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      if (!introRef.current || drawerRef.current) lenis.stop();
      else lenis.start();
    } else {
      document.documentElement.style.overflow = drawerRef.current ? "hidden" : "";
    }
  }, []);

  const finishIntro = useCallback(() => {
    introRef.current = true;
    setIntroDone(true);
    syncScrollLock();
  }, [syncScrollLock]);

  /* ---------------------------- Carousel --------------------------- */
  const goTo = useCallback((index: number, dir?: 1 | -1) => {
    setSlide((s) => {
      const target = wrap(index);
      if (target === s.index) return s;
      return { index: target, dir: dir ?? (target > s.index ? 1 : -1) };
    });
  }, []);
  const next = useCallback(
    () => setSlide((s) => ({ index: wrap(s.index + 1), dir: 1 })),
    [],
  );
  const prev = useCallback(
    () => setSlide((s) => ({ index: wrap(s.index - 1), dir: -1 })),
    [],
  );

  const scrollToId = useCallback((id: string, immediate = false) => {
    const lenis = lenisRef.current;
    if (id === "home") {
      if (lenis) lenis.scrollTo(0, immediate ? { immediate: true } : { duration: 1.4 });
      else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, immediate ? { immediate: true } : { duration: 1.4 });
    else el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }, []);

  const navigateWithTransition = useCallback((id: string) => {
    navIdRef.current += 1;
    setNavTransition({ id: navIdRef.current, target: id });
  }, []);

  const completeNavTransition = useCallback(() => {
    setNavTransition(null);
  }, []);

  const customize = useCallback(
    (id: BeverageId) => {
      const idx = BEVERAGES.findIndex((b) => b.id === id);
      goTo(idx);
      scrollToId("our-drinks");
    },
    [goTo, scrollToId],
  );

  /* ------------------------------ Bag ------------------------------ */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as BagItem[];
        if (Array.isArray(parsed)) {
          // Hydrating from localStorage must happen after mount to match the server render.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setBag(parsed.filter((i) => BEVERAGES.some((b) => b.id === i.beverageId)));
        }
      }
    } catch {
      /* corrupted storage - start with an empty bag */
    }
    setBagLoaded(true);
  }, []);

  useEffect(() => {
    if (!bagLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      /* storage unavailable */
    }
  }, [bag, bagLoaded]);

  const addToBag = useCallback(
    (id: BeverageId, config: DrinkConfig, qty: number) => {
      const key = configKey(id, config);
      setBag((items) => {
        const existing = items.find((i) => i.key === key);
        if (existing) {
          return items.map((i) =>
            i.key === key ? { ...i, qty: Math.min(99, i.qty + qty) } : i,
          );
        }
        return [...items, { key, beverageId: id, config, qty }];
      });
    },
    [],
  );

  const addQuick = useCallback(
    (id: BeverageId) => {
      addToBag(id, DEFAULT_CONFIG, 1);
      drawerRef.current = true;
      setDrawerOpen(true);
      syncScrollLock();
    },
    [addToBag, syncScrollLock],
  );

  const changeQty = useCallback((key: string, delta: number) => {
    setBag((items) =>
      items
        .map((i) => (i.key === key ? { ...i, qty: Math.min(99, i.qty + delta) } : i))
        .filter((i) => i.qty > 0),
    );
  }, []);
  const removeItem = useCallback(
    (key: string) => setBag((items) => items.filter((i) => i.key !== key)),
    [],
  );
  const clearBag = useCallback(() => setBag([]), []);

  const openBag = useCallback(() => {
    drawerRef.current = true;
    setDrawerOpen(true);
    syncScrollLock();
  }, [syncScrollLock]);
  const closeBag = useCallback(() => {
    drawerRef.current = false;
    setDrawerOpen(false);
    syncScrollLock();
  }, [syncScrollLock]);

  const bagCount = bag.reduce((n, i) => n + i.qty, 0);
  const bagSubtotal =
    Math.round(
      bag.reduce(
        (sum, i) => sum + unitPrice(getBeverage(i.beverageId), i.config) * i.qty,
        0,
      ) * 100,
    ) / 100;

  const value = useMemo<AppContextValue>(
    () => ({
      slide,
      active: BEVERAGES[slide.index],
      goTo,
      next,
      prev,
      customize,
      scrollToId,
      navigateWithTransition,
      navTransition,
      completeNavTransition,
      introDone,
      finishIntro,
      bag,
      bagCount,
      bagSubtotal,
      addToBag,
      addQuick,
      changeQty,
      removeItem,
      clearBag,
      drawerOpen,
      openBag,
      closeBag,
    }),
    [
      slide,
      goTo,
      next,
      prev,
      customize,
      scrollToId,
      navigateWithTransition,
      navTransition,
      completeNavTransition,
      introDone,
      finishIntro,
      bag,
      bagCount,
      bagSubtotal,
      addToBag,
      addQuick,
      changeQty,
      removeItem,
      clearBag,
      drawerOpen,
      openBag,
      closeBag,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
