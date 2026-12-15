import type { Metadata } from "next";
import { Geist, Anton, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "ZERO-G — Every Sip, A Different World",
  description:
    "ZERO-G is a zero-gravity beverage studio. Six flavour universes, made your way.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${anton.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0d0b09] text-white">{children}</body>
    </html>
  );
}
