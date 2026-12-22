# ZERO-G — Every Sip, A Different World

An interactive, motion-driven beverage brand website built with **Next.js 16**, **Tailwind CSS v4**, and **GSAP**. Explore six signature flavour universes, customize every cup in real time (priced in MYR / RM), and manage your order in a persistent shopping bag.

**Live Demo:** https://zero-g-mu.vercel.app/

<!-- 建议把项目截图放到 public/ 或 docs/ 后取消注释
![ZERO-G Preview](./docs/preview.png)
-->

## Features

- **Cinematic Intro & Section Transitions** — Reusable `ZERO-G` GSAP curtain transition on initial load and navbar navigation.
- **Full-Screen Brand Landing (`#home`)** — Bold editorial typography with floating signature drinks and ambient radial glows.
- **Interactive 6-Drink Carousel (`#our-drinks`)** — Drag/swipe, keyboard (`←` / `→`), or thumbnail navigation across 6 flavours (*Matcha Ritual, Caramel Cloud, Strawberry Crush, Tropical Escape, Berry Dream, Midnight Mocha*) with dynamic colour palettes and ambient particles.
- **Real-Time Drink Customization** — Configure size, milk (or tea base for fruit refreshers), ice, sweetness, and extras with live `RM` pricing.
- **Persistent Shopping Bag** — Slide-over cart drawer with quantity controls and `localStorage` persistence.
- **Responsive & Mobile-Optimized** — Desktop side-by-side showcase (`>= 768px`), mobile vertical layout with bottom-sheet customizer, WebP assets, and native touch scrolling.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Animation & Smooth Scroll:** GSAP (ScrollTrigger) + Lenis (desktop)
- **Icons:** Lucide React
- **Deployment:** Vercel

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Production build
npm run build
npm run start
```

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.



