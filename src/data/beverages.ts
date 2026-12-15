export type BeverageId =
  | "matcha"
  | "caramel"
  | "strawberry"
  | "mango"
  | "berry"
  | "mocha";

export type MenuFilter = "All" | "Signature" | "Coffee" | "Matcha" | "Refreshers";

export type Palette = {
  primary: string;
  secondary: string;
  accent: string;
};

export type Beverage = {
  id: BeverageId;
  index: string;
  name: string;
  category: string;
  image: string;
  word: string;
  palette: Palette;
  /** Readable UI text colour on top of the palette (defaults to accent). */
  ink: string;
  headline: string;
  description: string;
  tags: string[];
  basePrice: number;
  supportsMilk: boolean;
  particle: "bubble" | "sparkle" | "mist";
  filters: Exclude<MenuFilter, "All">[];
};

export const BEVERAGES: Beverage[] = [
  {
    id: "matcha",
    index: "01",
    name: "Matcha Ritual",
    category: "Iced Matcha Latte",
    image: "/images/matcha.webp",
    word: "MATCHA",
    palette: { primary: "#294D32", secondary: "#8EA85D", accent: "#E3EBCB" },
    ink: "#E3EBCB",
    headline: "FIND YOUR GREEN MOMENT.",
    description:
      "Earthy ceremonial matcha meets silky milk in a beautifully balanced iced creation.",
    tags: ["WHISKED MATCHA", "SILKY MILK", "OVER ICE"],
    basePrice: 6.25,
    supportsMilk: true,
    particle: "mist",
    filters: ["Signature", "Matcha"],
  },
  {
    id: "caramel",
    index: "02",
    name: "Caramel Cloud",
    category: "Iced Caramel Coffee",
    image: "/images/caramel.webp",
    word: "CARAMEL",
    palette: { primary: "#57321D", secondary: "#BC8246", accent: "#EED4AD" },
    ink: "#EED4AD",
    headline: "SWEET MEETS BOLD.",
    description:
      "Rich espresso, golden caramel, and silky cream in every indulgent sip.",
    tags: ["ESPRESSO", "GOLDEN CARAMEL", "SILKY CREAM"],
    basePrice: 6.5,
    supportsMilk: true,
    particle: "sparkle",
    filters: ["Signature", "Coffee"],
  },
  {
    id: "strawberry",
    index: "03",
    name: "Strawberry Crush",
    category: "Strawberry Cream Frappe",
    image: "/images/strawberry.webp",
    word: "STRAWBERRY",
    palette: { primary: "#B72C50", secondary: "#F19CB3", accent: "#FFE3E9" },
    ink: "#FFE3E9",
    headline: "FALL FOR THE FLAVOUR.",
    description:
      "Juicy sun-ripened strawberries blended with velvety vanilla cream.",
    tags: ["FRESH STRAWBERRY", "VANILLA CREAM", "ICE BLENDED"],
    basePrice: 6.75,
    supportsMilk: true,
    particle: "bubble",
    filters: ["Signature"],
  },
  {
    id: "mango",
    index: "04",
    name: "Tropical Escape",
    category: "Mango Passion Fruit Refresher",
    image: "/images/mango.webp",
    word: "MANGO",
    palette: { primary: "#E98B13", secondary: "#FFC443", accent: "#FFF0AF" },
    // Pale yellow on orange fails contrast, so UI copy uses a deep brown.
    ink: "#3A1F00",
    headline: "A LITTLE TASTE OF PARADISE.",
    description:
      "Sun-ripened mango and vibrant passion fruit in an ice-cold tropical escape.",
    tags: ["MANGO", "PASSION FRUIT", "ICE-COLD"],
    basePrice: 5.95,
    supportsMilk: false,
    particle: "bubble",
    filters: ["Refreshers"],
  },
  {
    id: "berry",
    index: "05",
    name: "Berry Dream",
    category: "Blueberry Lavender Cream Cooler",
    image: "/images/berry.webp",
    word: "BERRY",
    palette: { primary: "#514079", secondary: "#A28ACB", accent: "#E5D9FA" },
    ink: "#E5D9FA",
    headline: "SIP INTO SOMETHING DREAMY.",
    description:
      "A delightful combination of juicy blueberries, delicate lavender, and creamy indulgence.",
    tags: ["BLUEBERRY", "LAVENDER", "CREAM"],
    basePrice: 6.5,
    supportsMilk: true,
    particle: "sparkle",
    filters: ["Refreshers"],
  },
  {
    id: "mocha",
    index: "06",
    name: "Midnight Mocha",
    category: "Dark Chocolate Espresso Frappe",
    image: "/images/mocha.webp",
    word: "MOCHA",
    palette: { primary: "#251710", secondary: "#62402D", accent: "#B08B70" },
    ink: "#D2B49A",
    headline: "DARK. BOLD. IRRESISTIBLE.",
    description:
      "Intense espresso and rich dark chocolate blended into a decadent creation.",
    tags: ["ESPRESSO", "DARK CHOCOLATE", "BLENDED"],
    basePrice: 6.95,
    supportsMilk: true,
    particle: "mist",
    filters: ["Coffee"],
  },
];

export const MENU_FILTERS: MenuFilter[] = [
  "All",
  "Signature",
  "Coffee",
  "Matcha",
  "Refreshers",
];

/* ------------------------------------------------------------------ */
/* Customization options                                               */
/* ------------------------------------------------------------------ */

export const SIZES = [
  { id: "small", label: "Small", price: 0 },
  { id: "medium", label: "Medium", price: 0.75 },
  { id: "large", label: "Large", price: 1.5 },
] as const;

export const MILKS = [
  { id: "whole", label: "Whole", price: 0 },
  { id: "oat", label: "Oat", price: 0.75 },
  { id: "almond", label: "Almond", price: 0.75 },
  { id: "coconut", label: "Coconut", price: 0.75 },
] as const;

export const TEA_BASES = [
  { id: "jasmine", label: "Jasmine Green", price: 0 },
  { id: "oolong", label: "Oolong", price: 0.5 },
  { id: "sparkling", label: "Sparkling Water", price: 0.5 },
] as const;

export const ICE_LEVELS = [
  { id: "light", label: "Light" },
  { id: "regular", label: "Regular" },
  { id: "extra", label: "Extra" },
] as const;

export const SWEETNESS_LEVELS = [
  { id: "0", label: "0%" },
  { id: "50", label: "50%" },
  { id: "100", label: "100%" },
] as const;

export const EXTRAS = [
  { id: "foam", label: "Vanilla Cold Foam", price: 1 },
  { id: "shot", label: "Extra Shot", price: 1.25 },
  { id: "whip", label: "Whipped Cream", price: 0.75 },
] as const;

export type SizeId = (typeof SIZES)[number]["id"];
export type MilkId = (typeof MILKS)[number]["id"];
export type TeaBaseId = (typeof TEA_BASES)[number]["id"];
export type IceId = (typeof ICE_LEVELS)[number]["id"];
export type SweetId = (typeof SWEETNESS_LEVELS)[number]["id"];
export type ExtraId = (typeof EXTRAS)[number]["id"];

export type DrinkConfig = {
  size: SizeId;
  milk: MilkId;
  teaBase?: TeaBaseId;
  ice: IceId;
  sweetness: SweetId;
  extras: ExtraId[];
};

export const DEFAULT_CONFIG: DrinkConfig = {
  size: "medium",
  milk: "whole",
  teaBase: "jasmine",
  ice: "regular",
  sweetness: "100",
  extras: [],
};

export function extraLabel(extraId: ExtraId, beverage: Beverage): string {
  if (extraId === "shot") {
    return beverage.id === "matcha" ? "Extra Matcha" : "Extra Shot";
  }
  return EXTRAS.find((e) => e.id === extraId)!.label;
}

export function getBeverage(id: BeverageId): Beverage {
  return BEVERAGES.find((b) => b.id === id)!;
}

/** Price of one drink for a given configuration. */
export function unitPrice(beverage: Beverage, config: DrinkConfig): number {
  const size = SIZES.find((s) => s.id === config.size)!.price;
  const milkOrBase = beverage.supportsMilk
    ? MILKS.find((m) => m.id === config.milk)!.price
    : TEA_BASES.find((t) => t.id === (config.teaBase ?? "jasmine"))!.price;
  const extras = config.extras.reduce(
    (sum, id) => sum + EXTRAS.find((e) => e.id === id)!.price,
    0,
  );
  // Round to cents to avoid float drift in totals.
  return Math.round((beverage.basePrice + size + milkOrBase + extras) * 100) / 100;
}

export const fmt = (n: number) => `RM${n.toFixed(2)}`;
